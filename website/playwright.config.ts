import { defineConfig, devices } from '@playwright/test';

const port = 4173;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'retain-on-failure',
  },
  projects: [
    // Instagram's in-app browser on iOS is WebKit; on Android it's Chromium.
    { name: 'iphone-webkit', testIgnore: 'layout.spec.ts', use: { ...devices['iPhone 15'] } },
    { name: 'android-chromium', testIgnore: 'layout.spec.ts', use: { ...devices['Pixel 8'] } },
    // Viewport sweep across all required widths runs once, in Chromium.
    {
      name: 'layout',
      testMatch: 'layout.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    // Serves the production build (built by `npm run test:e2e`) with the production CSP.
    command: `npx vite preview --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
