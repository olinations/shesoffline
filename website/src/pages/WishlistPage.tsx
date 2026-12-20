import { ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { track } from '../analytics';
import { Container } from '../components/ui/Container';
import { ExternalLink } from '../components/ui/ExternalLink';
import { PageHeader } from '../components/ui/PageHeader';
import { GiftCard } from '../components/wishlist/GiftCard';
import { content } from '../config/content';
import { giftCategories, gifts } from '../config/gifts';
import { links } from '../config/links';
import type { GiftCategory } from '../config/types';
import { categoriesInUse, filterGifts, isGiftCategory } from '../lib/gifts';
import { safeExternalUrl } from '../lib/links';

export function WishlistPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('category');
  const category = isGiftCategory(requested, giftCategories) ? requested : null;
  const categories = categoriesInUse(gifts, giftCategories);
  const visible = filterGifts(gifts, category);
  const fullList = safeExternalUrl(links.wishlist.url);

  useEffect(() => {
    track('wishlist_view', {});
  }, []);

  function selectCategory(next: GiftCategory | null) {
    // Updates the URL so a filtered view can be shared, keeping utm_* parameters intact.
    setSearchParams(
      (params) => {
        if (next) params.set('category', next);
        else params.delete('category');
        return params;
      },
      { replace: true, preventScrollReset: true },
    );
  }

  const filters: { value: GiftCategory | null; label: string }[] = [
    { value: null, label: content.wishlist.allLabel },
    ...categories.map((value) => ({ value, label: giftCategories[value] })),
  ];

  return (
    <Container className="py-16 sm:py-24">
      <PageHeader
        eyebrow={content.wishlist.eyebrow}
        title={content.wishlist.title}
        subtitle={content.wishlist.subtitle}
      />

      {categories.length > 1 && (
        <div
          role="group"
          aria-label={content.wishlist.filterLabel}
          className="mt-12 flex animate-rise flex-wrap justify-center gap-2 [animation-delay:240ms]"
        >
          {filters.map((filter) => {
            const active = filter.value === category;
            return (
              <button
                key={filter.label}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(filter.value)}
                className={`eyebrow min-h-11 rounded-full border px-5 transition-colors duration-300 ${
                  active
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-ink/20 text-taupe-deep hover:border-ink/60 hover:text-ink'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      )}

      {visible.length > 0 ? (
        <ul
          aria-label="Gifts"
          className="mt-12 grid animate-rise grid-cols-2 gap-x-4 gap-y-12 [animation-delay:320ms] sm:gap-x-6 md:grid-cols-3 md:gap-x-8 md:gap-y-16"
        >
          {visible.map((gift) => {
            const large = Boolean(gift.featured) && category === null;
            return (
              <li key={gift.id} className={large ? 'col-span-2' : ''}>
                <GiftCard gift={gift} large={large} />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-16 text-center text-espresso">Nothing here just yet.</p>
      )}

      <div className="reveal mx-auto mt-20 flex max-w-lg flex-col items-center gap-6 border-t border-ink/10 pt-14 text-center">
        {fullList ? (
          <ExternalLink
            href={fullList}
            onClick={() => track('wishlist_provider_click', { link_type: 'full_wishlist' })}
            className="button-primary"
          >
            {content.wishlist.fullListCta} on {links.wishlist.providerName}
            <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
          </ExternalLink>
        ) : (
          <p className="text-espresso">{content.wishlist.fullListUnavailable}</p>
        )}
        <p className="text-sm text-taupe-deep">{content.wishlist.privacyNote}</p>
        <p className="font-display text-2xl italic">{content.wishlist.footer}</p>
      </div>
    </Container>
  );
}
