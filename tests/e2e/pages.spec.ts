import { expect, test } from '@playwright/test';

test('home sections appear in the approved order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI solutions for finance and insurance technology partners');
  await expect(page.locator('main h2')).toHaveText([
    'Who we help',
    'Our AI services',
    'How we work',
    'Security and responsible AI',
    'Inside our company',
    'What people say',
    'Careers',
    'Talk to us',
  ]);
});

test('sample testimonials are labelled', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Sample testimonial', { exact: true }).first()).toBeVisible();
});

test('video downloads only when played', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => {
    if (r.url().endsWith('.mp4')) requests.push(r.url());
  });
  await page.goto('/');
  await page.waitForTimeout(1000);
  expect(requests).toHaveLength(0);
  await page.getByRole('button', { name: /play video/i }).click();
  await expect.poll(() => requests.length).toBeGreaterThan(0);
});

for (const [path, h1] of [
  ['/services', 'Our AI services'],
  ['/services/financial-services', 'AI for financial services'],
  ['/services/insurance', 'AI for insurance'],
  ['/about', 'About us'],
  ['/privacy', 'Privacy policy'],
])
  test(`${path} loads`, async ({ page }) => {
    expect((await page.goto(path))!.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
  });

test('unknown addresses show a helpful 404', async ({ page }) => {
  expect((await page.goto('/services/nope'))!.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Go to homepage' })).toBeVisible();
});
