import { describe, expect, it } from 'vitest';
import { giftCategories } from '../config/gifts';
import type { Gift } from '../config/types';
import { categoriesInUse, filterGifts, isGiftCategory, sortGifts } from './gifts';

const image = { src: '/x.svg', width: 4, height: 5, alt: '' };
const gift = (overrides: Partial<Gift>): Gift => ({
  id: 'id',
  name: 'Gift',
  price: 10,
  currency: 'USD',
  category: 'beauty',
  url: null,
  available: true,
  order: 1,
  image,
  ...overrides,
});

const sample = [
  gift({ id: 'c', name: 'C', order: 3, category: 'fashion' }),
  gift({ id: 'a', name: 'A', order: 1, category: 'beauty' }),
  gift({ id: 'f', name: 'F', order: 9, category: 'luxury', featured: true }),
  gift({ id: 'b', name: 'B', order: 2, category: 'beauty' }),
];

describe('gift helpers', () => {
  it('sorts featured gifts first, then by order', () => {
    expect(sortGifts(sample).map((g) => g.id)).toEqual(['f', 'a', 'b', 'c']);
  });

  it('filters by category', () => {
    expect(filterGifts(sample, 'beauty').map((g) => g.id)).toEqual(['a', 'b']);
    expect(filterGifts(sample, null)).toHaveLength(4);
  });

  it('lists only categories that have gifts, in label order', () => {
    expect(categoriesInUse(sample, giftCategories)).toEqual(['fashion', 'beauty', 'luxury']);
  });

  it('validates category values from the URL', () => {
    expect(isGiftCategory('beauty', giftCategories)).toBe(true);
    expect(isGiftCategory('toString', giftCategories)).toBe(false);
    expect(isGiftCategory(null, giftCategories)).toBe(false);
  });
});
