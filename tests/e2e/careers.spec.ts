import { expect, test } from '@playwright/test';

test('a shared link opens its position', async ({ page }) => {
  await page.goto('/careers#job-ai-engineer');
  await expect(page.locator('#job-ai-engineer')).toHaveAttribute('open', '');
  await expect(page.locator('#job-data-engineer')).not.toHaveAttribute('open', '');
});

test('sample positions are labelled', async ({ page }) => {
  await page.goto('/careers');
  await expect(page.getByText('Sample position').first()).toBeVisible();
});

test('a damaged link still shows the page', async ({ page }) => {
  await page.goto('/careers#100%');
  await page.waitForTimeout(500);
  await expect(page.getByRole('heading', { level: 1, name: 'Careers' })).toBeVisible();
});
