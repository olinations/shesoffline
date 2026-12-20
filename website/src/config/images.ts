import type { ImageAsset } from './types.ts';

/**
 * Every image on the site is defined here.
 *
 * Placeholders live in public/images/<group>/placeholder-*.svg and are labelled
 * "PLACEHOLDER" so they can't be mistaken for finished artwork.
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

export const images = {
  hero: {
    ...optimized(
      '/images/hero/harmony-beach',
      [480, 800, 1200],
      1200,
      2018,
      'Harmony laughing on the beach at golden hour in a floral off-the-shoulder dress',
    ),
    focus: '50% 22%',
  },
  portrait: placeholder(
    '/images/profile/placeholder-portrait.svg',
    1200,
    1500,
    'Portrait of Harmony smiling, wearing a champagne silk blouse',
  ),
  exclusive: placeholder(
    '/images/exclusive/placeholder-exclusive.svg',
    1200,
    1600,
    'Harmony in a dimly lit room, glancing toward the camera',
  ),
  social: {
    src: '/images/social/og-default.jpg',
    width: 1200,
    height: 630,
    alt: "She's Offline — A little more of my world.",
  },
  gifts: {
    bag: placeholder(
      '/images/wishlist/placeholder-bag.svg',
      800,
      1000,
      'A structured leather handbag',
    ),
    scent: placeholder(
      '/images/wishlist/placeholder-scent.svg',
      800,
      1000,
      'A glass perfume bottle',
    ),
    silk: placeholder('/images/wishlist/placeholder-silk.svg', 800, 1000, 'Folded champagne silk'),
    flowers: placeholder(
      '/images/wishlist/placeholder-flowers.svg',
      800,
      1000,
      'A bouquet of garden roses',
    ),
    coffee: placeholder(
      '/images/wishlist/placeholder-coffee.svg',
      800,
      1000,
      'A latte in a ceramic cup',
    ),
  },
} satisfies Record<string, ImageAsset | Record<string, ImageAsset>>;
