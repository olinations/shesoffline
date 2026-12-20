import { routes } from '../../config/routes';
import { site } from '../../config/site';
import { InternalLink } from '../ui/InternalLink';
import { SocialLinks } from '../ui/SocialLinks';

export function SiteFooter({ showSocial }: { showSocial: boolean }) {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-6 py-6 sm:justify-between sm:px-10">
        <p className="text-xs text-taupe-deep">
          © {new Date().getFullYear()} {site.brandName}
        </p>
        <div className="flex items-center gap-4">
          {routes.legal.enabled && (
            <InternalLink
              to={routes.legal.path}
              className="eyebrow inline-flex min-h-11 items-center text-taupe-deep transition-colors duration-200 hover:text-ink"
            >
              {routes.legal.title}
            </InternalLink>
          )}
          {showSocial && <SocialLinks placement="footer" className="-mr-3 text-taupe-deep" />}
        </div>
      </div>
    </footer>
  );
}
