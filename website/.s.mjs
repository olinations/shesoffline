import { chromium } from '@playwright/test';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://localhost:4173/style'); await p.waitForLoadState('networkidle');
await p.locator('article').nth(1).screenshot({ path: process.argv[2] }); await b.close();
