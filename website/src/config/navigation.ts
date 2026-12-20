import { content } from './content.ts';
import { routes } from './routes.ts';

export interface NavItem {
  to: string;
  label: string;
}

export type PrimaryKey = 'exclusive' | 'wishlist' | 'gifts' | 'style';

/** The destinations, in display order. Hidden features drop out automatically. */
export const primaryKeys = (['exclusive', 'wishlist', 'gifts', 'style'] as const).filter(
  (key): key is PrimaryKey => routes[key].enabled,
);

/** Navigation shown in the header on inner pages. */
export const primaryNav: NavItem[] = primaryKeys.map((key) => ({
  to: routes[key].path,
  label: content.home.ctas[key].title,
}));
