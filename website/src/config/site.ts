import { images } from './images.ts';
import type { SiteConfig } from './types.ts';

export const site: SiteConfig = {
  brandName: "She's Offline",
  creatorName: 'Harmony',
  domain: 'shesoffline.xyz',
  url: 'https://shesoffline.xyz',
  lang: 'en',
  locale: 'en_US',
  taglines: {
    primary: "I don't chase. I radiate.",
    secondary: [
      'Beyond the feed.',
      'The best things happen offline.',
      'A little more of my world.',
      'Good energy only.',
    ],
  },
  themeColor: '#F7F0E8',

  // Off by default: pages carry `noindex` until Harmony decides she wants to be in search results.
  indexing: false,

  pages: {
    exclusive: true,
    wishlist: true,
    gifts: true,
    style: true,
    // Switched off for now; the page and its copy are kept for later.
    about: false,
  },

  // Disabled until a provider is chosen. Example:
  // analytics: { provider: 'plausible', domain: 'shesoffline.xyz', apiHost: 'https://plausible.io' },
  analytics: { provider: 'none' },

  social: {
    title: "She's Offline",
    description: 'A little more of my world. ✨',
    image: images.social,
  },
};
