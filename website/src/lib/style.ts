import type { StyleLook } from '../config/types.ts';

/** Looks in display order: featured first, then by `order`. */
export function sortLooks(looks: readonly StyleLook[]): StyleLook[] {
  return [...looks].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.order - b.order,
  );
}
