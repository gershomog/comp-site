import { expect, type Page } from '@playwright/test';

export async function fillApplication(page: Page, name = 'Sam Lee') {
  await page.goto('/careers');
  await page.getByLabel('Full name').fill(name);
  await page.getByLabel('Email').fill('sam@example.com');
  await page.getByLabel('Resume').setInputFiles('tests/fixtures/resume.pdf');
  await page.getByLabel(/I agree/).check();
}

export async function sendApplication(page: Page) {
  await page.getByRole('button', { name: 'Send application' }).click();
  await expect(page.getByRole('status')).toContainText('Thank you');
}
