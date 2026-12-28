import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

// Workers load this file too, so the folder is created once and shared through the environment.
process.env.DATA_DIR = process.env.E2E_DATA_DIR ??= mkdtempSync(join(tmpdir(), 'company-site-e2e-'));

const port = 3100;

export default defineConfig({
  testDir: 'tests/e2e',
  globalSetup: './tests/e2e/global-setup.ts',
  fullyParallel: true,
  timeout: 20_000,
  workers: 3,
  forbidOnly: !!process.env.CI,
  reporter: 'line',
  use: { ...devices['Desktop Chrome'], baseURL: `http://localhost:${port}`, actionTimeout: 5_000 },
  webServer: {
    command: `npx next start -p ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    env: { DATA_DIR: process.env.DATA_DIR!, SITE_URL: `http://localhost:${port}` },
  },
});
