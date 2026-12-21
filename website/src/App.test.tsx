import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { track } from './analytics';
import { renderApp } from './test/render';

vi.mock('./analytics', () => ({ track: vi.fn() }));

// No links on any wishlist item, whatever src/config/gifts.ts currently holds.
vi.mock('./config/gifts', async (importOriginal) => {
  const original = await importOriginal<typeof import('./config/gifts')>();
  return { ...original, gifts: original.gifts.map((gift) => ({ ...gift, url: null })) };
});

// No external links at all, whatever src/config/links.ts currently holds.
vi.mock('./config/links', () => ({
  links: {
    instagram: { url: null, handle: null },
    onlyFans: { url: null },
    wishlist: { providerName: 'Throne', url: null },
    gifting: { providerName: null, url: null },
    email: null,
  },
}));

beforeEach(() => {
  vi.mocked(track).mockClear();
});

// Nothing configured yet: no external links and unreviewed legal text.
describe('homepage', () => {
  it('always shows the four destinations, without numbering', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Harmony' })).toBeInTheDocument();
    expect(screen.getByText("I don't chase. I radiate.")).toBeInTheDocument();
    const explore = screen.getByRole('navigation', { name: 'Explore' });
    const rows = within(explore).getAllByRole('link');
    expect(rows.map((link) => link.getAttribute('href'))).toEqual([
      '/exclusive',
      '/wishlist',
      '/gifts',
      '/style',
    ]);
    expect(rows[0]).toHaveTextContent(/My Private World/);
    expect(explore).not.toHaveTextContent(/0\d/);
  });

  it('shows no social icons or legal link until they are configured', () => {
    renderApp('/');
    expect(screen.queryByRole('link', { name: 'Instagram' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Email' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Privacy/ })).not.toBeInTheDocument();
  });

  it('records a page view', () => {
    renderApp('/');
    expect(track).toHaveBeenCalledWith('page_view', {});
  });
});

describe('pages without provider links', () => {
  const external = () =>
    within(screen.getByRole('main'))
      .queryAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('http'));

  it('shows My Private World with a disabled OnlyFans button and the 18+ notice', () => {
    renderApp('/exclusive');
    expect(screen.getByRole('heading', { level: 1, name: 'Beyond the Feed' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Continue to OnlyFans/ })).toBeDisabled();
    expect(screen.getByText(/Adults only \(18\+\)/)).toBeInTheDocument();
    expect(external()).toHaveLength(0);
  });

  it('shows every wishlist item with a disabled button', () => {
    renderApp('/wishlist');
    const list = within(screen.getByRole('list', { name: 'Wishlist' }));
    expect(list.getAllByRole('heading', { level: 2 }).length).toBeGreaterThan(0);
    for (const button of list.getAllByRole('button')) expect(button).toBeDisabled();
    expect(screen.getByRole('button', { name: /See my full wishlist on Throne/ })).toBeDisabled();
    expect(external()).toHaveLength(0);
  });

  it('shows the gifts page with a disabled provider button and the disclosure', () => {
    renderApp('/gifts');
    expect(screen.getByRole('heading', { level: 1, name: 'Make my day ♡' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Send a gift/ })).toBeDisabled();
    expect(screen.getByText(/entirely voluntary/)).toBeInTheDocument();
    expect(external()).toHaveLength(0);
  });

  it('shows Shop My Style with the featured look first, a disclosure and disabled buttons', () => {
    renderApp('/style');
    expect(screen.getByRole('heading', { level: 1, name: 'Shop My Style' })).toBeInTheDocument();
    expect(screen.getByText(/affiliate links: if you buy through them/)).toBeInTheDocument();
    const looks = screen.getAllByRole('heading', { level: 2 });
    expect(looks[0]).toHaveTextContent('Golden Hour');
    expect(screen.getByText('Featured look')).toBeInTheDocument();
    const pieces = within(screen.getByRole('list', { name: 'Pieces in Golden Hour' }));
    expect(pieces.getAllByRole('listitem')).toHaveLength(3);
    for (const button of within(screen.getByRole('main')).getAllByRole('button')) {
      expect(button).toBeDisabled();
    }
    expect(external()).toHaveLength(0);
  });

  it.each(['/legal', '/about', '/contact', '/privacy'])(
    'treats unreviewed, switched-off or removed page %s as not found',
    (path) => {
      renderApp(path);
      expect(
        screen.getByRole('heading', { level: 1, name: 'This page is offline.' }),
      ).toBeInTheDocument();
    },
  );
});
