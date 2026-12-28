import { defineConfig, devices } from '@playwright/test';
import { SMTP_PORT } from './tests/e2e/smtp-port';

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
    env: {
      SITE_URL: `http://localhost:${port}`,
      SMTP_URL: `smtp://127.0.0.1:${SMTP_PORT}`,
      NOTIFY_FROM: 'site@example.com',
      NOTIFY_TO: 'team@example.com',
    },
  },
});
