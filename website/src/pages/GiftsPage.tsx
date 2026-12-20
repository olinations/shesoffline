import { ArrowUpRight, Lock } from 'lucide-react';
import { useId, useState } from 'react';
import { track } from '../analytics';
import { Container } from '../components/ui/Container';
import { ExternalLink } from '../components/ui/ExternalLink';
import { PageHeader } from '../components/ui/PageHeader';
import { content } from '../config/content';
import { giftAmounts, giftCurrency } from '../config/gifts';
import { links } from '../config/links';
import { formatPrice } from '../lib/format';
import { safeExternalUrl } from '../lib/links';

const CUSTOM = 'custom';
const MAX_CUSTOM_AMOUNT = 10_000;

/** A positive amount with at most two decimal places, or null. */
function parseAmount(input: string): number | null {
  if (!/^\d{1,5}(\.\d{1,2})?$/.test(input.trim())) return null;
  const value = Number(input);
  return value >= 1 && value <= MAX_CUSTOM_AMOUNT ? value : null;
}

export function GiftsPage() {
  const providerUrl = safeExternalUrl(links.gifting.url);
  const providerName = links.gifting.providerName ?? 'the gifting provider';
  const allowCustom = links.gifting.supportsCustomAmount && providerUrl !== null;
  const hasAnyLink =
    providerUrl !== null || giftAmounts.some((option) => safeExternalUrl(option.url));

  const [selected, setSelected] = useState(giftAmounts[1]?.id ?? giftAmounts[0]?.id ?? '');
  const [customInput, setCustomInput] = useState('');
  const customInputId = useId();
  const customErrorId = useId();

  const preset = giftAmounts.find((option) => option.id === selected);
  const isCustom = selected === CUSTOM;
  const customAmount = parseAmount(customInput);
  const amount = isCustom ? customAmount : (preset?.amount ?? null);

  // Prefer an officially supported amount-specific link; otherwise the general page,
  // where the visitor chooses the amount themselves. Links are never constructed.
  const amountUrl = isCustom ? null : safeExternalUrl(preset?.url);
  const href = amountUrl ?? providerUrl;

  function choose(id: string) {
    setSelected(id);
    const option = giftAmounts.find((item) => item.id === id);
    track('gift_amount_selected', { amount: option?.amount ?? 'custom', currency: giftCurrency });
  }

  const options = [
    ...giftAmounts.map((option) => ({
      id: option.id,
      title: formatPrice(option.amount, giftCurrency),
      label: option.label,
    })),
    ...(allowCustom
      ? [{ id: CUSTOM, title: 'Your choice', label: content.gifts.customOption }]
      : []),
  ];

  return (
    <Container className="py-16 sm:py-24">
      <PageHeader
        eyebrow={content.gifts.eyebrow}
        title={content.gifts.title}
        subtitle={content.gifts.subtitle}
      />

      <div className="mx-auto mt-14 max-w-2xl animate-rise [animation-delay:240ms]">
        {/* Until a provider is configured the amounts are shown but can't be selected,
            so there are no controls that lead nowhere. */}
        <fieldset disabled={!hasAnyLink} className="disabled:opacity-60">
          <legend className="eyebrow mb-5 w-full text-center text-taupe-deep">
            {content.gifts.amountLegend}
          </legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {options.map((option) => (
              <label
                key={option.id}
                className="relative flex min-h-28 cursor-pointer [&:last-child:nth-child(odd)]:col-span-2 sm:[&:last-child:nth-child(odd)]:col-span-1 flex-col justify-between gap-3 border border-ink/15 p-4 transition-colors duration-300 hover:border-ink/50 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-ivory has-[:disabled]:cursor-default has-[:disabled]:hover:border-ink/15 has-[:focus-visible]:outline-[1.5px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink has-[:focus-visible]:outline-solid sm:p-5"
              >
                <input
                  type="radio"
                  name="gift-amount"
                  value={option.id}
                  checked={selected === option.id}
                  onChange={() => choose(option.id)}
                  className="sr-only"
                />
                <span className="font-display text-3xl leading-none">{option.title}</span>
                <span className="text-sm leading-snug opacity-85">{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {isCustom && (
          <div className="mt-6">
            <label htmlFor={customInputId} className="eyebrow mb-2 block text-taupe-deep">
              {content.gifts.customLabel} ({giftCurrency})
            </label>
            <input
              id={customInputId}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={customInput}
              onChange={(event) => setCustomInput(event.target.value)}
              aria-invalid={customInput !== '' && customAmount === null}
              aria-describedby={customErrorId}
              placeholder="40"
              className="min-h-13 w-full border border-ink/25 bg-transparent px-4 font-display text-2xl outline-none focus-visible:border-ink"
            />
            <p id={customErrorId} className="mt-2 text-sm text-taupe-deep">
              {customInput !== '' && customAmount === null
                ? `Please enter an amount between ${formatPrice(1, giftCurrency)} and ${formatPrice(MAX_CUSTOM_AMOUNT, giftCurrency)}.`
                : `You’ll confirm the amount on ${providerName}.`}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          {href && amount !== null ? (
            <>
              <ExternalLink
                href={href}
                onClick={() =>
                  track('gift_provider_click', {
                    amount: isCustom ? 'custom' : amount,
                    currency: giftCurrency,
                    link_type: amountUrl ? 'amount_link' : 'provider_link',
                  })
                }
                className="button-primary w-full sm:w-auto"
              >
                Continue to {links.gifting.providerName ?? 'gifting'} ·{' '}
                {formatPrice(amount, giftCurrency)}
                <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
              </ExternalLink>
              {!amountUrl && (
                <p className="text-sm text-taupe-deep">
                  You’ll choose {formatPrice(amount, giftCurrency)} on {providerName}’s page.
                </p>
              )}
            </>
          ) : (
            !href && (
              <p className="font-display text-xl text-espresso italic">
                {content.gifts.unavailable}
              </p>
            )
          )}
        </div>

        <aside
          aria-label="Payment information"
          className="reveal mt-14 flex gap-4 border-t border-ink/10 pt-8 text-sm text-taupe-deep"
        >
          <Lock aria-hidden="true" strokeWidth={1.25} className="mt-0.5 size-4 shrink-0" />
          <div className="flex flex-col gap-3">
            {content.gifts.disclosure.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </aside>
      </div>
    </Container>
  );
}
