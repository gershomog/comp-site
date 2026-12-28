import { expect, test } from '@playwright/test';

test('home sections appear in the approved order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI solutions for finance and insurance technology partners');
  await expect(page.locator('main h2')).toHaveText([
    'Who we help',
    'Our AI services',
    'How we work',
    'Security and responsible AI',
    'How we see AI',
    'Inside our company',
    'In our partners’ words',
    'Careers',
    'Talk to us',
  ]);
});

for (const path of ['/', '/about'])
  test(`${path} shows a plain video player`, async ({ page, request }) => {
    await page.goto(path);
    const video = page.locator('video');
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute('controls', '');
    // The video has a section of its own, without photos.
    const section = page.locator('main section', { has: video });
    await expect(section.getByRole('heading')).toHaveText('How we see AI');
    await expect(section.locator('img')).toHaveCount(0);
    // The recording is not sharp enough to be shown large.
    expect((await video.boundingBox())!.width).toBeLessThanOrEqual(560);
    await expect(video).not.toHaveAttribute('autoplay');
    // Browsers ignore a click on the picture until they have the video's details.
    await expect(video).toHaveAttribute('preload', 'metadata');
    await expect(page.getByText(/play video/i)).toHaveCount(0);
    const src = await video.locator('source').getAttribute('src');
    const file = await request.get(src!, { headers: { Range: 'bytes=0-99' } });
    expect(file.status()).toBe(206);
    expect(file.headers()['content-type']).toBe('video/mp4');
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
