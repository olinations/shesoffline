/**
 * Returns the URL if it is a well-formed https:// link, otherwise null.
 * Everything that renders an external link goes through this, so a typo or an
 * unsafe scheme (javascript:, http:, data:) in config degrades to "coming soon".
 */
export function safeExternalUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname.includes('.') ? parsed.href : null;
  } catch {
    return null;
  }
}

const EMAIL_PATTERN = /^[^\s@<>()"]+@[^\s@<>()"]+\.[^\s@<>()"]+$/;

export function mailtoHref(email: string | null | undefined): string | null {
  return email && EMAIL_PATTERN.test(email) ? `mailto:${email}` : null;
}
