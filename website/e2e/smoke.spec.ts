import { bottomOf, expect, ROUTES, test } from './fixtures';

test.describe('navigation', () => {
  test('homepage calls to action are visible without scrolling', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Harmony' })).toBeVisible();
    const height = page.viewportSize()?.height ?? 0;
    for (const name of [/My Private World/, /Spoil Me/, /Make My Day/]) {
      const bottom = await bottomOf(page.getByRole('link', { name }));
      expect(bottom, `${name} is above the fold`).toBeLessThanOrEqual(height);
    }
  });

  test('CTAs navigate internally and keep campaign attribution', async ({ page }) => {
    await page.goto('/?utm_source=instagram&utm_medium=story&utm_campaign=launch');
    await page.getByRole('link', { name: /Spoil Me/ }).click();
    await expect(page).toHaveURL(
      '/wishlist?utm_source=instagram&utm_medium=story&utm_campaign=launch',
    );
    await expect(page.getByRole('heading', { level: 1, name: 'Spoil me ♡' })).toBeVisible();

    await page.goto('/?utm_source=instagram&utm_medium=bio');
    await page.getByRole('link', { name: /Make My Day/ }).click();
    await expect(page).toHaveURL('/gifts?utm_source=instagram&utm_medium=bio');
  });

  for (const path of ROUTES.slice(1)) {
    test(`direct load and refresh of ${path} stays put`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.reload();
      await expect(page).toHaveURL(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });
  }

  test('unknown paths show the not-found page without redirecting', async ({ page }) => {
    await page.goto('/this/does-not-exist');
    await expect(page).toHaveURL('/this/does-not-exist');
    await expect(
      page.getByRole('heading', { level: 1, name: 'This page is offline.' }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  });

  test('mobile menu opens, navigates and closes with Escape', async ({ page }) => {
    await page.goto('/about');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Site menu' });
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();

    await page.getByRole('button', { name: 'Open menu' }).click();
    await menu.getByRole('link', { name: 'Make My Day' }).click();
    await expect(page).toHaveURL('/gifts');
    await expect(menu).toBeHidden();
  });

  test('keyboard users can skip to content', async ({ page, browserName }) => {
    // Safari only tabs to links with Option+Tab (a user preference), so check this in Chromium.
    test.skip(browserName === 'webkit', 'WebKit does not Tab to links by default');
    await page.goto('/wishlist');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
  });
});

test.describe('interactions', () => {
  test('wishlist filter narrows the gifts', async ({ page }) => {
    await page.goto('/wishlist');
    const gifts = page.getByRole('list', { name: 'Gifts' }).getByRole('heading');
    await expect(gifts).toHaveCount(5);
    await page.getByRole('button', { name: 'Beauty' }).click();
    await expect(gifts).toHaveCount(1);
    await expect(page).toHaveURL('/wishlist?category=beauty');
  });

  test('gift amounts are visible but not selectable until a provider is configured', async ({
    page,
  }) => {
    await page.goto('/gifts');
    await expect(page.getByRole('radio')).toHaveCount(5);
    await expect(page.getByRole('radio', { name: /Treat me/ })).toBeDisabled();
    await expect(page.getByText(/Gifting is opening soon/)).toBeVisible();
  });
});

test.describe('integrity', () => {
  for (const path of ROUTES) {
    test(`${path} has no dead links or unlabeled buttons`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

      for (const link of await page.locator('a').all()) {
        const href = await link.getAttribute('href');
        expect(href, 'every link has a destination').toBeTruthy();
        expect(href).not.toBe('#');
        expect(href).not.toMatch(/^javascript:/i);
        expect(await link.getAttribute('target'), 'no popup windows').toBeNull();
      }
      for (const button of await page.getByRole('button').all()) {
        expect(await button.getAttribute('type')).toBe('button');
        await expect(button).toBeEnabled();
      }
    });
  }

  test('the OnlyFans link is not rendered while unconfigured', async ({ page }) => {
    await page.goto('/exclusive');
    await expect(page.getByText('Adults only (18+).')).toBeVisible();
    await expect(page.getByRole('link', { name: /OnlyFans/ })).toHaveCount(0);
  });

  test('content is identical regardless of referrer or user agent', async ({ browser }) => {
    const plain = await browser.newPage();
    const fromInstagram = await browser.newPage({
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 350.0.0.0',
      extraHTTPHeaders: { Referer: 'https://l.instagram.com/' },
    });
    await plain.goto('/exclusive');
    await fromInstagram.goto('/exclusive');
    await expect(fromInstagram).toHaveURL(/\/exclusive$/);
    expect(await fromInstagram.locator('main').innerText()).toBe(
      await plain.locator('main').innerText(),
    );
    await plain.close();
    await fromInstagram.close();
  });
});
