import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('public operational clarification', () => {
  test.use({ serviceWorkers: 'block' });
  test.beforeEach(async ({ page }) => {
    await page.route('**/*', (route) => new URL(route.request().url()).origin === 'http://127.0.0.1:3100' ? route.continue() : route.abort());
  });

  for (const width of [390, 1440]) {
    test(`readiness and referral contexts remain readable at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/guide#implementation-readiness');
      const readiness = page.locator('#implementation-readiness');
      await expect(readiness.getByRole('heading', { name: 'Local Readiness & Training', exact: true })).toBeVisible();
      await expect(readiness.getByText(/Community, ambulatory or remote pharmacists/)).toBeVisible();
      await expect(readiness.getByRole('list', { name: 'Preparation steps' }).getByRole('listitem')).toHaveCount(4);
      await expect(readiness.getByRole('navigation', { name: 'Implementation toolkit resources' }).getByRole('link')).toHaveCount(7);
      await expect(page.getByRole('heading', { name: 'Urgent or emergency assessment', exact: true })).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
      const analysis = await new AxeBuilder({ page }).include('#implementation-readiness').analyze();
      expect(analysis.violations).toEqual([]);
      const exercise = readiness.getByRole('region', { name: 'Rehearse a referral and its return' });
      const result = exercise.getByRole('status');
      await expect(result).toContainText('6 handoff steps open');
      await exercise.getByLabel('Safety finding').selectOption('reviewed');
      const returns = exercise.getByLabel('Month 3 referral returns');
      await returns.selectOption('sparse');
      const steps = exercise.getByRole('checkbox');
      await expect(steps).toHaveCount(11);
      for (const box of await steps.all()) await box.check();
      await expect(result).toContainText('fewer than five');
      await returns.selectOption('met');
      await expect(result).toContainText('Consider continuation at day 90');
      await exercise.getByLabel('Safety finding').selectOption('stop');
      await expect(result).toContainText('Pause the affected work now');
      await exercise.getByRole('button', { name: 'Clear exercise' }).click();
      await expect(result).toContainText('6 handoff steps open');
      await expect(exercise.getByRole('link', { name: /Tier Selector/ })).toHaveAttribute('href', '/tier-selector');
      const toggle = readiness.getByRole('button', { name: 'Local Readiness & Training', exact: true });
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await toggle.click();
      await expect(readiness.getByRole('link', { name: /12 synthetic scenarios/ })).toBeVisible();
      await page.goto('/guide#comorbidity');
      const referral = page.locator('#comorbidity');
      await expect(referral.getByRole('heading', { name: 'Urgent or emergency assessment' })).toBeVisible();
    });
  }

  test('only reviewed exercise files are public', async ({ request }) => {
    for (const file of ['overview.pdf', 'protocol.pdf', 'site-worksheets.pdf', 'site-and-pilot.md', 'workload.xlsx', 'resource-profiles.html']) {
      const asset = await request.get('/resources/heartland-' + file, { maxRedirects: 0 });
      expect(asset.status(), file).toBe(200);
      const body = await asset.body();
      expect(body.length, file).toBeGreaterThan(1000);
      if (file.endsWith('.pdf')) expect(body.subarray(0, 5).toString()).toBe('%PDF-');
      if (file.endsWith('.xlsx')) expect(body.subarray(0, 2).toString()).toBe('PK');
      if (file.endsWith('.html')) expect(body.toString()).toContain('What can this team deliver?');
    }
    const response = await request.get('/resources/heartland-local-readiness-training.md');
    expect(response.status()).toBe(200);
    const pack = await response.text();
    expect(pack).toContain('# HEARTLAND local readiness and training pack');
    expect(pack.match(/^\|S\d{2} —/gm)).toHaveLength(12);
    expect(pack).not.toMatch(/\/Users\/|## 12\.|Rodrigo/);
    for (const path of ['/resources/private.md', '/resources/heartland-local-readiness-training.md/private', '/dashboard']) {
      const blocked = await request.get(path, { maxRedirects: 0 });
      expect(blocked.status()).toBe(307);
      expect(blocked.headers().location).toBeTruthy();
      expect(new URL(blocked.headers().location, blocked.url()).pathname).toBe('/login');
    }
  });
});
