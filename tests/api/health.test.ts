// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { crons } from '@/vercel.json';

const { from, select, limit } = vi.hoisted(() => ({
  from: vi.fn(), select: vi.fn(), limit: vi.fn(),
}));
vi.mock('@/lib/supabase/admin', () => ({ supabaseAdmin: { from } }));
import { GET } from '@/app/api/health/route';

function request(authorization?: string) {
  return new Request('https://app.example.test/api/health', {
    headers: authorization ? { authorization } : {},
  });
}

beforeEach(() => {
  vi.stubEnv('CRON_SECRET', 'test-cron-secret');
  from.mockReturnValue({ select });
  select.mockReturnValue({ limit });
  limit.mockResolvedValue({ data: null, error: null });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

describe('Supabase keep-alive', () => {
  it('checks the database without requesting row data', async () => {
    const response = await GET(request('Bearer test-cron-secret'));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: 'ok', timestamp: expect.any(String) });
    expect(from).toHaveBeenCalledExactlyOnceWith('profiles');
    expect(select).toHaveBeenCalledExactlyOnceWith('id', { head: true });
    expect(limit).toHaveBeenCalledExactlyOnceWith(1);
  });

  it('reports a failed database check without exposing the underlying error', async () => {
    limit.mockResolvedValue({ data: null, error: { message: 'internal database detail' } });
    const response = await GET(request('Bearer test-cron-secret'));
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ status: 'error', error: 'Database unavailable' });
  });

  it.each([undefined, 'Bearer wrong', 'test-cron-secret'])('rejects invalid authorization (%s)', async (header) => {
    expect((await GET(request(header))).status).toBe(401);
    expect(from).not.toHaveBeenCalled();
  });

  it('does not query the database when the scheduler secret is missing', async () => {
    vi.stubEnv('CRON_SECRET', '');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect((await GET(request('Bearer test-cron-secret'))).status).toBe(503);
    expect(from).not.toHaveBeenCalled();
  });

  it('runs one health check every eight hours, every day in UTC', () => {
    expect(crons.filter(({ path }) => path === '/api/health')).toEqual([
      { path: '/api/health', schedule: '0 4,12,20 * * *' },
    ]);
  });
});
