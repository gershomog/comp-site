import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { menus } from '../../src/content/menu';

const main = (page: Page) => page.getByRole('navigation', { name: 'Main' });
const arrow = (page: Page, label: string) => main(page).getByRole('button', { name: `${label} menu` });
const name = (page: Page, label: string) => main(page).getByRole('link', { name: label, exact: true });
const links = menus.flatMap((m) => [m.href, ...(m.featured ? [m.featured.href] : []), ...m.groups.flatMap((g) => g.items.map((i) => i.href))]);

test('resting the mouse on a menu opens its panel, and leaving closes it', async ({ page }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  for (const menu of menus) {
    await name(page, menu.label).hover();
    const panel = page.locator(`#menu-${menu.label.toLowerCase()}`);
    await expect(panel).toBeVisible();
    await expect(page.locator('[id^="menu-"]')).toHaveCount(1);
    for (const group of menu.groups) await expect(panel.getByText(group.heading, { exact: true })).toBeVisible();
    if (menu.featured) await expect.poll(() => panel.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(header).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  }
  await page.mouse.move(640, 700);
  await expect(page.locator('[id^="menu-"]')).toHaveCount(0);
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});

test('the mouse can travel from the menu into the panel and choose a link', async ({ page }) => {
  await page.goto('/');
  await name(page, 'Services').hover();
  const link = page.locator('#menu-services').getByRole('link', { name: /Claims and underwriting/ });
  const box = (await link.boundingBox())!;
  await page.mouse.move(box.x + 60, box.y + 20, { steps: 25 });
  await page.mouse.down();
  await page.mouse.up();
  await expect(page).toHaveURL('/services#claims-and-underwriting');
  await expect(page.locator('#claims-and-underwriting')).toBeInViewport();
  await expect(page.locator('#menu-services')).toHaveCount(0);
});

test('clicking the arrow with the mouse does not close the panel again', async ({ page }) => {
  await page.goto('/');
  await arrow(page, 'Company').hover();
  await expect(page.locator('#menu-company')).toBeVisible();
  await arrow(page, 'Company').click();
  await expect(page.locator('#menu-company')).toBeVisible();
});

test('works with the keyboard', async ({ page }) => {
  await page.goto('/');
  await arrow(page, 'Industries').focus();
  await page.keyboard.press('Enter');
  await expect(arrow(page, 'Industries')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.locator('#menu-industries').getByRole('link').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu-industries')).toHaveCount(0);
  await expect(arrow(page, 'Industries')).toBeFocused();
  await page.keyboard.press('Enter');
  await name(page, 'Company').focus();
  await expect(page.locator('#menu-industries')).toHaveCount(0);
});

test.describe('on a touch screen', () => {
  test.use({ hasTouch: true });

  test('the arrow opens the panel and a tap on the page closes it', async ({ page }) => {
    await page.goto('/');
    await arrow(page, 'Services').tap();
    await expect(page.locator('#menu-services')).toBeVisible();
    await page.touchscreen.tap(640, 700);
    await expect(page.locator('#menu-services')).toHaveCount(0);
  });
});

test('a job in the menu opens that job, also when already on the Careers page', async ({ page }) => {
  await page.goto('/');
  await name(page, 'Careers').hover();
  await page.locator('#menu-careers').getByRole('link', { name: /AI Engineer/ }).click();
  await expect(page.locator('#job-ai-engineer')).toHaveAttribute('open', '');
  await expect(page.locator('#job-ai-engineer')).toBeInViewport();
  await name(page, 'Careers').hover();
  await page.locator('#menu-careers').getByRole('link', { name: /Data Engineer/ }).click();
  await expect(page.locator('#job-data-engineer')).toHaveAttribute('open', '');
  await expect(page.locator('#job-data-engineer')).toBeInViewport();
});

test('every menu link leads to a place that exists', async ({ request }) => {
  for (const href of new Set(links)) {
    const [path, id] = href.split('#');
    const response = await request.get(path);
    expect(response.status(), href).toBe(200);
    if (id) expect((await response.text()).split(`id="${id}"`).length - 1, href).toBe(1);
  }
});

for (const width of [1024, 1440])
  test(`open panels are accessible and fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    for (const { label } of menus) {
      await name(page, label).hover();
      const panel = page.locator(`#menu-${label.toLowerCase()}`);
      await expect(panel).toHaveCSS('opacity', '1');
      const box = (await panel.boundingBox())!;
      expect(box.x + box.width, label).toBeLessThanOrEqual(width);
      expect(await panel.evaluate((e) => [e.scrollWidth - e.clientWidth, e.scrollHeight - e.clientHeight]), label).toEqual([0, 0]);
      const { violations } = await new AxeBuilder({ page }).include('header').analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`), label).toEqual([]);
    }
  });

test('on a phone the menus fold out one at a time', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  const phone = page.getByRole('navigation', { name: 'Phone' });
  await phone.getByText('Industries', { exact: true }).click();
  await expect(phone.getByRole('link', { name: /AI for insurance/ })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('header').analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await phone.getByText('Careers', { exact: true }).click();
  await expect(phone.getByRole('link', { name: /AI for insurance/ })).toBeHidden();
  await phone.getByRole('link', { name: /Data Engineer/ }).click();
  await expect(phone).toHaveCount(0);
  await expect(page.locator('#job-data-engineer')).toHaveAttribute('open', '');
});
