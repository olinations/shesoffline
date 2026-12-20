import { bottomOf, DESTINATIONS, expect, ROUTES, test } from './fixtures';

const WIDTHS = [375, 390, 430, 768, 1440];

for (const width of WIDTHS) {
  test.describe(`${width}px`, () => {
    test.use({ viewport: { width, height: width >= 768 ? 1000 : 844 } });

    for (const path of ROUTES) {
      test(`${path} renders without overflow, broken images or small touch targets`, async ({
        page,
      }) => {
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

        if (width < 768) {
          for (const target of await page.locator('main a, main button, footer a').all()) {
            const box = await target.boundingBox();
            expect(box?.height, `${await target.innerText()} touch target`).toBeGreaterThanOrEqual(
              44,
            );
          }
        }
      });
    }
  });
}

test.describe("Instagram's in-app browser", () => {
  // Instagram's own toolbars leave roughly 390×660 of usable viewport on a modern iPhone.
  for (const width of [375, 390, 430]) {
    test(`all four destinations are visible without scrolling at ${width}×660`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 660 });
      await page.goto('/?utm_source=instagram&utm_medium=bio');
      for (const name of DESTINATIONS) {
        expect(
          await bottomOf(page.getByRole('link', { name })),
          `${name} is above the fold`,
        ).toBeLessThanOrEqual(660);
      }
    });
  }
});
