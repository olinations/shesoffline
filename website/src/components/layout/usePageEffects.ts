import { useEffect, useRef, type RefObject } from 'react';
import { useLocation } from 'react-router';
import { track } from '../../analytics';
import { documentTitle, routeForPath } from '../../config/routes';
import { site } from '../../config/site';

function setMetaContent(name: string, value: string) {
  document.querySelector(`meta[name="${name}"]`)?.setAttribute('content', value);
}

function setRobots(noindex: boolean) {
  let tag = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (noindex) {
    tag ??= Object.assign(document.createElement('meta'), { name: 'robots' });
    tag.content = 'noindex, nofollow';
    document.head.append(tag);
  } else {
    tag?.remove();
  }
}

function setCanonical(href: string | null) {
  let tag = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (href) {
    tag ??= Object.assign(document.createElement('link'), { rel: 'canonical' });
    tag.href = href;
    document.head.append(tag);
  } else {
    tag?.remove();
  }
}

/**
 * Per-navigation housekeeping: document metadata, scroll position, focus for
 * screen-reader users, and the page_view event. The first page's metadata is
 * already in the prerendered HTML; this keeps it correct during client navigation.
 */
export function usePageEffects(mainRef: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    const route = routeForPath(pathname);
    document.title = route ? documentTitle(route) : `Page not found · ${site.brandName}`;
    setMetaContent('description', route?.description ?? site.social.description);
    setRobots(!route || !site.indexing);
    setCanonical(route ? `${site.url}${route.path === '/' ? '/' : route.path}` : null);

    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      mainRef.current?.focus({ preventScroll: true });
    }

    // Guards against React StrictMode's double effect in development.
    if (lastTrackedPath.current !== pathname) {
      lastTrackedPath.current = pathname;
      track('page_view', {});
    }
  }, [pathname, mainRef]);
}
