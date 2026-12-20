import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { contentSecurityPolicy } from './build/headers.ts';
import { sitePlugin } from './build/site-plugin.ts';
import { site } from './src/config/site.ts';

export default defineConfig({
  plugins: [react(), tailwindcss(), sitePlugin()],
  build: {
    target: 'es2022',
    // Source maps are never published unless explicitly requested (see .env.example).
    sourcemap: process.env.SOURCEMAP === 'true',
  },
  // `npm run preview` (and the Playwright tests) enforce the production CSP, so a policy
  // that would break the site in production fails locally first. The preview runs on
  // http://localhost, where upgrade-insecure-requests would break WebKit, so it's omitted.
  preview: {
    headers: {
      'Content-Security-Policy': contentSecurityPolicy(site.analytics, {
        upgradeInsecureRequests: false,
      }),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'build/**/*.test.ts'],
    restoreMocks: true,
  },
});
