import { defineConfig, devices } from '@playwright/test';

process.env.NO_PROXY = process.env.NO_PROXY
  ? `${process.env.NO_PROXY},127.0.0.1,localhost`
  : '127.0.0.1,localhost';
process.env.no_proxy = process.env.no_proxy
  ? `${process.env.no_proxy},127.0.0.1,localhost`
  : '127.0.0.1,localhost';

const port = Number(process.env.PLAYWRIGHT_PORT ?? 4173);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: [['list']],
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: `PORT=${port} node scripts/serve-dist.mjs`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
