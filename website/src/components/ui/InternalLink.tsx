import type { ComponentProps } from 'react';
import { Link, useLocation } from 'react-router';
import { withAttribution } from '../../lib/attribution';

type InternalLinkProps = Omit<ComponentProps<typeof Link>, 'to'> & { to: string };

/** A router link that carries the visitor's utm_* parameters to the next page. */
export function InternalLink({ to, ...props }: InternalLinkProps) {
  const { search } = useLocation();
  return <Link to={withAttribution(to, search)} {...props} />;
}
