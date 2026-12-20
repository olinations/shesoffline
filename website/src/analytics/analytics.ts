import { attribution, referrerHost, utmParams } from '../lib/attribution';
import type { AnalyticsConfig } from '../config/types';
import type { AnalyticsEventMap, AnalyticsEventName, AnalyticsPayload } from './events';

type Send = (payload: AnalyticsPayload) => void;

interface BrowserContext {
  origin: string;
  pathname: string;
  search: string;
  referrer: string;
}

function browserContext(): BrowserContext {
  return {
    origin: window.location.origin,
    pathname: window.location.pathname,
    search: window.location.search,
    referrer: document.referrer,
  };
}

function plausibleSender(domain: string, apiHost: string): Send {
  return (payload) => {
    const body = JSON.stringify({
      name: payload.name === 'page_view' ? 'pageview' : payload.name,
      domain,
      url: payload.url,
      referrer: payload.referrer ? `https://${payload.referrer}/` : null,
      props: payload.props,
    });
    // text/plain avoids a CORS preflight; keepalive lets the request finish
    // when the click navigates away to an external site.
    fetch(`${apiHost.replace(/\/$/, '')}/api/event`, {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'text/plain' },
      keepalive: true,
      credentials: 'omit',
    }).catch(() => {
      // Analytics must never affect the visitor's experience.
    });
  };
}

function senderFor(config: AnalyticsConfig): Send | null {
  switch (config.provider) {
    case 'plausible':
      return plausibleSender(config.domain, config.apiHost);
    case 'debug':
      return (payload) => console.info('[analytics]', payload.name, payload);
    case 'none':
      return null;
  }
}

export interface Analytics {
  track<E extends AnalyticsEventName>(name: E, props: AnalyticsEventMap[E]): void;
}

export function createAnalytics(
  config: AnalyticsConfig,
  context: () => BrowserContext = browserContext,
): Analytics {
  const send = senderFor(config);
  return {
    track(name, props) {
      if (!send) return;
      const { origin, pathname, search, referrer } = context();
      const ownHost = new URL(origin).hostname.replace(/^www\./, '');
      const utm = utmParams(search).toString();
      const { source, medium, campaign } = attribution(search, referrer, ownHost);

      send({
        name,
        url: `${origin}${pathname}${utm ? `?${utm}` : ''}`,
        referrer: referrerHost(referrer, ownHost),
        props: {
          ...(props as Record<string, string | number>),
          page: pathname,
          source,
          ...(medium && { medium }),
          ...(campaign && { campaign }),
        },
      });
    },
  };
}
