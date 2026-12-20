import type { AnchorHTMLAttributes } from 'react';

interface ExternalLinkProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'target'
> {
  /** Must already be validated with safeExternalUrl() or mailtoHref(). */
  href: string;
}

/**
 * Opens in the same tab on purpose: new windows and popups are unreliable inside
 * Instagram's in-app browser. The Referrer-Policy header limits what's shared to our origin.
 */
export function ExternalLink({ href, rel, ...props }: ExternalLinkProps) {
  return <a href={href} rel={rel ?? 'external noopener'} {...props} />;
}
