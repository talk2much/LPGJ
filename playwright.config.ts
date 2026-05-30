import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: 0,
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'Admin Web',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /admin-web\.spec\.ts/,
    },
    {
      name: 'Merchant Desktop',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /merchant-desktop\.spec\.ts/,
    },
  ],
  webServer: [
    {
      command: 'pnpm --filter server dev',
      port: 3000,
      reuseExistingServer: true,
    },
    {
      command: 'pnpm --filter admin-web dev --port 5173',
      port: 5173,
      reuseExistingServer: true,
    },
  ],
})
