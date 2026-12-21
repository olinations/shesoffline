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
    id: 'new-ipad',
    name: 'A new iPad',
    price: 900,
    currency: 'USD',
    url: 'https://throne.com/shesoffline/item/70259366-fc23-4e26-9b36-a1bdc60085cd',
    available: true,
    order: 3,
    image: images.gifts.ipad,
  },
  {
    id: 'ipad-pro',
    name: 'iPad Pro',
    price: 2400,
    currency: 'USD',
    url: 'https://throne.com/shesoffline/item/303dd952-02ff-4820-b507-619480f094f0',
    available: true,
    order: 4,
    image: images.gifts.ipadPro,
  },
  {
    id: 'dream-bag',
    name: 'My YSL Dream Bag',
    price: 1690,
    currency: 'USD',
    url: 'https://throne.com/shesoffline/item/2f3da4ee-f22a-47e3-b2db-eaa724f7e49f',
    available: true,
    order: 1,
    image: images.gifts.bag,
  },
  {
    id: 'venus-et-fleur-roses',
    name: 'Venus et Fleur Roses',
    // Price to come.
    currency: 'USD',
    url: 'https://throne.com/shesoffline/item/07a0c7d0-64a1-4229-b240-8bf3845dd464',
    available: true,
    order: 2,
    image: images.gifts.flowers,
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
