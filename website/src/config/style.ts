import { images } from './images.ts';
import type { StyleLook } from './types.ts';

/**
 * Shop My Style. Each look is a photo of Harmony wearing it plus the pieces in it.
 * Add, remove or reorder looks and products here; no component changes needed.
 *
 * Everything below is a placeholder until real products and affiliate links are
 * supplied: brands read "Brand name" and every `url` is null, so each Shop button is
 * shown disabled. Use only links from programs you have actually joined, and keep the
 * commission disclosure (content.style.disclosure) accurate.
 */
export const styleLooks: StyleLook[] = [
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    description: 'Florals, bare shoulders and warm light. My favourite way to end a beach day.',
    image: images.hero,
    shopAllUrl: null,
    featured: true,
    order: 1,
    products: [
      { id: 'floral-dress', brand: 'Brand name', name: 'Floral off-the-shoulder dress', url: null },
      { id: 'gold-bangles', brand: 'Brand name', name: 'Delicate gold bangles', url: null },
      { id: 'bronzer', brand: 'Brand name', name: 'Sun-kissed bronzer', url: null },
    ],
  },
  {
    id: 'slow-sunday',
    title: 'Slow Sunday',
    description: 'Silk, good coffee and absolutely nowhere to be.',
    image: images.style.sunday,
    shopAllUrl: null,
    order: 2,
    products: [
      { id: 'silk-set', brand: 'Brand name', name: 'Silk lounge set', url: null },
      { id: 'slippers', brand: 'Brand name', name: 'Shearling slides', url: null },
      { id: 'candle', brand: 'Brand name', name: 'My favourite candle', url: null },
    ],
  },
  {
    id: 'date-night',
    title: 'Date Night',
    description: 'One great dress, one great scent. Keep everything else simple.',
    image: images.style.evening,
    shopAllUrl: null,
    order: 3,
    products: [
      { id: 'slip-dress', brand: 'Brand name', name: 'Satin slip dress', url: null },
      { id: 'heels', brand: 'Brand name', name: 'Strappy heels', url: null },
      { id: 'fragrance', brand: 'Brand name', name: 'Signature fragrance', url: null },
    ],
  },
];
