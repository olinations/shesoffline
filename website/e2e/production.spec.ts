import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { DESTINATIONS, expect, test } from './fixtures';
import { PRODUCTION_URL } from './servers';

// The real production build with the configuration as it stands: every destination is
// present, and buttons for unconfigured providers are disabled and go nowhere.
test.use({ baseURL: PRODUCTION_URL });

const HIDDEN = ['/legal', '/about', '/contact'];

test('the homepage shows Harmony and all four destinations', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Harmony' })).toBeVisible();
  await expect(page.getByText("I don't chase. I radiate.")).toBeVisible();
  for (const name of DESTINATIONS) await expect(page.getByRole('link', { name })).toBeVisible();
  await expect(page.getByText(/Preview only/)).toHaveCount(0);
  for (const image of await page.locator('img').all()) {
    expect(await image.getAttribute('src')).not.toMatch(/placeholder/);
  }
});

for (const [path, button] of [
  ['/exclusive', /^Continue/],
  ['/style', /Shop the full look/],
] as const) {
  test(`${path} shows its page with the provider button disabled`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('button', { name: button }).first()).toBeDisabled();
    await expect(page.locator('main a[href^="http"]')).toHaveCount(0);
  });
}

test('/gifts links to YouPay', async ({ page }) => {
  await page.goto('/gifts');
  await expect(page.getByRole('link', { name: /Send a gift on YouPay/ })).toHaveAttribute(
    'href',
    'https://youpay.me/shesoffline',
  );
});

test('/wishlist links to the full wishlist on Throne', async ({ page }) => {
  await page.goto('/wishlist');
  await expect(page.getByRole('link', { name: /See my full wishlist on Throne/ })).toHaveAttribute(
    'href',
    'https://throne.com/shesoffline',
  );
});

for (const hidden of HIDDEN) {
  test(`${hidden} is not published until it is configured`, async ({ page }) => {
    await page.goto(hidden);
    await expect(
      page.getByRole('heading', { level: 1, name: 'This page is offline.' }),
    ).toBeVisible();
  });
}

test.describe('build output', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'file checks run once');

  const dist = path.resolve(import.meta.dirname, '..', 'dist');
  const read = (file: string) => readFile(path.join(dist, file), 'utf8');

  test('each published page gets an HTML file', async () => {
    const html = (await readdir(dist)).filter((file) => file.endsWith('.html')).sort();
    expect(html).toEqual([
      '404.html',
      'exclusive.html',
      'gifts.html',
      'index.html',
      'style.html',
      'wishlist.html',
    ]);
    const index = await read('index.html');
    expect(index).toContain("<title>She's Offline</title>");
    expect(index).toContain('property="og:image" content="https://shesoffline.xyz/');
  });

  test('404.html is never indexed', async () => {
    const html = await read('404.html');
    expect(html).toContain('noindex');
    expect(html).not.toContain('rel="canonical"');
  });

  test('security headers and robots are generated, and no source maps', async () => {
    expect(await read('_headers')).toContain('Content-Security-Policy:');
    expect(await read('robots.txt')).toContain('User-agent: *');
    const assets = await readdir(path.join(dist, 'assets'));
    expect(assets.filter((file) => file.endsWith('.map'))).toEqual([]);
  });
});
