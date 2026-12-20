import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { track } from './analytics';
import { renderApp } from './test/render';

vi.mock('./analytics', () => ({ track: vi.fn() }));

// The same app with every external destination configured.
vi.mock('./config/links', () => ({
  links: {
    instagram: { url: 'https://www.instagram.com/example/', handle: '@example' },
    onlyFans: { url: 'https://onlyfans.com/example' },
    wishlist: { providerName: 'Throne', url: 'https://throne.com/example' },
    gifting: {
      providerName: 'ExamplePay',
      url: 'https://pay.example.com/harmony',
      supportsCustomAmount: true,
    },
    contactEmail: 'hello@shesoffline.xyz',
  },
}));

vi.mock('./config/gifts', async (importOriginal) => {
  const original = await importOriginal<typeof import('./config/gifts')>();
  return {
    ...original,
    gifts: original.gifts.map((gift, index) =>
      index === 0 ? { ...gift, url: 'https://throne.com/example/item/bag' } : gift,
    ),
    giftAmounts: original.giftAmounts.map((amount) =>
      amount.amount === 10 ? { ...amount, url: 'https://pay.example.com/harmony/10' } : amount,
    ),
  };
});

// jsdom can't navigate to other sites; stop external link clicks after handlers run.
const blockExternalNavigation = (event: MouseEvent) => {
  if ((event.target as Element).closest('a[href^="https:"], a[href^="mailto:"]'))
    event.preventDefault();
};
beforeAll(() => document.addEventListener('click', blockExternalNavigation));
afterAll(() => document.removeEventListener('click', blockExternalNavigation));

describe('configured external links', () => {
  it('links to OnlyFans with a clear, accurate label', async () => {
    renderApp('/exclusive');
    const link = screen.getByRole('link', { name: /Continue to OnlyFans.*18\+/ });
    expect(link).toHaveAttribute('href', 'https://onlyfans.com/example');
    expect(link).not.toHaveAttribute('target');
    await userEvent.click(link);
    expect(track).toHaveBeenCalledWith('exclusive_link_click', { link_type: 'onlyfans' });
  });

  it('links wishlist items and the full wishlist to the provider', () => {
    renderApp('/wishlist');
    const gifts = within(screen.getByRole('list', { name: 'Gifts' }));
    expect(gifts.getAllByRole('link')).toHaveLength(1);
    expect(gifts.getByRole('link', { name: /My Dream Bag/ })).toHaveAttribute(
      'href',
      'https://throne.com/example/item/bag',
    );
    expect(screen.getByRole('link', { name: /View my full wishlist on Throne/ })).toHaveAttribute(
      'href',
      'https://throne.com/example',
    );
  });

  it('selects an amount and records it', async () => {
    renderApp('/gifts');
    expect(screen.getByRole('radio', { name: /A little extra love/ })).toBeChecked();
    await userEvent.click(screen.getByRole('radio', { name: /Make me blush/ }));
    expect(screen.getByRole('radio', { name: /Make me blush/ })).toBeChecked();
    expect(track).toHaveBeenCalledWith('gift_amount_selected', { amount: 100, currency: 'USD' });
  });

  it('uses an amount-specific link only where one is configured', async () => {
    renderApp('/gifts');
    // $25 has no amount link, so the general page is used.
    expect(screen.getByRole('link', { name: /Continue to ExamplePay · \$25/ })).toHaveAttribute(
      'href',
      'https://pay.example.com/harmony',
    );

    await userEvent.click(screen.getByRole('radio', { name: /Buy me a coffee/ }));
    const link = screen.getByRole('link', { name: /Continue to ExamplePay · \$10/ });
    expect(link).toHaveAttribute('href', 'https://pay.example.com/harmony/10');
    await userEvent.click(link);
    expect(track).toHaveBeenCalledWith('gift_provider_click', {
      amount: 10,
      currency: 'USD',
      link_type: 'amount_link',
    });
  });

  it('validates custom amounts before offering a link', async () => {
    renderApp('/gifts');
    await userEvent.click(screen.getByRole('radio', { name: /Something else/ }));
    const input = screen.getByLabelText(/Your amount/);

    await userEvent.type(input, 'abc');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByRole('link', { name: /Continue to/ })).not.toBeInTheDocument();

    await userEvent.clear(input);
    await userEvent.type(input, '40');
    expect(screen.getByRole('link', { name: /Continue to ExamplePay · \$40/ })).toHaveAttribute(
      'href',
      'https://pay.example.com/harmony',
    );
  });

  it('shows contact and Instagram links', () => {
    renderApp('/contact');
    expect(screen.getByRole('link', { name: /Email me/ })).toHaveAttribute(
      'href',
      'mailto:hello@shesoffline.xyz',
    );
    expect(screen.getByRole('link', { name: /Message me on Instagram/ })).toHaveAttribute(
      'href',
      'https://www.instagram.com/example/',
    );
  });

  it('lists configured providers in the privacy policy', () => {
    renderApp('/privacy');
    expect(
      screen.getByText(/links to Instagram, OnlyFans, Throne, ExamplePay/),
    ).toBeInTheDocument();
  });
});
