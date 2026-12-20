import { useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { ErrorBoundary } from './ErrorBoundary';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { usePageEffects } from './usePageEffects';

export function SiteLayout() {
  const mainRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  usePageEffects(mainRef);

  // The homepage is a full-bleed editorial hero with its own wordmark, so it has no header.
  const isHome = pathname === '/';

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="eyebrow sr-only z-50 bg-ink px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      {!isHome && <SiteHeader />}
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      {/* The homepage shows the social icons in its hero. */}
      <SiteFooter showSocial={!isHome} />
    </div>
  );
}
