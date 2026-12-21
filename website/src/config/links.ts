import type { LinksConfig } from './types.ts';

/**
 * External destinations. A feature whose link is null is hidden from the public site
 * (and shown in `npm run dev:preview`). Only https:// URLs are accepted.
 */
export const links: LinksConfig = {
  // e.g. { url: 'https://www.instagram.com/yourhandle/', handle: '@yourhandle' }
  instagram: { url: null, handle: null },

  // e.g. { url: 'https://onlyfans.com/yourhandle' }. "My Private World" appears once set.
  onlyFans: { url: null },

  // Throne keeps the shipping address private. e.g. url: 'https://throne.com/yourhandle'
  wishlist: { providerName: 'Throne', url: 'https://throne.com/shesoffline' },

  // Confirm the provider's terms allow this use BEFORE adding a link.
  gifting: { providerName: 'YouPay', url: 'https://youpay.me/shesoffline' },

  // A dedicated inbox, e.g. 'hello@shesoffline.xyz'. Never a personal address.
  email: null,
};
