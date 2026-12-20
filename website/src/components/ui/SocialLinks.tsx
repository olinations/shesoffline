import { Mail } from 'lucide-react';
import { track } from '../../analytics';
import type { SocialPlacement } from '../../analytics/events';
import { links } from '../../config/links';
import { mailtoHref, safeExternalUrl } from '../../lib/links';
import { ExternalLink } from './ExternalLink';

/** A simple camera outline; Lucide doesn't ship brand marks. */
function InstagramIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

const iconLink =
  'inline-flex size-11 items-center justify-center opacity-80 transition-opacity duration-200 hover:opacity-100';

/** Instagram and email icons, each shown only when configured. */
export function SocialLinks({
  placement,
  className = '',
}: {
  placement: SocialPlacement;
  className?: string;
}) {
  const instagram = safeExternalUrl(links.instagram.url);
  const email = mailtoHref(links.email);
  if (!instagram && !email) return null;

  return (
    <ul className={`flex items-center ${className}`}>
      {instagram && (
        <li>
          <ExternalLink
            href={instagram}
            aria-label="Instagram"
            onClick={() => track('instagram_link_click', { link_type: placement })}
            className={iconLink}
          >
            <InstagramIcon className="size-5" />
          </ExternalLink>
        </li>
      )}
      {email && (
        <li>
          <ExternalLink
            href={email}
            aria-label="Email"
            onClick={() => track('email_link_click', { link_type: placement })}
            className={iconLink}
          >
            <Mail aria-hidden="true" strokeWidth={1.25} className="size-5" />
          </ExternalLink>
        </li>
      )}
    </ul>
  );
}
