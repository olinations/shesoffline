import { defineConfig, devices } from '@playwright/test';
import { PREVIEW_URL, PRODUCTION_URL } from './e2e/servers';

// Two builds are served (both built by `npm run test:e2e`, both with the production CSP):
// - production (dist/): exactly what visitors get with the current configuration;
// - preview (dist-preview/): every unfinished feature visible, for layout and flow tests.
// Vite allows one preview server per project unless --bypass-lock is passed.
const server = (url: string, outDir: string) => ({
  command: `npx vite preview --outDir ${outDir} --port ${new URL(url).port} --strictPort --bypass-lock`,
  url,
  reuseExistingServer: !process.env.CI,
});

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: PREVIEW_URL,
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
  webServer: [server(PRODUCTION_URL, 'dist'), server(PREVIEW_URL, 'dist-preview')],
});
