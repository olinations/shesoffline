import { afterEach, describe, expect, it, vi } from 'vitest';
import { createAnalytics } from './analytics';

const context = () => ({
  origin: 'https://shesoffline.xyz',
  pathname: '/gifts',
  search: '?utm_source=instagram&utm_medium=story&utm_campaign=launch&email=jane@example.com',
  referrer: 'https://l.instagram.com/?u=secret&e=token',
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('analytics', () => {
  it('sends nothing when disabled', () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    createAnalytics({ provider: 'none' }, context).track('page_view', {});
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends Plausible events with campaign context and no personal data', () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response());
    vi.stubGlobal('fetch', fetchMock);

    createAnalytics(
      { provider: 'plausible', domain: 'shesoffline.xyz', apiHost: 'https://plausible.io' },
      context,
    ).track('gift_provider_click', { amount: 25, currency: 'USD', link_type: 'provider_link' });

    expect(fetchMock).toHaveBeenCalledOnce();
    const [endpoint, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(endpoint).toBe('https://plausible.io/api/event');
    expect(init.credentials).toBe('omit');
    expect(init.keepalive).toBe(true);

    const body = JSON.parse(init.body as string);
    expect(body).toEqual({
      name: 'gift_provider_click',
      domain: 'shesoffline.xyz',
      url: 'https://shesoffline.xyz/gifts?utm_source=instagram&utm_medium=story&utm_campaign=launch',
      referrer: 'https://l.instagram.com/',
      props: {
        amount: 25,
        currency: 'USD',
        link_type: 'provider_link',
        page: '/gifts',
        source: 'instagram',
        medium: 'story',
        campaign: 'launch',
      },
    });
    expect(init.body).not.toContain('jane@example.com');
    expect(init.body).not.toContain('secret');
  });

  it('maps page_view to Plausible pageview', () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response());
    vi.stubGlobal('fetch', fetchMock);
    createAnalytics(
      { provider: 'plausible', domain: 'shesoffline.xyz', apiHost: 'https://plausible.io/' },
      context,
    ).track('page_view', {});
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(JSON.parse(init.body as string).name).toBe('pageview');
  });

  it('never throws when the network fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const analytics = createAnalytics(
      { provider: 'plausible', domain: 'shesoffline.xyz', apiHost: 'https://plausible.io' },
      context,
    );
    expect(() => analytics.track('page_view', {})).not.toThrow();
  });
});
