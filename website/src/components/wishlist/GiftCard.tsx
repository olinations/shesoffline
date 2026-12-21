import { ArrowUpRight } from 'lucide-react';
import { track } from '../../analytics';
import { content } from '../../config/content';
import type { Gift } from '../../config/types';
import { formatPrice } from '../../lib/format';
import { safeExternalUrl } from '../../lib/links';
import { ExternalLink } from '../ui/ExternalLink';
import { ResponsiveImage } from '../ui/ResponsiveImage';

/**
 * A product with its photo, name, price and a "Gift this" button. The whole card is the
 * link; without a configured URL the button is shown disabled and nothing links anywhere.
 */
export function GiftCard({ gift }: { gift: Gift }) {
  const url = safeExternalUrl(gift.url);

  const body = (
    <>
      <ResponsiveImage
        image={gift.image}
        sizes="(min-width: 1024px) 270px, (min-width: 768px) 33vw, 50vw"
        className="aspect-[4/5] w-full object-cover"
      />
      <h2 className="mt-3 text-xl leading-tight sm:text-2xl">{gift.name}</h2>
      {gift.price !== undefined && (
        <p className="mt-1 text-sm text-taupe-deep">{formatPrice(gift.price, gift.currency)}</p>
      )}
      <div className="mt-auto pt-3">
        {url ? (
          <span className="eyebrow flex min-h-11 items-center justify-center gap-1.5 border border-ink/25 text-[0.625rem] transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
            {content.wishlist.giftCta}
            <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-3.5" />
          </span>
        ) : (
          <button
            type="button"
            disabled
            className="eyebrow flex min-h-11 w-full cursor-not-allowed items-center justify-center border border-ink/15 text-[0.625rem] text-taupe-deep"
          >
            Coming soon
          </button>
        )}
      </div>
    </>
  );

  if (!url) return <div className="flex h-full flex-col">{body}</div>;

  return (
    <ExternalLink
      href={url}
      onClick={() =>
        track('wishlist_item_click', {
          gift_id: gift.id,
          currency: gift.currency,
          ...(gift.price !== undefined && { amount: gift.price }),
        })
      }
      className="group flex h-full flex-col"
    >
      {body}
    </ExternalLink>
  );
}
