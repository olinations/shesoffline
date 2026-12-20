import type { Gift } from '../config/types.ts';

/** Gifts in display order: by `order`, then by name for stability. */
export function sortGifts(gifts: readonly Gift[]): Gift[] {
  return [...gifts].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}
