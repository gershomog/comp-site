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
    await expect(page).toHaveURL('/contact/sent');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Thank you for your message');
  });

  test('a form that could not be sent says so', async ({ page }) => {
    await page.goto('/contact');
    await page.getByLabel('Name').fill('Sam Lee');
    await page.getByLabel('Work email').fill('sam@localhost');
    await page.getByLabel('Message').fill('Hello');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page).toHaveURL('/contact/error');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('We could not send this');
  });
});
