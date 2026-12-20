import { images } from './images.ts';
import type { Gift, GiftAmount } from './types.ts';

/**
 * The wishlist. Add, remove or reorder entries here; no component changes needed.
 *
 * An item appears on the public site only once it has a real product photo (see
 * images.ts) and its own link on the gifting provider. Until then it's visible in
 * `npm run dev:preview` only. Prices are display-only: the provider charges the real price.
 */
export const gifts: Gift[] = [
  {
    id: 'dream-bag',
    name: 'My Dream Bag',
    price: 1250,
    currency: 'USD',
    url: null,
    available: true,
    order: 1,
    image: images.gifts.bag,
  },
  {
    id: 'favorite-scent',
    name: 'My Favorite Scent',
    price: 325,
    currency: 'USD',
    url: null,
    available: true,
    order: 2,
    image: images.gifts.scent,
  },
  {
    id: 'something-silky',
    name: 'Something Silky',
    price: 95,
    currency: 'USD',
    url: null,
    available: true,
    order: 3,
    image: images.gifts.silk,
  },
  {
    id: 'just-because-flowers',
    name: 'Just Because Flowers',
    price: 50,
    currency: 'USD',
    url: null,
    available: true,
    order: 4,
    image: images.gifts.flowers,
  },
  {
    id: 'coffee-date',
    name: 'Coffee Date',
    price: 10,
    currency: 'USD',
    url: null,
    available: true,
    order: 5,
    image: images.gifts.coffee,
  },
];

/** Currency used by the monetary gifting page. */
export const giftCurrency = 'USD';

/**
 * Suggested amounts on /gifts. An amount is shown only if the provider officially
 * supports a link for that exact amount; otherwise visitors get one button to the
 * provider and choose the amount there.
 */
export const giftAmounts: GiftAmount[] = [
  { id: 'coffee', amount: 10, label: 'Buy me a coffee', url: null },
  { id: 'extra-love', amount: 25, label: 'A little extra love', url: null },
  { id: 'treat', amount: 50, label: 'Treat me', url: null },
  { id: 'blush', amount: 100, label: 'Make me blush', url: null },
  { id: 'spoil', amount: 250, label: 'Really spoil me', url: null },
];
