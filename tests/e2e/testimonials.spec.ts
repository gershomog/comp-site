import { expect, test } from '@playwright/test';

test('home shows numbered partner testimonials, two to a row', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('main section', { has: page.getByRole('heading', { name: 'In our partners’ words' }) });
  await expect(section.getByText('Partner perspectives')).toBeVisible();
  const items = section.locator('figure');
  await expect(items).toHaveCount(4);
  await expect(items.first()).toContainText('01');
  await expect(items.last()).toContainText('04');
  await expect(items.first().locator('blockquote')).toBeVisible();
  const [a, b, c] = await Promise.all([0, 1, 2].map(async (i) => (await items.nth(i).boundingBox())!));
  expect(b.y).toBe(a.y);
  expect(b.x).toBeGreaterThan(a.x);
  expect(c.y).toBeGreaterThan(a.y);
});

test('careers page has no testimonials section', async ({ page }) => {
  await page.goto('/careers');
  await expect(page.locator('main figure')).toHaveCount(0);
});
