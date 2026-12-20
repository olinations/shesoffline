import { test as base, expect, type Locator } from '@playwright/test';

export const ROUTES = [
  '/',
  '/exclusive',
  '/wishlist',
  '/gifts',
  '/about',
  '/privacy',
  '/terms',
  '/contact',
] as const;

/** Fails any test in which the page logs a console error or throws, e.g. a CSP violation. */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(error.message));
      await use(errors);
      expect(errors, 'console errors').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** The y coordinate of an element's bottom edge, failing clearly if it isn't rendered. */
export async function bottomOf(locator: Locator): Promise<number> {
  const box = await locator.boundingBox();
  if (!box) throw new Error(`${locator.toString()} is not rendered`);
  return box.y + box.height;
}
