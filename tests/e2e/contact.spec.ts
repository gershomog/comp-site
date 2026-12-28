import { expect, test } from '@playwright/test';

test('errors keep typed text, then sending succeeds', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel('Name').fill('Sam Lee');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByLabel('Work email')).toBeFocused();
  await expect(page.getByLabel('Name')).toHaveValue('Sam Lee');
  await page.getByLabel('Work email').fill('sam@example.com');
  await page.getByLabel('Message').fill('Hello');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('status')).toContainText('Thank you');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the form still sends and nothing personal reaches the address', async ({ page }) => {
    await page.goto('/contact');
    await page.getByLabel('Name').fill('Sam Lee');
    await page.getByLabel('Work email').fill('sam@example.com');
    await page.getByLabel('Message').fill('Hello');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByRole('status')).toContainText('Thank you');
    expect(new URL(page.url()).search).toBe('?sent=1');
  });
});
