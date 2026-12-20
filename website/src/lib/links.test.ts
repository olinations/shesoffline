import { describe, expect, it } from 'vitest';
import { mailtoHref, safeExternalUrl } from './links';

describe('safeExternalUrl', () => {
  it('accepts https URLs', () => {
    expect(safeExternalUrl('https://throne.com/example')).toBe('https://throne.com/example');
  });

  it.each([
    null,
    undefined,
    '',
    'not a url',
    'http://example.com',
    'javascript:alert(1)',
    'https://localhost',
  ])('rejects %s', (value) => {
    expect(safeExternalUrl(value)).toBeNull();
  });
});

describe('mailtoHref', () => {
  it('builds a mailto link for a valid address', () => {
    expect(mailtoHref('hello@shesoffline.xyz')).toBe('mailto:hello@shesoffline.xyz');
  });

  it.each([null, '', 'hello', 'hello@', 'a b@c.d'])('rejects %s', (value) => {
    expect(mailtoHref(value)).toBeNull();
  });
});
