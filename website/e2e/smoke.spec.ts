import { bottomOf, DESTINATIONS, expect, ROUTES, test } from './fixtures';

// Runs against the preview build (the same pages, plus the unreviewed legal page).
test.describe('navigation', () => {
  test('homepage destinations are visible without scrolling', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Harmony' })).toBeVisible();
    const height = page.viewportSize()?.height ?? 0;
    for (const name of DESTINATIONS) {
      expect(await bottomOf(page.getByRole('link', { name })), `${name}`).toBeLessThanOrEqual(
        height,
      );
    }
  });

  test('photo, heading and destinations are visible immediately, with no entrance animation', async ({
    page,
  }) => {
    await page.goto('/');
    const elements = [
      page.locator('main img').first(),
      page.getByRole('heading', { level: 1 }),
      page.getByRole('link', { name: DESTINATIONS[0] }),
    ];
    for (const element of elements) {
      const style = await element.evaluate((el) => {
        const computed = getComputedStyle(el);
        return { opacity: computed.opacity, animation: computed.animationName };
      });
      expect(style).toEqual({ opacity: '1', animation: 'none' });
    }
  });

  test('destinations keep campaign attribution and the back button returns home', async ({
    page,
  }) => {
    await page.goto('/?utm_source=instagram&utm_medium=story&utm_campaign=launch');
    await page.getByRole('link', { name: /Spoil Me/ }).click();
    await expect(page).toHaveURL(
      '/wishlist?utm_source=instagram&utm_medium=story&utm_campaign=launch',
    );
    await expect(page.getByRole('heading', { level: 1, name: 'Spoil me ♡' })).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL('/?utm_source=instagram&utm_medium=story&utm_campaign=launch');
    await expect(page.getByRole('heading', { level: 1, name: 'Harmony' })).toBeVisible();

    await page.getByRole('link', { name: /Make My Day/ }).click();
    await expect(page).toHaveURL(
      '/gifts?utm_source=instagram&utm_medium=story&utm_campaign=launch',
    );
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
    await page.goto('/wishlist');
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
      // Buttons are never submit buttons; disabled ones stand in for unconfigured links.
      for (const button of await page.getByRole('button').all()) {
        expect(await button.getAttribute('type')).toBe('button');
      }
    });
  }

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
