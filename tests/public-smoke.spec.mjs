import { test, expect } from '@playwright/test';

// These checks are deliberately limited to publicly observable behavior.
// They do NOT constitute SATB tutorial acceptance.
test('public application opens and renders visible content', async ({ page }) => {
  const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(response, 'Navigation must produce an HTTP response').not.toBeNull();
  expect(response.status(), 'Application must respond successfully').toBeLessThan(400);
  await expect(page.locator('body')).toBeVisible();
  await expect.poll(async () => (await page.locator('body').innerText()).trim().length,
    { message: 'Page should expose some visible text' }).toBeGreaterThan(0);
  await page.screenshot({ path: test.info().outputPath('application-start.png'), fullPage: true });
});

test('public handbook opens', async ({ page }) => {
  const handbook = process.env.ZN_HANDBOOK_URL || 'https://docs.zupfnoter.de';
  const response = await page.goto(handbook, { waitUntil: 'domcontentloaded' });
  expect(response).not.toBeNull();
  expect(response.status()).toBeLessThan(400);
  await expect(page.locator('body')).toBeVisible();
  await page.screenshot({ path: test.info().outputPath('handbook-start.png'), fullPage: true });
});
