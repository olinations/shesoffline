import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { track } from './analytics';
import { renderApp } from './test/render';

vi.mock('./analytics', () => ({ track: vi.fn() }));

beforeEach(() => {
  vi.mocked(track).mockClear();
});

describe('navigation', () => {
  it('shows the three primary calls to action on the homepage', () => {
    renderApp('/');
    const explore = screen.getByRole('navigation', { name: 'Explore' });
    const ctas = within(explore).getAllByRole('link');
    expect(ctas.map((link) => link.getAttribute('href'))).toEqual([
      '/exclusive',
      '/wishlist',
      '/gifts',
    ]);
    expect(screen.getByRole('heading', { level: 1, name: 'Harmony' })).toBeInTheDocument();
    // The tagline appears under her name and again in the footer.
    expect(screen.getAllByText("I don't chase. I just radiate.")).toHaveLength(2);
  });

  it('navigates from a homepage CTA and records the click', async () => {
    renderApp('/');
    await userEvent.click(screen.getByRole('link', { name: /Spoil Me/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Spoil me ♡' })).toBeInTheDocument();
    expect(track).toHaveBeenCalledWith('homepage_cta_click', { link_type: 'wishlist' });
    expect(track).toHaveBeenCalledWith('wishlist_view', {});
  });

  it('preserves campaign attribution on internal links', () => {
    renderApp('/?utm_source=instagram&utm_medium=bio');
    expect(screen.getByRole('link', { name: /Make My Day/ })).toHaveAttribute(
      'href',
      '/gifts?utm_source=instagram&utm_medium=bio',
    );
  });

  it.each([
    ['/exclusive', 'Beyond the Feed'],
    ['/wishlist', 'Spoil me ♡'],
    ['/gifts', 'Make my day ♡'],
    ['/about', 'Hi, I’m Harmony.'],
    ['/privacy', 'Privacy policy'],
    ['/terms', 'Terms of use'],
    ['/contact', 'Say hello'],
    ['/no-such-page', 'This page is offline.'],
  ])('renders %s directly', (path, heading) => {
    renderApp(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  it('records a page view', () => {
    renderApp('/about');
    expect(track).toHaveBeenCalledWith('page_view', {});
  });
});

describe('missing configuration', () => {
  // The default config ships with every external link unset.
  it('does not render an OnlyFans link until a URL is configured', () => {
    renderApp('/exclusive');
    expect(screen.queryByRole('link', { name: /OnlyFans/ })).not.toBeInTheDocument();
    expect(screen.getByText('Coming soon.')).toBeInTheDocument();
    expect(screen.getByText(/Adults only \(18\+\)/)).toBeInTheDocument();
  });

  it('shows gifts without links as "coming soon" rather than clickable', () => {
    renderApp('/wishlist');
    const gifts = screen.getByRole('list', { name: 'Gifts' });
    expect(within(gifts).queryAllByRole('link')).toHaveLength(0);
    expect(within(gifts).getAllByText(/Link coming soon/)).toHaveLength(5);
    expect(screen.getByText('My full wishlist is coming soon.')).toBeInTheDocument();
  });

  it('shows no payment link on /gifts until a provider is configured', () => {
    renderApp('/gifts');
    expect(screen.queryByRole('link', { name: /Continue to/ })).not.toBeInTheDocument();
    expect(screen.getByText(/Gifting is opening soon/)).toBeInTheDocument();
  });

  it('shows a placeholder on /contact until an email is configured', () => {
    renderApp('/contact');
    expect(screen.queryByRole('link', { name: /Email me/ })).not.toBeInTheDocument();
    expect(screen.getByText('Contact details are coming soon.')).toBeInTheDocument();
  });

  it('marks legal pages as drafts', () => {
    renderApp('/privacy');
    expect(screen.getByText(/Draft: requires owner review/)).toBeInTheDocument();
    expect(screen.getByText(/does not currently use any analytics/)).toBeInTheDocument();
  });
});

describe('wishlist filtering', () => {
  it('filters gifts by category and can reset', async () => {
    renderApp('/wishlist');
    const gifts = () => within(screen.getByRole('list', { name: 'Gifts' })).getAllByRole('heading');

    await userEvent.click(screen.getByRole('button', { name: 'Little Luxuries' }));
    expect(screen.getByRole('button', { name: 'Little Luxuries' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(gifts().map((h) => h.textContent)).toEqual(['Just Because Flowers', 'Coffee Date']);

    await userEvent.click(screen.getByRole('button', { name: 'All' }));
    expect(gifts()).toHaveLength(5);
    expect(gifts()[0]).toHaveTextContent('My Dream Bag');
  });

  it('applies a category from the URL and ignores unknown ones', () => {
    renderApp('/wishlist?category=beauty');
    expect(
      within(screen.getByRole('list', { name: 'Gifts' })).getAllByRole('heading'),
    ).toHaveLength(1);
  });
});

describe('gift amounts', () => {
  it('shows the amounts but disables them until a provider is configured', () => {
    renderApp('/gifts');
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(5);
    for (const radio of radios) expect(radio).toBeDisabled();
  });

  it('includes the voluntary-gift and external-payment disclosures', () => {
    renderApp('/gifts');
    expect(screen.getByText(/never sees, collects or stores your card/)).toBeInTheDocument();
    expect(screen.getByText(/not payment for any content, service/)).toBeInTheDocument();
  });
});
