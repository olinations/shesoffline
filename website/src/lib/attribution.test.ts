import { describe, expect, it } from 'vitest';
import { attribution, referrerHost, utmParams, withAttribution } from './attribution';

describe('utmParams', () => {
  it('keeps only utm_* parameters', () => {
    const params = utmParams('?utm_source=instagram&utm_medium=bio&email=a@b.c&fbclid=xyz');
    expect(params.toString()).toBe('utm_source=instagram&utm_medium=bio');
  });

  it('truncates overlong values', () => {
    expect(utmParams(`?utm_campaign=${'x'.repeat(500)}`).get('utm_campaign')).toHaveLength(100);
  });
});

describe('withAttribution', () => {
  it('carries utm parameters to internal links', () => {
    expect(withAttribution('/wishlist', '?utm_source=instagram&utm_medium=story&other=1')).toBe(
      '/wishlist?utm_source=instagram&utm_medium=story',
    );
  });

  it('leaves links unchanged when there is no campaign', () => {
    expect(withAttribution('/gifts', '?category=beauty')).toBe('/gifts');
  });

  it('keeps existing query parameters and hashes', () => {
    expect(withAttribution('/wishlist?category=beauty#top', '?utm_source=instagram')).toBe(
      '/wishlist?category=beauty&utm_source=instagram#top',
    );
  });
});

describe('attribution', () => {
  it('prefers utm_source', () => {
    expect(
      attribution('?utm_source=instagram&utm_medium=dm&utm_campaign=launch', '', 'shesoffline.xyz'),
    ).toEqual({ source: 'instagram', medium: 'dm', campaign: 'launch' });
  });

  it("recognises Instagram's link shim as the referrer", () => {
    expect(
      attribution(
        '',
        'https://l.instagram.com/?u=https%3A%2F%2Fshesoffline.xyz',
        'shesoffline.xyz',
      ),
    ).toEqual({
      source: 'instagram',
    });
  });

  it('falls back to direct', () => {
    expect(attribution('', '', 'shesoffline.xyz')).toEqual({ source: 'direct' });
  });
});

describe('referrerHost', () => {
  it('reduces the referrer to a hostname, dropping paths and queries', () => {
    expect(referrerHost('https://www.example.com/private/page?user=jane', 'shesoffline.xyz')).toBe(
      'example.com',
    );
  });

  it('ignores internal referrers', () => {
    expect(referrerHost('https://shesoffline.xyz/gifts', 'shesoffline.xyz')).toBeNull();
  });
});
