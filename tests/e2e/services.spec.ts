import { expect, test } from '@playwright/test';
import { services } from '../../src/content/services';

test('the header shows the company logo', async ({ page }) => {
  await page.goto('/');
  const logo = page.getByRole('banner').getByRole('img', { name: 'altogether' });
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page).toHaveTitle('altogether');
});

test('the home page explains every solution, not just names it', async ({ page }) => {
  await page.goto('/');
  for (const service of services) {
    await expect(page.getByText(service.lead)).toBeVisible();
    for (const solution of service.solutions) await expect(page.getByText(solution.text)).toBeVisible();
  }
});

for (const service of services)
  test(`the ${service.name} page goes into detail`, async ({ page }) => {
    await page.goto(`/services/${service.slug}`);
    for (const solution of service.solutions) {
      const block = page.getByRole('article', { name: solution.title });
      await expect(block.getByText(solution.detail)).toBeVisible();
      await expect(block.getByRole('listitem')).toHaveText(solution.uses);
      await expect(block.getByText(solution.control)).toBeVisible();
    }
    await expect(page.getByText('Illustrative example')).toBeVisible();
    await expect(page.getByRole('heading', { name: service.example.title })).toBeVisible();
  });
