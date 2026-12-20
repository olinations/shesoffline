import { describe, expect, it } from 'vitest';
import { routes } from '../src/config/routes.ts';
import { site } from '../src/config/site.ts';
import { renderHead } from './head.ts';
import { contentSecurityPolicy, renderHeadersFile } from './headers.ts';

describe('renderHead', () => {
  it('writes page-specific social preview tags', () => {
    const head = renderHead(routes.wishlist, site);
    expect(head).toContain("<title>Spoil me ♡ · She's Offline</title>");
    expect(head).toContain('<link rel="canonical" href="https://shesoffline.xyz/wishlist" />');
    expect(head).toContain(
      'property="og:image" content="https://shesoffline.xyz/images/social/og-default.jpg"',
    );
    expect(head).toContain('name="twitter:card" content="summary_large_image"');
  });

  it('uses the default social title and description on the homepage', () => {
    const head = renderHead(routes.home, site);
    expect(head).toContain(`property="og:title" content="${site.social.title}"`);
    expect(head).toContain(`property="og:description" content="${site.social.description}"`);
  });

  it('marks pages noindex when indexing is off, and never indexes the 404', () => {
    expect(renderHead(routes.home, { ...site, indexing: false })).toContain('noindex');
    expect(renderHead(routes.home, { ...site, indexing: true })).not.toContain('noindex');
    const notFound = renderHead(null, { ...site, indexing: true });
    expect(notFound).toContain('noindex');
    expect(notFound).not.toContain('canonical');
  });

  it('escapes HTML in configured copy', () => {
    const head = renderHead({ ...routes.about, description: '"><script>' }, site);
    expect(head).not.toContain('<script>');
  });
});

describe('security headers', () => {
  it('only allows this origin unless analytics is enabled', () => {
    expect(contentSecurityPolicy({ provider: 'none' })).toContain("connect-src 'self';");
    expect(
      contentSecurityPolicy({
        provider: 'plausible',
        domain: 'x',
        apiHost: 'https://plausible.io',
      }),
    ).toContain("connect-src 'self' https://plausible.io;");
  });

  it('includes the required protections', () => {
    const file = renderHeadersFile(site);
    for (const header of [
      'Content-Security-Policy:',
      "frame-ancestors 'none'",
      'X-Content-Type-Options: nosniff',
      'X-Frame-Options: DENY',
      'Referrer-Policy: strict-origin-when-cross-origin',
      'Permissions-Policy:',
    ]) {
      expect(file).toContain(header);
    }
  });

  it('adds X-Robots-Tag only when indexing is off', () => {
    expect(renderHeadersFile({ ...site, indexing: false })).toContain('X-Robots-Tag: noindex');
    expect(renderHeadersFile({ ...site, indexing: true })).not.toContain('X-Robots-Tag');
  });
});
