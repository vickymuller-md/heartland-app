import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { updatePasswordSchema } from '@/lib/schemas/auth';

function read(file: string) {
  return readFileSync(path.resolve(__dirname, '../..', file), 'utf8');
}

describe('Invitation-only accounts', () => {
  const config = read('supabase/config.toml');
  const auth = config.split('[auth]\n')[1].split('\n[')[0];
  const email = config.split('[auth.email]\n')[1].split('\n[')[0];

  it('closes public and anonymous account creation while keeping email authentication available', () => {
    expect(auth).toMatch(/^enable_signup = false$/m);
    expect(auth).toMatch(/^enable_anonymous_sign_ins = false$/m);
    expect(email).toMatch(/^enable_signup = true$/m);
    expect(email).toMatch(/^enable_confirmations = true$/m);
  });

  it('sends an invite credential only in the fragment of the application-owned acceptance link', () => {
    const template = read('supabase/templates/invite.html');
    expect(config).toContain('content_path = "./supabase/templates/invite.html"');
    expect(template).toContain('href="{{ .SiteURL }}/confirm/invite#token_hash={{ .TokenHash }}"');
    expect(template).not.toContain('{{ .ConfirmationURL }}');
  });

  it('requires matching passwords of at least 15 characters for invited users', () => {
    const password = 'a test passphrase';
    expect(updatePasswordSchema.safeParse({ password, confirm_password: password }).success).toBe(true);
    expect(updatePasswordSchema.safeParse({ password, confirm_password: 'different password' }).success).toBe(false);
    expect(updatePasswordSchema.safeParse({ password: 'short', confirm_password: 'short' }).success).toBe(false);
  });
});

describe('Existing profile provisioning safeguards', () => {
  it('does not grant provider authority from signup metadata', () => {
    const security = read('supabase/migrations/00024_security_stop_ship.sql');
    expect(security).toMatch(/VALUES\s*\(\s*NEW\.id,\s*'patient'/s);
    expect(security).not.toContain("NEW.raw_user_meta_data ->> 'role'");
  });

  it('preserves the separate, time-limited tester profile', () => {
    const sandbox = read('supabase/migrations/00028_scale_sandbox_and_adoption.sql');
    expect(sandbox).toContain("THEN 'tester'");
    expect(sandbox).toContain("IF assigned_role = 'patient'");
    expect(sandbox).toContain("now() + interval '30 days'");
    expect(sandbox).not.toMatch(/assigned_role[^\n]*provider/);
  });
});
