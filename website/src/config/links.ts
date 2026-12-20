import type { LinksConfig } from './types.ts';

/**
 * External destinations. Anything left null renders a graceful "coming soon" state
 * instead of a link. Only https:// URLs are accepted (mailto: for the email).
 */
export const links: LinksConfig = {
  // e.g. { url: 'https://www.instagram.com/yourhandle/', handle: '@yourhandle' }
  instagram: { url: null, handle: null },

  // e.g. { url: 'https://onlyfans.com/yourhandle' }
  onlyFans: { url: null },

  // Throne keeps the shipping address private. e.g. url: 'https://throne.com/yourhandle'
  wishlist: { providerName: 'Throne', url: null },

  // Confirm the provider's terms allow this use BEFORE adding a link.
  gifting: { providerName: null, url: null, supportsCustomAmount: false },

  // Use a dedicated inbox, e.g. 'hello@shesoffline.xyz'. Never a personal address.
  contactEmail: null,
};
