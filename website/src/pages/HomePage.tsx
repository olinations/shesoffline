import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { track } from '../analytics';
import type { HomepageCta } from '../analytics/events';
import { ExternalLink } from '../components/ui/ExternalLink';
import { InternalLink } from '../components/ui/InternalLink';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { Wordmark } from '../components/ui/Wordmark';
import { content } from '../config/content';
import { images } from '../config/images';
import { links } from '../config/links';
import { routes } from '../config/routes';
import { site } from '../config/site';
import { safeExternalUrl } from '../lib/links';

const ctaKeys: HomepageCta[] = ['exclusive', 'wishlist', 'gifts'];
const ctaDelays = ['[animation-delay:300ms]', '[animation-delay:360ms]', '[animation-delay:420ms]'];

export function HomePage() {
  const instagram = safeExternalUrl(links.instagram.url);
  const ctas = ctaKeys.filter((key) => routes[key].enabled);

  return (
    <>
      {/* Mobile: full-bleed photograph with content over a dark gradient.
          Desktop: photograph left, content on ivory right. */}
      <section className="relative isolate flex min-h-svh flex-col bg-ink text-ivory lg:grid lg:grid-cols-[1.15fr_1fr] lg:bg-transparent lg:text-ink">
        <div className="absolute inset-0 -z-10 lg:relative lg:inset-auto lg:z-0 lg:h-svh lg:min-h-[44rem]">
          <ResponsiveImage
            image={images.hero}
            sizes="(min-width: 1024px) 54vw, 100vw"
            priority
            className="h-full w-full animate-fade object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent via-30% to-ink/90 lg:hidden"
          />
        </div>

        <div className="flex flex-1 flex-col px-6 pt-6 pb-8 sm:px-10 lg:justify-between lg:px-16 lg:py-14 xl:px-24">
          <div className="flex items-center justify-between">
            <Wordmark className="animate-rise" />
            {instagram && (
              <ExternalLink
                href={instagram}
                onClick={() => track('instagram_link_click', { link_type: 'home' })}
                className="eyebrow -my-3 inline-flex animate-rise items-center gap-1 py-3"
              >
                Instagram{' '}
                <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-3.5" />
              </ExternalLink>
            )}
          </div>

          <div className="mt-auto lg:my-auto lg:max-w-md">
            <h1 className="animate-rise text-7xl [animation-delay:100ms] sm:text-8xl">
              {site.creatorName}
            </h1>
            <p className="mt-3 animate-rise font-display text-2xl italic [animation-delay:180ms] sm:text-3xl">
              {site.taglines.primary}
            </p>

            <nav aria-label="Explore" className="mt-9 lg:mt-14">
              <ul>
                {ctas.map((key, index) => (
                  <li key={key} className={`animate-rise ${ctaDelays[index] ?? ''}`}>
                    <InternalLink
                      to={routes[key].path}
                      onClick={() => track('homepage_cta_click', { link_type: key })}
                      className="group flex min-h-16 items-center gap-5 border-t border-ivory/25 py-4 lg:border-ink/15"
                    >
                      <span aria-hidden="true" className="eyebrow w-5 text-champagne lg:text-taupe">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-[1.75rem] leading-tight">
                          {content.home.ctas[key].title}
                        </span>
                        <span className="block text-sm text-ivory/80 lg:text-taupe-deep">
                          {content.home.ctas[key].subtitle}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={1}
                        className="size-5 shrink-0 transition-transform duration-500 ease-editorial group-hover:translate-x-1.5"
                      />
                    </InternalLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <section className="reveal mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 py-24 text-center sm:py-32">
        <p className="eyebrow text-taupe-deep">{site.taglines.secondary[2]}</p>
        <h2 className="text-4xl sm:text-5xl">{content.home.intro.heading}</h2>
        <p className="text-lg text-espresso">{content.home.intro.body}</p>
        {routes.about.enabled && (
          <InternalLink to={routes.about.path} className="button-secondary mt-4">
            {content.home.intro.aboutLink}
          </InternalLink>
        )}
      </section>
    </>
  );
}
