import { track } from '../../analytics';
import { footerNav } from '../../config/navigation';
import { links } from '../../config/links';
import { site } from '../../config/site';
import { safeExternalUrl } from '../../lib/links';
import { ExternalLink } from '../ui/ExternalLink';
import { InternalLink } from '../ui/InternalLink';
import { Wordmark } from '../ui/Wordmark';

export function SiteFooter() {
  const instagram = safeExternalUrl(links.instagram.url);
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-6 py-14 text-center sm:px-10 md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col gap-2">
          <Wordmark />
          <p className="font-display text-lg text-taupe-deep italic">{site.taglines.primary}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerNav.map((item) => (
              <li key={item.to}>
                <InternalLink
                  to={item.to}
                  className="eyebrow inline-block py-3 text-taupe-deep hover:text-ink"
                >
                  {item.label}
                </InternalLink>
              </li>
            ))}
            {instagram && (
              <li>
                <ExternalLink
                  href={instagram}
                  onClick={() => track('instagram_link_click', { link_type: 'footer' })}
                  className="eyebrow inline-block py-3 text-taupe-deep hover:text-ink"
                >
                  Instagram
                </ExternalLink>
              </li>
            )}
          </ul>
        </nav>
        <p className="text-xs text-taupe-deep">
          © {new Date().getFullYear()} {site.brandName}
        </p>
      </div>
    </footer>
  );
}
