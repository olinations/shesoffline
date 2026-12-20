import { content } from './content.ts';
import { routes } from './routes.ts';

export interface NavItem {
  to: string;
  label: string;
}

/** Main navigation, shown in the header on inner pages. Disabled pages drop out automatically. */
export const primaryNav: NavItem[] = [
  { route: routes.exclusive, label: content.home.ctas.exclusive.title },
  { route: routes.wishlist, label: content.home.ctas.wishlist.title },
  { route: routes.gifts, label: content.home.ctas.gifts.title },
  { route: routes.about, label: 'About' },
]
  .filter(({ route }) => route.enabled)
  .map(({ route, label }) => ({ to: route.path, label }));

export const footerNav: NavItem[] = [
  { to: routes.privacy.path, label: 'Privacy' },
  { to: routes.terms.path, label: 'Terms' },
  { to: routes.contact.path, label: 'Contact' },
];
