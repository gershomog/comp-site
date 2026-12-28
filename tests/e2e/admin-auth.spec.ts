import { expect, test } from '@playwright/test';
import { logIn } from './helpers';

test('the admin area asks for a login', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/login');
});

test('a wrong password is refused without saying which part was wrong', async ({ page }) => {
  await page.goto('/admin/login');
  await page.getByLabel('Email').fill('someone@example.com');
  await page.getByLabel('Password').fill('not the password');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Email or password is incorrect.' })).toBeVisible();
  await expect(page.getByLabel('Email')).toHaveValue('someone@example.com');
});

test('log in, then log out', async ({ page }) => {
  await logIn(page);
  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page).toHaveURL('/admin/login');
  await page.goto('/admin');
  await expect(page).toHaveURL('/admin/login');
});

test('public pages do not link to the admin area', async ({ page }) => {
  for (const path of ['/', '/services', '/careers', '/about', '/contact', '/privacy']) {
    await page.goto(path);
    await expect(page.locator('a[href^="/admin"]')).toHaveCount(0);
  }
});
