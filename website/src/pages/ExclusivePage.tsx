import { ArrowUpRight } from 'lucide-react';
import { track } from '../analytics';
import { ExternalLink } from '../components/ui/ExternalLink';
import { DisabledAction } from '../components/ui/DisabledAction';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { content } from '../config/content';
import { images } from '../config/images';
import { links } from '../config/links';
import { safeExternalUrl } from '../lib/links';

/**
 * Every visitor sees the same page and the same direct link, whatever their browser,
 * referrer or platform. No cloaking, crawler-specific content or intermediate redirects.
 */
export function ExclusivePage() {
  const url = safeExternalUrl(links.onlyFans.url);
  const { exclusive } = content;

  return (
    <section className="mx-auto grid w-full max-w-5xl gap-7 pb-16 sm:px-10 sm:pt-10 md:grid-cols-2 md:items-center md:gap-14 md:py-16">
      <ResponsiveImage
        image={images.exclusive}
        sizes="(min-width: 1024px) 456px, (min-width: 768px) 44vw, 100vw"
        priority
        className="aspect-[4/5] max-h-[45svh] w-full object-cover md:max-h-none"
      />

      <div className="flex flex-col gap-5 px-6 sm:px-0">
        <p className="eyebrow text-taupe-deep">{exclusive.eyebrow}</p>
        <h1 className="text-5xl sm:text-6xl">{exclusive.title}</h1>
        <p className="font-display text-xl text-espresso italic sm:text-2xl">{exclusive.body}</p>

        {url ? (
          <ExternalLink
            href={url}
            onClick={() => track('exclusive_link_click', { link_type: 'onlyfans' })}
            className="button-primary mt-1 w-full sm:w-auto sm:self-start"
          >
            Continue{' '}
            <span className="sr-only">
              to {exclusive.platformName} (external site, adults 18+ only)
            </span>
            <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4" />
          </ExternalLink>
        ) : (
          <DisabledAction className="mt-1 sm:items-start">
            Continue <span className="sr-only">to {exclusive.platformName}</span>
          </DisabledAction>
        )}

        <p className="flex items-start gap-3 text-sm text-espresso">
          <span
            aria-hidden="true"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-ink/30 text-[0.6875rem] font-medium"
          >
            18+
          </span>
          <span>
            <strong className="font-medium">Adults only (18+).</strong> {exclusive.ageNotice}
          </span>
        </p>
      </div>
    </section>
  );
}
