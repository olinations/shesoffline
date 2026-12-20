import { ArrowUpRight } from 'lucide-react';
import { track } from '../analytics';
import { ExternalLink } from '../components/ui/ExternalLink';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { content } from '../config/content';
import { images } from '../config/images';
import { links } from '../config/links';
import { safeExternalUrl } from '../lib/links';

/**
 * Every visitor sees the same page and the same link, whatever their browser, referrer
 * or platform. No cloaking, crawler-specific content or redirects.
 */
export function ExclusivePage() {
  const url = safeExternalUrl(links.onlyFans.url);
  const { exclusive } = content;

  return (
    <section className="mx-auto grid w-full max-w-6xl gap-10 pb-20 sm:px-10 sm:pt-12 md:grid-cols-2 md:items-center md:gap-16 md:py-20">
      <ResponsiveImage
        image={images.exclusive}
        sizes="(min-width: 1152px) 552px, (min-width: 768px) 46vw, 100vw"
        priority
        className="aspect-[4/5] w-full animate-fade object-cover"
      />

      <div className="flex flex-col gap-6 px-6 sm:px-0">
        <p className="eyebrow animate-rise text-taupe-deep">{exclusive.eyebrow}</p>
        <h1 className="animate-rise text-5xl [animation-delay:80ms] sm:text-6xl lg:text-7xl">
          {exclusive.title}
        </h1>
        <p className="animate-rise font-display text-2xl text-espresso italic [animation-delay:160ms]">
          {exclusive.body}
        </p>

        <div className="mt-2 flex animate-rise flex-col gap-5 [animation-delay:240ms]">
          <p className="flex gap-4 border-y border-ink/15 py-5 text-sm text-espresso">
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-ink/30 text-xs font-medium"
            >
              18+
            </span>
            <span>
              <strong className="font-medium">Adults only (18+).</strong> {exclusive.ageNotice}
            </span>
          </p>

          {url ? (
            <ExternalLink
              href={url}
              onClick={() => track('exclusive_link_click', { link_type: 'onlyfans' })}
              className="button-primary self-start"
            >
              Continue to {exclusive.platformName}
              <span className="sr-only"> (external site, adults 18+ only)</span>
              <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
            </ExternalLink>
          ) : (
            <p className="font-display text-xl italic">{exclusive.unavailable}</p>
          )}
        </div>
      </div>
    </section>
  );
}
