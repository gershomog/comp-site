import { expect, test } from '@playwright/test';
import { coreServices, services } from '../../src/content/services';

test('the header shows the company logo', async ({ page }) => {
  await page.goto('/');
  const logo = page.getByRole('banner').getByRole('img', { name: 'wealtogether' });
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page).toHaveTitle('wealtogether');
});

for (const path of ['/', '/services'])
  test(`${path} lists every service with one short sentence`, async ({ page }) => {
    await page.goto(path);
    for (const service of coreServices) {
      await expect(page.getByRole('heading', { name: service.title, exact: true })).toBeVisible();
      await expect(page.getByText(service.text)).toBeVisible();
      expect(service.text.length).toBeLessThanOrEqual(90);
    }
  });

for (const service of services)
  test(`the ${service.name} page shows what we offer`, async ({ page }) => {
    await page.goto(`/services/${service.slug}`);
    for (const solution of service.solutions) await expect(page.getByText(solution.text)).toBeVisible();
  });

test('no page shows sample tags or "illustrative" notes on photos, video, testimonials or services', async ({ page }) => {
  for (const path of ['/', '/services', '/services/financial-services', '/services/insurance', '/about', '/careers']) {
    await page.goto(path);
    await expect(page.getByText(/illustrative|sample (photo|video|testimonial)/i), path).toHaveCount(0);
  }
});
