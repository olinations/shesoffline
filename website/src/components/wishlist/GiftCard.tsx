import { ArrowUpRight } from 'lucide-react';
import { track } from '../../analytics';
import { content } from '../../config/content';
import { giftCategories } from '../../config/gifts';
import type { Gift } from '../../config/types';
import { formatPrice } from '../../lib/format';
import { safeExternalUrl } from '../../lib/links';
import { ExternalLink } from '../ui/ExternalLink';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export function GiftCard({ gift, large = false }: { gift: Gift; large?: boolean }) {
  const url = gift.available ? safeExternalUrl(gift.url) : null;
  const price = formatPrice(gift.price, gift.currency);
  const status = !gift.available ? 'Not available right now' : url ? null : 'Link coming soon';

  const body = (
    <>
      <div className="relative overflow-hidden">
        <ResponsiveImage
          image={gift.image}
          sizes={large ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 50vw'}
          className={`aspect-[4/5] w-full object-cover transition-transform duration-700 ease-editorial ${
            url ? 'group-hover:scale-[1.03]' : ''
          } ${gift.available ? '' : 'opacity-60 grayscale-[40%]'}`}
        />
      </div>
      <div className={`mt-4 flex flex-col gap-1 ${large ? 'sm:mt-6' : ''}`}>
        <p className="eyebrow text-[0.625rem] text-taupe-deep">
          {large ? content.wishlist.featuredLabel : giftCategories[gift.category]}
        </p>
        <h3 className={`leading-tight ${large ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>
          {gift.name}
        </h3>
        {gift.description && <p className="text-sm text-espresso/85 italic">{gift.description}</p>}
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span>{price}</span>
          {status ? (
            <span className="text-taupe-deep">· {status}</span>
          ) : (
            <span className="eyebrow inline-flex items-center gap-1 text-[0.625rem] text-taupe-deep group-hover:text-ink">
              {gift.contributions ? 'Contribute' : 'Gift this'}
              <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-3" />
            </span>
          )}
        </p>
      </div>
    </>
  );

  if (!url) return <div>{body}</div>;

  return (
    <ExternalLink
      href={url}
      onClick={() =>
        track('wishlist_item_click', {
          gift_id: gift.id,
          amount: gift.price,
          currency: gift.currency,
        })
      }
      className="group block"
    >
      {body}
    </ExternalLink>
  );
}
