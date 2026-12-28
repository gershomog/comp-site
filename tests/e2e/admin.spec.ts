import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { fillApplication, logIn, sendApplication } from './helpers';

let counter = 0;
const unique = (name: string) => `${name} ${process.pid}-${Date.now()}-${counter++}`;

async function addPosition(page: Page, title: string) {
  await page.goto('/admin/positions/new');
  await page.getByLabel('Title').fill(title);
  await page.getByLabel('Department').fill('Engineering');
  await page.getByLabel('Location').fill('Remote');
  await page.getByLabel('Description').fill('Work on things.\n\n- First thing');
  await page.getByLabel('Requirements').fill('- Know things');
  await page.getByRole('button', { name: 'Save position' }).click();
  await expect(page).toHaveURL('/admin/positions');
}

async function openApplication(page: Page, name: string) {
  await page.goto('/admin/applications');
  await page.getByRole('link', { name }).click();
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
}

for (const path of ['/admin/positions', '/admin/positions/new', '/admin/applications', '/admin/messages', '/admin/messages/1'])
  test(`${path} needs a login`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL('/admin/login');
  });

test('add, edit and close a position', async ({ page }) => {
  await logIn(page);
  const title = unique('Analyst');
  await addPosition(page, title);
  await page.goto('/careers');
  await expect(page.getByRole('heading', { name: title })).toBeVisible();

  await page.goto('/admin/positions');
  await page.getByRole('link', { name: title }).click();
  await page.getByLabel('Title').fill(`Senior ${title}`);
  await page.getByRole('button', { name: 'Save position' }).click();
  await expect(page).toHaveURL('/admin/positions');
  await page.goto('/careers');
  await expect(page.getByRole('heading', { name: `Senior ${title}` })).toBeVisible();

  await page.goto('/admin/positions');
  await page.getByRole('link', { name: `Senior ${title}` }).click();
  await page.getByLabel(/Open/).uncheck();
  await page.getByRole('button', { name: 'Save position' }).click();
  await expect(page).toHaveURL('/admin/positions');
  await page.goto('/careers');
  await expect(page.getByRole('heading', { name: title })).toHaveCount(0);
});

test('delete a position', async ({ page }) => {
  await logIn(page);
  const title = unique('Temporary');
  await addPosition(page, title);
  await page.getByRole('link', { name: title }).click();
  page.on('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Delete position' }).click();
  await expect(page).toHaveURL('/admin/positions');
  await expect(page.getByRole('link', { name: title })).toHaveCount(0);
});

test('an invalid position shows the problem and keeps the rest', async ({ page }) => {
  await logIn(page);
  await page.goto('/admin/positions/new');
  await page.getByLabel('Department').fill('Finance');
  await page.getByLabel('Job type').selectOption('Contract');
  await page.getByRole('button', { name: 'Save position' }).click();
  await expect(page.getByText('Enter a title')).toBeVisible();
  await expect(page.getByLabel('Department')).toHaveValue('Finance');
  await expect(page.getByLabel('Job type')).toHaveValue('Contract');
});

test('read an application, download the resume, then delete it', async ({ page, playwright, baseURL }) => {
  const name = unique('José Ñúñez');
  await fillApplication(page, name);
  await sendApplication(page);
  await logIn(page);
  await openApplication(page, name);

  const address = (await page.getByRole('link', { name: /Download resume/ }).getAttribute('href'))!;
  const file = await page.request.get(address);
  expect(file.headers()['cache-control']).toBe('private, no-store');
  expect(file.headers()['content-disposition']).toContain('attachment');
  expect(Buffer.compare(await file.body(), readFileSync('tests/fixtures/resume.pdf'))).toBe(0);

  const stranger = await playwright.request.newContext({ baseURL });
  const refused = await stranger.get(address);
  expect(refused.status()).toBe(401);
  expect(await refused.text()).not.toContain('%PDF');
  await stranger.dispose();

  page.once('dialog', (dialog) => dialog.dismiss());
  await page.getByRole('button', { name: 'Delete application' }).click();
  await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();

  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Delete application' }).click();
  await expect(page).toHaveURL('/admin/applications');
  await expect(page.getByRole('link', { name })).toHaveCount(0);
  expect((await page.request.get(address)).status()).toBe(404);
});

test('handle a message, then delete it', async ({ page }) => {
  const name = unique('Kim Park');
  const sent = await page.request.post('/api/contact', {
    multipart: { name, email: 'kim@example.com', company: '', subject: 'Partnership', message: 'Hello there' },
  });
  expect(sent.ok()).toBe(true);
  await logIn(page);
  await page.goto('/admin/messages');
  await page.getByRole('link', { name }).click();
  await expect(page.getByText('Hello there')).toBeVisible();
  await page.getByRole('button', { name: 'Mark as handled' }).click();
  await expect(page.getByRole('button', { name: 'Mark as not handled' })).toBeVisible();
  page.once('dialog', (dialog) => dialog.accept());
  await page.getByRole('button', { name: 'Delete message' }).click();
  await expect(page).toHaveURL('/admin/messages');
  await expect(page.getByRole('link', { name })).toHaveCount(0);
});

test('an expired session while editing leads to the login page and changes nothing', async ({ page, context }) => {
  await logIn(page);
  const title = unique('Untouched');
  await addPosition(page, title);
  await page.getByRole('link', { name: title }).click();
  await page.getByLabel('Title').fill('Changed after logout');
  await context.clearCookies();
  await page.getByRole('button', { name: 'Save position' }).click();
  await expect(page).toHaveURL('/admin/login');
  await page.goto('/careers');
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Changed after logout' })).toHaveCount(0);
});

test('saving a position that was deleted meanwhile says so and keeps the text', async ({ page, context }) => {
  await logIn(page);
  const title = unique('Vanishing');
  await addPosition(page, title);
  await page.getByRole('link', { name: title }).click();
  await page.getByLabel('Department').fill('Research');

  const other = await context.newPage();
  await other.goto(page.url());
  other.on('dialog', (dialog) => dialog.accept());
  await other.getByRole('button', { name: 'Delete position' }).click();
  await expect(other).toHaveURL('/admin/positions');

  await page.getByRole('button', { name: 'Save position' }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'This position was deleted' })).toBeVisible();
  await expect(page.getByLabel('Department')).toHaveValue('Research');
});

test.describe('before scripts load', () => {
  test.use({ javaScriptEnabled: false });

  test('delete buttons wait until they can ask first', async ({ page }) => {
    await logIn(page);
    await page.goto('/admin/positions');
    await page.getByRole('link', { name: 'Data Engineer' }).click();
    await expect(page.getByRole('button', { name: 'Delete position' })).toBeDisabled();
  });

  test('an invalid position shows the problem, keeps the text and leaves the site running', async ({ page, request }) => {
    await logIn(page);
    await page.goto('/admin/positions/new');
    await page.getByLabel('Title').fill('   ');
    await page.getByLabel('Department').fill('Finance');
    await page.getByLabel('Location').fill('Remote');
    await page.getByLabel('Job type').selectOption('Contract');
    await page.getByLabel('Description').fill('Something');
    await page.getByLabel('Requirements').fill('Something');
    await page.getByLabel(/Open/).uncheck();
    await page.getByRole('button', { name: 'Save position' }).click({ noWaitAfter: true });
    expect((await request.get('/', { timeout: 5000 })).ok()).toBe(true);
    await expect(page.getByText('Enter a title')).toBeVisible();
    await expect(page.getByLabel('Department')).toHaveValue('Finance');
    await expect(page.getByLabel('Job type')).toHaveValue('Contract');
    await expect(page.getByLabel(/Open/)).not.toBeChecked();
  });
});
