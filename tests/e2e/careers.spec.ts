import { expect, test } from '@playwright/test';

test('a shared link opens its position', async ({ page }) => {
  await page.goto('/careers#ai-engineer');
  await expect(page.locator('#ai-engineer')).toHaveAttribute('open', '');
  await expect(page.locator('#data-engineer')).not.toHaveAttribute('open', '');
});

test('sample positions are labelled', async ({ page }) => {
  await page.goto('/careers');
  await expect(page.getByText('Sample position').first()).toBeVisible();
});
