import { expect, test } from '@playwright/test';
import { fillApplication } from './helpers';

test('double-clicking sends one application', async ({ page }) => {
  let posts = 0;
  await page.route('**/api/applications', async (route) => {
    posts++;
    await new Promise((done) => setTimeout(done, 1000));
    await route.continue();
  });
  await fillApplication(page);
  await page.getByRole('button', { name: 'Send application' }).dblclick();
  await expect(page.getByRole('status')).toContainText('Thank you');
  expect(posts).toBe(1);
});

test('applying from a position selects it in the form', async ({ page }) => {
  await page.goto('/careers#job-data-engineer');
  await page.locator('#job-data-engineer').getByRole('link', { name: 'Apply for this position' }).click();
  await expect(page.getByLabel('Position').locator('option:checked')).toHaveText('Data Engineer');
  await expect(page.getByLabel('Position')).toBeInViewport();
});

test('a file that is too large is caught before sending', async ({ page }) => {
  await fillApplication(page);
  await page.getByLabel('Resume').setInputFiles({
    name: 'big.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.alloc(4 * 1024 * 1024 + 1),
  });
  await page.getByRole('button', { name: 'Send application' }).click();
  await expect(page.getByText('Use a file up to 4 MB')).toBeVisible();
  await expect(page.getByLabel('Full name')).toHaveValue('Sam Lee');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('an application still sends', async ({ page }) => {
    await fillApplication(page);
    await page.getByRole('button', { name: 'Send application' }).click();
    await expect(page).toHaveURL('/careers/sent');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Thank you for applying');
  });

  test('a forgotten field is caught without losing what was typed', async ({ page }) => {
    await fillApplication(page);
    await page.getByLabel(/I agree/).uncheck();
    await page.getByRole('button', { name: 'Send application' }).click();
    await expect(page).toHaveURL('/careers');
    await expect(page.getByLabel('Full name')).toHaveValue('Sam Lee');
  });
});
