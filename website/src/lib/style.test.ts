import { describe, expect, it } from 'vitest';
import type { StyleLook } from '../config/types';
import { sortLooks } from './style';

const look = (id: string, order: number, featured = false): StyleLook => ({
  id,
  title: id,
  description: '',
  image: { src: '/x.svg', width: 4, height: 5, alt: '' },
  shopAllUrl: null,
  featured,
  order,
  products: [],
});

describe('sortLooks', () => {
  it('puts featured looks first, then sorts by order', () => {
    const sorted = sortLooks([look('a', 1), look('b', 3, true), look('c', 2)]);
    expect(sorted.map((l) => l.id)).toEqual(['b', 'a', 'c']);
  });
});
