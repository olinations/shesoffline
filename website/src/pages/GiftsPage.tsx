import { ArrowUpRight } from 'lucide-react';
import { track } from '../analytics';
import { Container } from '../components/ui/Container';
import { ExternalLink } from '../components/ui/ExternalLink';
import { PageHeader } from '../components/ui/PageHeader';
import { DisabledAction } from '../components/ui/DisabledAction';
import { content } from '../config/content';
import { linkedGiftAmounts } from '../config/features';
import { giftCurrency } from '../config/gifts';
import { links } from '../config/links';
import { formatPrice } from '../lib/format';
import { safeExternalUrl } from '../lib/links';

/**
 * Links to the gifting provider only: no checkout, no payment fields, no amount
 * handling here. Suggested amounts appear only where the provider supports a link
 * for that exact amount; links are never constructed.
 */
export function GiftsPage() {
  const providerUrl = safeExternalUrl(links.gifting.url);
  const providerName = links.gifting.providerName;
  const onProvider = providerName ? ` on ${providerName}` : '';
  const hasAmounts = linkedGiftAmounts.length > 0;

  return (
    <Container className="py-12 sm:py-20">
      <PageHeader
        eyebrow={content.gifts.eyebrow}
        title={content.gifts.title}
        subtitle={content.gifts.subtitle}
      />

      <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-6 sm:mt-14">
        {hasAmounts && (
          <ul
            aria-label="Suggested amounts"
            className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {linkedGiftAmounts.map((option) => (
              <li
                key={option.id}
                className="[&:last-child:nth-child(odd)]:col-span-2 sm:[&:last-child:nth-child(odd)]:col-span-1"
              >
                <ExternalLink
                  href={option.href}
                  onClick={() =>
                    track('gift_provider_click', {
                      amount: option.amount,
                      currency: giftCurrency,
                      link_type: 'amount_link',
                    })
                  }
                  className="flex min-h-24 flex-col justify-between gap-2 border border-ink/20 p-4 transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-ivory"
                >
                  <span className="font-display text-3xl leading-none">
                    {formatPrice(option.amount, giftCurrency)}
                  </span>
                  <span className="text-sm leading-snug">
                    {option.label}
                    <span className="sr-only">{onProvider}</span>
                  </span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}

        {providerUrl ? (
          <ExternalLink
            href={providerUrl}
            onClick={() =>
              track('gift_provider_click', {
                amount: 'any',
                currency: giftCurrency,
                link_type: 'provider_link',
              })
            }
            className={`${hasAmounts ? 'button-secondary' : 'button-primary'} w-full sm:w-auto`}
          >
            {hasAmounts ? content.gifts.customCta : content.gifts.sendCta}
            {onProvider}
            <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
          </ExternalLink>
        ) : (
          <DisabledAction className="w-full sm:w-auto">
            {hasAmounts ? content.gifts.customCta : content.gifts.sendCta}
            {onProvider}
          </DisabledAction>
        )}

        <p className="text-center text-sm text-taupe-deep">
          {content.gifts.disclosure(providerName ?? 'the provider’s own site')}
        </p>
      </div>
    </Container>
  );
}
