import { NavLink, useLocation } from 'react-router';
import { primaryNav } from '../../config/navigation';
import { withAttribution } from '../../lib/attribution';
import { InternalLink } from '../ui/InternalLink';
import { Wordmark } from '../ui/Wordmark';
import { MobileMenu } from './MobileMenu';

export function SiteHeader() {
  const { search } = useLocation();
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <InternalLink to="/" className="-my-3 py-3">
          <Wordmark />
          <span className="sr-only">, home</span>
        </InternalLink>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={withAttribution(item.to, search)}
                  className="eyebrow py-3 text-taupe-deep transition-colors duration-200 hover:text-ink aria-[current=page]:text-ink"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {primaryNav.length > 0 && <MobileMenu items={primaryNav} />}
      </div>
    </header>
  );
}
