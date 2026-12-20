import { ArrowUpRight } from 'lucide-react';
import { track } from '../../analytics';
import { content } from '../../config/content';
import type { StyleLook, StyleProduct } from '../../config/types';
import { formatPrice } from '../../lib/format';
import { safeExternalUrl } from '../../lib/links';
import { DisabledAction } from '../ui/DisabledAction';
import { ExternalLink } from '../ui/ExternalLink';
import { ResponsiveImage } from '../ui/ResponsiveImage';

/** One product as a full-width row. Without a URL it shows a disabled button and links nowhere. */
function ProductRow({ lookId, product }: { lookId: string; product: StyleProduct }) {
  const url = safeExternalUrl(product.url);
  const price =
    product.price !== undefined ? formatPrice(product.price, product.currency ?? 'USD') : null;

  const details = (
    <span className="flex-1">
      <span className="eyebrow block text-[0.625rem] text-taupe-deep">{product.brand}</span>
      <span className="block font-display text-xl leading-snug">{product.name}</span>
      {price && <span className="block text-sm text-taupe-deep">{price}</span>}
    </span>
  );

  if (!url) {
    return (
      <div className="flex min-h-16 items-center gap-4 border-t border-ink/10 py-3">
        {details}
        <button
          type="button"
          disabled
          className="eyebrow min-h-11 shrink-0 cursor-not-allowed border border-ink/15 px-4 text-[0.625rem] text-taupe-deep"
        >
          Coming soon
        </button>
      </div>
    );
  }

  return (
    <ExternalLink
      href={url}
      onClick={() => track('style_product_click', { look_id: lookId, product_id: product.id })}
      className="group flex min-h-16 items-center gap-4 border-t border-ink/10 py-3"
    >
      {details}
      <span className="eyebrow inline-flex min-h-11 shrink-0 items-center gap-1.5 border border-ink/25 px-4 text-[0.625rem] transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
        {content.style.shopCta}
        <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-3.5" />
      </span>
    </ExternalLink>
  );
}

/** A look: Harmony wearing it, a short note, and every piece to shop. */
export function LookSection({ look, reverse }: { look: StyleLook; reverse: boolean }) {
  const shopAll = safeExternalUrl(look.shopAllUrl);
  const headingId = `look-${look.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="grid gap-6 md:grid-cols-2 md:items-center md:gap-14"
    >
      <div className={reverse ? 'md:order-last' : ''}>
        <ResponsiveImage
          image={look.image}
          sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 100vw"
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-4">
        {look.featured && <p className="eyebrow text-taupe-deep">{content.style.featuredLabel}</p>}
        <h2 id={headingId} className="text-4xl sm:text-5xl">
          {look.title}
        </h2>
        <p className="font-display text-xl text-espresso italic">{look.description}</p>

        <div className="mt-2">
          <p className="eyebrow mb-2 flex justify-between text-[0.625rem] text-taupe-deep">
            <span>{content.style.productsLabel}</span>
            <span>{content.style.affiliateNote}</span>
          </p>
          <ul aria-label={`Pieces in ${look.title}`}>
            {look.products.map((product) => (
              <li key={product.id}>
                <ProductRow lookId={look.id} product={product} />
              </li>
            ))}
          </ul>
        </div>

        {shopAll ? (
          <ExternalLink
            href={shopAll}
            onClick={() =>
              track('style_product_click', { look_id: look.id, product_id: 'full_look' })
            }
            className="button-primary mt-2 w-full sm:w-auto sm:self-start"
          >
            {content.style.shopAllCta}
            <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
          </ExternalLink>
        ) : (
          <DisabledAction className="mt-2 sm:items-start">
            {content.style.shopAllCta}
          </DisabledAction>
        )}
      </div>
    </article>
  );
}
