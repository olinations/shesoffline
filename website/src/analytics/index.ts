import { site } from '../config/site';
import { createAnalytics } from './analytics';

const analytics = createAnalytics(site.analytics);

/** Records an analytics event. A no-op unless a provider is configured in src/config/site.ts. */
export const track: typeof analytics.track = (name, props) => analytics.track(name, props);
