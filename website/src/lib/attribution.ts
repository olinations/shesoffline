/**
 * Campaign attribution via standard UTM parameters. Attribution lives only in the URL:
 * internal links carry the utm_* parameters forward, so nothing is written to cookies
 * or storage, and no visitor is identified.
 */

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

const MAX_VALUE_LENGTH = 100;

/** Only the utm_* parameters from a query string, trimmed to a sane length. */
export function utmParams(search: string): URLSearchParams {
  const input = new URLSearchParams(search);
  const output = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = input.get(key)?.trim();
    if (value) output.set(key, value.slice(0, MAX_VALUE_LENGTH));
  }
  return output;
}

/** Appends the current page's utm_* parameters to an internal path. */
export function withAttribution(to: string, currentSearch: string): string {
  const utm = utmParams(currentSearch);
  if (utm.size === 0) return to;

  const [pathAndQuery = '', hash] = to.split('#', 2);
  const [path = '', query = ''] = pathAndQuery.split('?', 2);
  const params = new URLSearchParams(query);
  for (const [key, value] of utm) if (!params.has(key)) params.set(key, value);

  return `${path}?${params.toString()}${hash === undefined ? '' : `#${hash}`}`;
}

const KNOWN_REFERRERS: [pattern: RegExp, source: string][] = [
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)facebook\.com$/, 'facebook'],
  [/(^|\.)threads\.net$/, 'threads'],
  [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)(x|twitter)\.com$|^t\.co$/, 'x'],
];

/** The referring site reduced to its hostname. Never the full URL, which may contain personal data. */
export function referrerHost(referrer: string, ownHost: string): string | null {
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    return host && host !== ownHost ? host : null;
  } catch {
    return null;
  }
}

export interface Attribution {
  source: string;
  medium?: string;
  campaign?: string;
}

/**
 * Traffic source: utm_source if present, otherwise a recognised referrer
 * (Instagram's in-app browser often sends l.instagram.com), otherwise "direct".
 */
export function attribution(search: string, referrer: string, ownHost: string): Attribution {
  const utm = utmParams(search);
  const host = referrerHost(referrer, ownHost);
  const known = host && KNOWN_REFERRERS.find(([pattern]) => pattern.test(host))?.[1];

  const result: Attribution = { source: utm.get('utm_source') ?? known ?? host ?? 'direct' };
  const medium = utm.get('utm_medium');
  const campaign = utm.get('utm_campaign');
  if (medium) result.medium = medium;
  if (campaign) result.campaign = campaign;
  return result;
}
