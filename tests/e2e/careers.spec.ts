import { expect, test } from '@playwright/test';

test('a shared link opens its position', async ({ page }) => {
  await page.goto('/careers#job-ai-engineer');
  await expect(page.locator('#job-ai-engineer')).toHaveAttribute('open', '');
  await expect(page.locator('#job-data-engineer')).not.toHaveAttribute('open', '');
});

test('public pages show no sample or draft badges', async ({ page }) => {
  await page.goto('/careers');
  await expect(page.locator('main details').first()).toBeVisible();
  await expect(page.getByText(/sample position/i)).toHaveCount(0);
  await page.goto('/privacy');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(/draft|legal review/i)).toHaveCount(0);
});

test('a damaged link still shows the page', async ({ page }) => {
  await page.goto('/careers#100%');
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { level: 1, name: 'Careers' })).toBeVisible();
});
