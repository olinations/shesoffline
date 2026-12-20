import { describe, expect, it } from 'vitest';
import type { Gift } from '../config/types';
import { sortGifts } from './gifts';

const photo = { src: '/images/wishlist/bag-800.webp', width: 4, height: 5, alt: 'A bag' };
const gift = (overrides: Partial<Gift>): Gift => ({
  id: 'id',
  name: 'Gift',
  price: 10,
  currency: 'USD',
  url: 'https://throne.com/example/item/1',
  available: true,
  order: 1,
  image: photo,
  ...overrides,
});

describe('gift helpers', () => {
  it('sorts by order, then name', () => {
    const sorted = sortGifts([
      gift({ id: 'c', name: 'C', order: 2 }),
      gift({ id: 'b', name: 'B', order: 1 }),
      gift({ id: 'a', name: 'A', order: 1 }),
    ]);
    expect(sorted.map((g) => g.id)).toEqual(['a', 'b', 'c']);
  });
});
