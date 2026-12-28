import { expect, test } from '@playwright/test';

test('the home page opens with a full-width background picture under the menu', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('main section').first();
  const picture = hero.locator('img');
  const viewport = page.viewportSize()!;
  const box = (await picture.boundingBox())!;
  expect(box.x).toBe(0);
  expect(box.y).toBe(0);
  expect(box.width).toBe(await page.evaluate(() => document.documentElement.clientWidth));
  expect(box.height).toBeGreaterThanOrEqual(viewport.height * 0.9);
  expect(await picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole('banner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test('the home menu turns white and stays in view after scrolling', async ({ page }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect(header).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(header).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

const banners: [path: string, title: string, trail: string[]][] = [
  ['/services', 'Our AI services', ['Home', 'Services']],
  ['/services/insurance', 'AI for insurance', ['Home', 'Services', 'Insurance']],
  ['/careers', 'Careers', ['Home', 'Careers']],
  ['/about', 'About us', ['Home', 'About']],
  ['/contact', 'Talk to us', ['Home', 'Contact']],
  ['/privacy', 'Privacy policy', ['Home', 'Privacy policy']],
];
for (const [path, title, trail] of banners)
  test(`${path} opens with a picture banner under the menu`, async ({ page }) => {
    await page.goto(path);
    const banner = page.locator('main section').first();
    await expect(banner.getByRole('heading', { level: 1 })).toHaveText(title);
    const box = (await banner.locator('img').boundingBox())!;
    expect([box.x, box.y]).toEqual([0, 0]);
    expect(box.width).toBe(await page.evaluate(() => document.documentElement.clientWidth));
    await expect(page.getByRole('banner')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(banner.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('listitem')).toHaveText(trail);
    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(page.getByRole('banner')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  });

test('the current page is marked in white on the picture', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Company', exact: true })).toHaveCSS('color', 'rgb(255, 255, 255)');
});

test('on a phone the front screen fits and the menu stays white', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  await expect(page.getByRole('banner')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
