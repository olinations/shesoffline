import type { ImageAsset } from './types.ts';

/**
 * Every image on the site is defined here.
 *
 * Placeholders live in public/images/<group>/placeholder-*.svg and are labelled
 * "PLACEHOLDER". They are never shown on the public site: anything that still uses one
 * appears only in `npm run dev:preview`.
 *
 * To use a real photo: put the original in images-src/<group>/, run `npm run images`,
 * then swap the placeholder() call for the optimized() snippet the script prints.
 */

function placeholder(path: string, width: number, height: number, alt: string): ImageAsset {
  return { src: path, width, height, alt, placeholder: true };
}

/**
 * An image produced by `npm run images`: AVIF + WebP at several widths, named
 * `<base>-<width>.<ext>`. `width`/`height` are the largest rendition's dimensions.
 */
export function optimized(
  base: string,
  widths: readonly number[],
  width: number,
  height: number,
  alt: string,
): ImageAsset {
  const set = (ext: string) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
  const largest = Math.max(...widths);
  return {
    src: `${base}-${largest}.webp`,
    srcSet: set('webp'),
    sources: [{ type: 'image/avif', srcSet: set('avif') }],
    width,
    height,
    alt,
  };
}

const hero: ImageAsset = {
  ...optimized(
    '/images/hero/harmony-beach',
    [480, 800, 1200, 1320],
    1320,
    2220,
    'Harmony laughing on the beach at golden hour in a floral off-the-shoulder dress',
  ),
  focus: '50% 22%',
};

export const images = {
  hero,
  // Shown only on the About page, which is switched off for now.
  portrait: placeholder(
    '/images/profile/placeholder-portrait.svg',
    1200,
    1500,
    'Portrait of Harmony smiling, wearing a champagne silk blouse',
  ),
  // The hero photo until a dedicated "My Private World" photo is supplied.
  exclusive: hero,
  style: {
    sunday: placeholder(
      '/images/style/placeholder-look-sunday.svg',
      1200,
      1500,
      'Harmony in a relaxed silk lounge set on a slow Sunday morning',
    ),
    evening: placeholder(
      '/images/style/placeholder-look-evening.svg',
      1200,
      1500,
      'Harmony dressed for an evening out in a satin slip dress',
    ),
  },
  social: {
    src: '/images/social/og-default.jpg',
    width: 1200,
    height: 630,
    alt: "She's Offline — A little more of my world.",
  },
  gifts: {
    ipad: optimized('/images/wishlist/ipad', [292], 292, 340, 'An iPad in space black'),
    ipadPro: optimized(
      '/images/wishlist/ipad-pro',
      [480, 514],
      514,
      590,
      'An iPad in a warm starlight finish',
    ),
    bag: optimized(
      '/images/wishlist/ysl-bag',
      [480, 800, 1200, 1260],
      1260,
      1260,
      'The gold YSL charm and chain on a black leather Saint Laurent bag',
    ),
    flowers: optimized(
      '/images/wishlist/roses',
      [480, 744],
      744,
      864,
      'Pink roses in a round white Venus et Fleur box',
    ),
  },
} satisfies Record<string, ImageAsset | Record<string, ImageAsset>>;
