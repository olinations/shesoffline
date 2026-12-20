import { images } from './images.ts';
import type { Gift, GiftAmount, GiftCategory } from './types.ts';

/** Category labels, in the order the wishlist filter shows them. */
export const giftCategories: Record<GiftCategory, string> = {
  fashion: 'Fashion',
  beauty: 'Beauty',
  luxury: 'Luxury',
  'little-luxuries': 'Little Luxuries',
};

/**
 * The wishlist. Add, remove or reorder entries here; no component changes needed.
 * Prices are display-only: the real price is whatever the gifting provider charges.
 * `url: null` shows "Link coming soon" until a real provider link is added.
 */
export const gifts: Gift[] = [
  {
    id: 'dream-bag',
    name: 'My Dream Bag',
    description: 'The one I keep coming back to.',
    price: 1250,
    currency: 'USD',
    category: 'luxury',
    url: null,
    available: true,
    featured: true,
    order: 1,
    image: images.gifts.bag,
  },
  {
    id: 'favorite-scent',
    name: 'My Favorite Scent',
    description: 'Warm, soft, a little unforgettable.',
    price: 325,
    currency: 'USD',
    category: 'beauty',
    url: null,
    available: true,
    order: 2,
    image: images.gifts.scent,
  },
  {
    id: 'something-silky',
    name: 'Something Silky',
    description: 'For slow mornings.',
    price: 95,
    currency: 'USD',
    category: 'fashion',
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
    category: 'little-luxuries',
    url: null,
    available: true,
    order: 4,
    image: images.gifts.flowers,
  },
  {
    id: 'coffee-date',
    name: 'Coffee Date',
    description: 'Oat latte, extra hot.',
    price: 10,
    currency: 'USD',
    category: 'little-luxuries',
    url: null,
    available: true,
    order: 5,
    image: images.gifts.coffee,
  },
];

/** Currency used by the monetary gifting page. */
export const giftCurrency = 'USD';

/** Preset amounts on /gifts. `url` stays null unless the provider supports amount links. */
export const giftAmounts: GiftAmount[] = [
  { id: 'coffee', amount: 10, label: 'Buy me a coffee', url: null },
  { id: 'extra-love', amount: 25, label: 'A little extra love', url: null },
  { id: 'treat', amount: 50, label: 'Treat me', url: null },
  { id: 'blush', amount: 100, label: 'Make me blush', url: null },
  { id: 'spoil', amount: 250, label: 'Really spoil me', url: null },
];
