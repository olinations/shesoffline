import { content } from './content.ts';
import { images } from './images.ts';
import { site } from './site.ts';
import type { ImageAsset } from './types.ts';

export type RouteKey =
  'home' | 'exclusive' | 'wishlist' | 'gifts' | 'about' | 'privacy' | 'terms' | 'contact';

export interface RouteMeta {
  key: RouteKey;
  path: string;
  /** Page title without the brand suffix. */
  title: string;
  description: string;
  image: ImageAsset;
  enabled: boolean;
}

/**
 * Single source of truth for page metadata. Used at runtime (document title) and at
 * build time, where each enabled route is written out as its own HTML file with
 * page-specific social preview tags (see build/site-plugin.ts).
 */
export const routes: Record<RouteKey, RouteMeta> = {
  home: {
    key: 'home',
    path: '/',
    title: site.social.title,
    description: site.social.description,
    image: site.social.image,
    enabled: true,
  },
  exclusive: {
    key: 'exclusive',
    path: '/exclusive',
    title: content.exclusive.title,
    description: content.exclusive.body,
    image: site.social.image,
    enabled: site.pages.exclusive,
  },
  wishlist: {
    key: 'wishlist',
    path: '/wishlist',
    title: content.wishlist.title,
    description: content.wishlist.subtitle,
    image: site.social.image,
    enabled: site.pages.wishlist,
  },
  gifts: {
    key: 'gifts',
    path: '/gifts',
    title: content.gifts.title,
    description: content.gifts.subtitle,
    image: site.social.image,
    enabled: site.pages.gifts,
  },
  about: {
    key: 'about',
    path: '/about',
    title: `About ${site.creatorName}`,
    description: content.about.intro,
    image: images.social,
    enabled: site.pages.about,
  },
  privacy: {
    key: 'privacy',
    path: '/privacy',
    title: 'Privacy',
    description: `How ${site.brandName} handles your information.`,
    image: site.social.image,
    enabled: true,
  },
  terms: {
    key: 'terms',
    path: '/terms',
    title: 'Terms',
    description: `Terms of use for ${site.brandName}.`,
    image: site.social.image,
    enabled: true,
  },
  contact: {
    key: 'contact',
    path: '/contact',
    title: content.contact.title,
    description: content.contact.body,
    image: site.social.image,
    enabled: true,
  },
};

export const enabledRoutes = Object.values(routes).filter((route) => route.enabled);

export function documentTitle(route: Pick<RouteMeta, 'key' | 'title'>): string {
  return route.key === 'home' ? site.brandName : `${route.title} · ${site.brandName}`;
}

/** The enabled route for a pathname, or null for a 404. Tolerates a trailing slash. */
export function routeForPath(pathname: string): RouteMeta | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return enabledRoutes.find((route) => route.path === normalized) ?? null;
}
