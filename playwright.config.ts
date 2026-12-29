// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  use: { baseURL: 'http://localhost:4000', trace: 'retain-on-failure' },
  webServer: {
    command: 'node mock/server.ts',
    url: 'http://localhost:4000/claims',
    reuseExistingServer: !process.env['CI'],
  },
});
