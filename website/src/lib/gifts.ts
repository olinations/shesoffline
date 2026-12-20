import type { Gift, GiftCategory } from '../config/types';

/** Gifts in display order: featured first, then by `order`, then by name for stability. */
export function sortGifts(gifts: readonly Gift[]): Gift[] {
  return [...gifts].sort(
    (a, b) =>
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      a.order - b.order ||
      a.name.localeCompare(b.name),
  );
}

export function filterGifts(gifts: readonly Gift[], category: GiftCategory | null): Gift[] {
  return sortGifts(category ? gifts.filter((gift) => gift.category === category) : gifts);
}

/** Categories that actually have gifts, in the configured label order. */
export function categoriesInUse(
  gifts: readonly Gift[],
  labels: Record<GiftCategory, string>,
): GiftCategory[] {
  const used = new Set(gifts.map((gift) => gift.category));
  return (Object.keys(labels) as GiftCategory[]).filter((category) => used.has(category));
}

export function isGiftCategory(
  value: string | null,
  labels: Record<GiftCategory, string>,
): value is GiftCategory {
  return value !== null && Object.hasOwn(labels, value);
}
