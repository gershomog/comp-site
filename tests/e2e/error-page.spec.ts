import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import Database from 'better-sqlite3';

// Breaks the database on purpose, so it runs its own copy of the site with its own data.
test('"Try again" recovers once the problem is gone', async ({ page }) => {
  const url = 'http://localhost:3101';
  const DATA_DIR = mkdtempSync(join(tmpdir(), 'company-site-error-'));
  const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', '3101'], {
    env: { ...process.env, DATA_DIR, SITE_URL: url },
    stdio: 'ignore',
  });
  try {
    await expect(async () => expect((await fetch(`${url}/careers`)).ok).toBe(true)).toPass({ timeout: 10_000 });
    const db = new Database(join(DATA_DIR, 'site.db'));
    db.exec('ALTER TABLE positions RENAME TO broken');
    await page.goto(`${url}/careers`);
    await expect(page.getByRole('heading', { name: 'Something went wrong' })).toBeVisible();
    db.exec('ALTER TABLE broken RENAME TO positions');
    db.close();
    await page.getByRole('button', { name: 'Try again' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Careers' })).toBeVisible();
  } finally {
    server.kill();
  }
});
