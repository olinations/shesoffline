import { ArrowUpRight } from 'lucide-react';
import { track } from '../analytics';
import { Container } from '../components/ui/Container';
import { ExternalLink } from '../components/ui/ExternalLink';
import { PageHeader } from '../components/ui/PageHeader';
import { DisabledAction } from '../components/ui/DisabledAction';
import { GiftCard } from '../components/wishlist/GiftCard';
import { content } from '../config/content';
import { wishlistGifts } from '../config/features';
import { links } from '../config/links';
import { safeExternalUrl } from '../lib/links';

export function WishlistPage() {
  const fullList = safeExternalUrl(links.wishlist.url);
  const provider = links.wishlist.providerName;

  return (
    <Container className="py-12 sm:py-20">
      <PageHeader
        eyebrow={content.wishlist.eyebrow}
        title={content.wishlist.title}
        subtitle={content.wishlist.subtitle}
      />

      {wishlistGifts.length > 0 && (
        <ul
          aria-label="Wishlist"
          className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-14 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4"
        >
          {wishlistGifts.map((gift) => (
            <li key={gift.id}>
              <GiftCard gift={gift} />
            </li>
          ))}
        </ul>
      )}

      <div className="mx-auto mt-14 flex max-w-lg flex-col items-center gap-5 text-center">
        {fullList ? (
          <ExternalLink
            href={fullList}
            onClick={() => track('wishlist_provider_click', { link_type: 'full_wishlist' })}
            className="button-primary w-full sm:w-auto"
          >
            {content.wishlist.fullListCta} on {provider}
            <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
          </ExternalLink>
        ) : (
          <DisabledAction>
            {content.wishlist.fullListCta} on {provider}
          </DisabledAction>
        )}
        <p className="text-sm text-taupe-deep">{content.wishlist.privacyNote(provider)}</p>
        <p className="font-display text-xl italic">{content.wishlist.footer}</p>
      </div>
    </Container>
  );
}
