import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { expect, test } from '@playwright/test';

const dist = path.resolve(import.meta.dirname, '..', 'dist');
const read = (file: string) => readFile(path.join(dist, file), 'utf8');

// Inspects the production build that Cloudflare Pages will serve. Runs once.
test.describe('production build', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'file checks run once');

  test('every page has its own HTML with page-specific social tags', async () => {
    const pages: [string, string][] = [
      ['index.html', "She's Offline"],
      ['wishlist.html', "Spoil me ♡ · She's Offline"],
      ['gifts.html', "Make my day ♡ · She's Offline"],
      ['exclusive.html', "Beyond the Feed · She's Offline"],
    ];
    for (const [file, title] of pages) {
      const html = await read(file);
      expect(html).toContain(`<title>${title}</title>`);
      expect(html).toContain('property="og:image" content="https://shesoffline.xyz/');
    }
  });

  test('404.html exists and is never indexed', async () => {
    const html = await read('404.html');
    expect(html).toContain('noindex');
    expect(html).not.toContain('rel="canonical"');
  });

  test('security headers and robots are generated', async () => {
    expect(await read('_headers')).toContain('Content-Security-Policy:');
    expect(await read('robots.txt')).toContain('User-agent: *');
  });

  test('no source maps are published', async () => {
    const assets = await readdir(path.join(dist, 'assets'));
    expect(assets.filter((file) => file.endsWith('.map'))).toEqual([]);
  });
});
