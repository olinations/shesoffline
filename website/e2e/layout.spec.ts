import { bottomOf, expect, ROUTES, test } from './fixtures';

const WIDTHS = [375, 390, 430, 768, 1440];

for (const width of WIDTHS) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: width >= 768 ? 1000 : 844 } });

    for (const path of ROUTES) {
      test(`${path} renders without overflow or broken images`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);

        // Bring lazy images into view, then confirm every image actually decoded.
        for (const image of await page.locator('img').all()) {
          await image.scrollIntoViewIfNeeded();
          await expect
            .poll(() =>
              image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
            )
            .toBe(true);
        }
      });
    }
  });
}

test.describe("Instagram's in-app browser", () => {
  // Instagram's own toolbars leave roughly 390×660 of usable viewport on a modern iPhone.
  test.use({ viewport: { width: 390, height: 660 } });

  test('homepage calls to action are visible without scrolling', async ({ page }) => {
    await page.goto('/?utm_source=instagram&utm_medium=bio');
    for (const name of [/My Private World/, /Spoil Me/, /Make My Day/]) {
      expect(
        await bottomOf(page.getByRole('link', { name })),
        `${name} is above the fold`,
      ).toBeLessThanOrEqual(660);
    }
  });
});
