import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { track } from './analytics';
import { renderApp } from './test/render';

vi.mock('./analytics', () => ({ track: vi.fn() }));

// The same app once everything is set up: links configured, one wishlist item with a
// real photo and link, one provider-supported amount, and reviewed legal text.
vi.mock('./config/links', () => ({
  links: {
    instagram: { url: 'https://www.instagram.com/example/', handle: '@example' },
    onlyFans: { url: 'https://onlyfans.com/example' },
    wishlist: { providerName: 'Throne', url: 'https://throne.com/example' },
    gifting: { providerName: 'ExamplePay', url: 'https://pay.example.com/harmony' },
    email: 'hello@shesoffline.xyz',
  },
}));

vi.mock('./config/gifts', async (importOriginal) => {
  const original = await importOriginal<typeof import('./config/gifts')>();
  const { images } = await import('./config/images');
  return {
    ...original,
    gifts: original.gifts.map((gift) =>
      gift.id === 'dream-bag'
        ? {
            ...gift,
            name: 'Test Bag',
            price: 1250,
            url: 'https://throne.com/example/item/bag',
            image: images.hero,
          }
        : { ...gift, url: null },
    ),
    giftAmounts: original.giftAmounts.map((option) =>
      option.amount === 25 ? { ...option, url: 'https://pay.example.com/harmony/25' } : option,
    ),
  };
});

vi.mock('./config/style', async (importOriginal) => {
  const original = await importOriginal<typeof import('./config/style')>();
  return {
    styleLooks: original.styleLooks.map((look, index) =>
      index === 0
        ? {
            ...look,
            shopAllUrl: 'https://shop.example.com/golden-hour',
            products: look.products.map((product, i) =>
              i === 0
                ? { ...product, brand: 'Example', price: 89, url: 'https://shop.example.com/dress' }
                : product,
            ),
          }
        : look,
    ),
  };
});

vi.mock('./config/legal', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./config/legal')>()),
  legalStatus: { reviewed: true, lastUpdated: '1 January 2027' },
}));

// jsdom can't navigate to other sites; stop external link clicks after handlers run.
const blockExternalNavigation = (event: MouseEvent) => {
  if ((event.target as Element).closest('a[href^="https:"], a[href^="mailto:"]'))
    event.preventDefault();
};
beforeAll(() => document.addEventListener('click', blockExternalNavigation));
afterAll(() => document.removeEventListener('click', blockExternalNavigation));
beforeEach(() => vi.mocked(track).mockClear());

describe('homepage', () => {
  it('navigates from a row, keeps campaign attribution and records the click', async () => {
    renderApp('/?utm_source=instagram&utm_medium=bio');
    const row = screen.getByRole('link', { name: /Spoil Me/ });
    expect(row).toHaveAttribute('href', '/wishlist?utm_source=instagram&utm_medium=bio');
    await userEvent.click(row);
    expect(screen.getByRole('heading', { level: 1, name: 'Spoil me ♡' })).toBeInTheDocument();
    expect(track).toHaveBeenCalledWith('homepage_cta_click', { link_type: 'wishlist' });
  });

  it('shows Instagram and email icons once, in the hero', async () => {
    renderApp('/');
    const instagram = screen.getByRole('link', { name: 'Instagram' });
    expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/example/');
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:hello@shesoffline.xyz',
    );
    await userEvent.click(instagram);
    expect(track).toHaveBeenCalledWith('instagram_link_click', { link_type: 'home' });
  });
});

describe('My Private World', () => {
  it('links straight to OnlyFans with a clear label and the 18+ notice', async () => {
    renderApp('/exclusive');
    const link = screen.getByRole('link', { name: /Continue to OnlyFans.*18\+/ });
    expect(link).toHaveAttribute('href', 'https://onlyfans.com/example');
    expect(link).not.toHaveAttribute('target');
    expect(screen.getByText(/Adults only \(18\+\)/)).toBeInTheDocument();
    await userEvent.click(link);
    expect(track).toHaveBeenCalledWith('exclusive_link_click', { link_type: 'onlyfans' });
  });
});

describe('wishlist', () => {
  it('links configured products, with a Gift this button', async () => {
    renderApp('/wishlist');
    const list = within(screen.getByRole('list', { name: 'Wishlist' }));
    expect(list.getAllByRole('link')).toHaveLength(1);
    const card = list.getByRole('link', { name: /Test Bag.*\$1,250.*Gift this/ });
    expect(card).toHaveAttribute('href', 'https://throne.com/example/item/bag');
    await userEvent.click(card);
    expect(track).toHaveBeenCalledWith('wishlist_item_click', {
      gift_id: 'dream-bag',
      amount: 1250,
      currency: 'USD',
    });
  });

  it('links to the full wishlist', () => {
    renderApp('/wishlist');
    expect(screen.getByRole('link', { name: /See my full wishlist on Throne/ })).toHaveAttribute(
      'href',
      'https://throne.com/example',
    );
  });
});

describe('monetary gifts', () => {
  it('offers only provider-supported amounts, plus the provider page', async () => {
    renderApp('/gifts');
    const amounts = within(screen.getByRole('list', { name: 'Suggested amounts' }));
    const amount = amounts.getByRole('link', { name: /\$25.*A little extra love/ });
    expect(amounts.getAllByRole('link')).toHaveLength(1);
    expect(amount).toHaveAttribute('href', 'https://pay.example.com/harmony/25');

    const provider = screen.getByRole('link', { name: /Choose your own amount on ExamplePay/ });
    expect(provider).toHaveAttribute('href', 'https://pay.example.com/harmony');
    await userEvent.click(provider);
    expect(track).toHaveBeenCalledWith('gift_provider_click', {
      amount: 'any',
      currency: 'USD',
      link_type: 'provider_link',
    });
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('says gifts are voluntary and payment happens on the provider', () => {
    renderApp('/gifts');
    expect(screen.getByText(/entirely voluntary: nothing.*is promised in return/)).toBeVisible();
    expect(screen.getByText(/Payment happens on ExamplePay/)).toBeVisible();
  });
});

describe('Shop My Style', () => {
  it('links configured pieces and the full look, next to the affiliate disclosure', async () => {
    renderApp('/style');
    const pieces = within(screen.getByRole('list', { name: 'Pieces in Golden Hour' }));
    const dress = pieces.getByRole('link', {
      name: /Example.*Floral off-the-shoulder dress.*\$89.*Shop/,
    });
    expect(dress).toHaveAttribute('href', 'https://shop.example.com/dress');
    expect(pieces.getAllByRole('link')).toHaveLength(1);
    expect(screen.getByRole('link', { name: /Shop the full look/ })).toHaveAttribute(
      'href',
      'https://shop.example.com/golden-hour',
    );
    expect(screen.getAllByText('Affiliate links').length).toBeGreaterThan(0);
    await userEvent.click(dress);
    expect(track).toHaveBeenCalledWith('style_product_click', {
      look_id: 'golden-hour',
      product_id: 'floral-dress',
    });
  });
});

describe('privacy & terms', () => {
  it('is linked from the footer and has no placeholders', () => {
    renderApp('/legal');
    expect(screen.getByRole('link', { name: 'Privacy & terms' })).toHaveAttribute('href', '/legal');
    const main = screen.getByRole('main');
    expect(main).toHaveTextContent('Last updated 1 January 2027');
    expect(main).toHaveTextContent(/Links to Instagram, OnlyFans, Throne, ExamplePay/);
    expect(main).toHaveTextContent(/does not use analytics/);
    expect(main).toHaveTextContent(/hello@shesoffline\.xyz/);
    expect(main.textContent).not.toMatch(/\[|Owner to complete|Preview only/);
  });
});
