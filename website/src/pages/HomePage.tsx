import { ArrowRight } from 'lucide-react';
import { track } from '../analytics';
import { InternalLink } from '../components/ui/InternalLink';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { SocialLinks } from '../components/ui/SocialLinks';
import { Wordmark } from '../components/ui/Wordmark';
import { content } from '../config/content';
import { images } from '../config/images';
import { primaryKeys, type PrimaryKey } from '../config/navigation';
import { routes } from '../config/routes';
import { site } from '../config/site';

/** One destination row. The whole row is the link, with a touch target of 64px or more. */
function Destination({ id }: { id: PrimaryKey }) {
  const { title, subtitle } = content.home.ctas[id];
  return (
    <InternalLink
      to={routes[id].path}
      onClick={() => track('homepage_cta_click', { link_type: id })}
      className="group flex min-h-16 items-center gap-4 bg-white/25 px-4 py-3 transition-colors duration-200 hover:bg-white/35 lg:border-t lg:border-ink/15 lg:bg-transparent lg:px-0 lg:hover:bg-transparent"
    >
      <span className="flex-1">
        <span className="block font-display text-[1.75rem] leading-tight">{title}</span>
        <span className="block text-sm text-ivory/85 lg:text-taupe-deep">{subtitle}</span>
      </span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1}
        className="size-5 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-1"
      />
    </InternalLink>
  );
}

export function HomePage() {
  return (
    // Mobile: full-bleed photograph with content over a dark gradient, sized so every
    // destination fits in Instagram's in-app browser. Desktop: photo left, content right.
    <section className="relative isolate flex min-h-svh flex-col bg-ink text-ivory lg:grid lg:grid-cols-[1.15fr_1fr] lg:bg-transparent lg:text-ink">
      <div className="absolute inset-0 -z-10 lg:relative lg:inset-auto lg:z-0 lg:h-svh lg:min-h-[44rem]">
        <ResponsiveImage
          image={images.hero}
          sizes="(min-width: 1024px) 54vw, 100vw"
          priority
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent via-30% to-ink/90 lg:hidden"
        />
      </div>

      <div className="flex flex-1 flex-col px-6 pt-3 pb-7 sm:px-10 lg:justify-between lg:px-16 lg:py-12 xl:px-24">
        <div className="flex min-h-11 items-center justify-between">
          <Wordmark />
          <SocialLinks placement="home" className="-mr-3" />
        </div>

        <div className="mt-auto lg:my-auto lg:max-w-md">
          <h1 className="text-7xl sm:text-8xl">{site.creatorName}</h1>
          <p className="mt-2 font-display text-2xl italic sm:text-3xl">{site.taglines.primary}</p>

          {primaryKeys.length > 0 ? (
            <nav aria-label="Explore" className="mt-7 lg:mt-12">
              <ul className="flex flex-col gap-2 lg:gap-0">
                {primaryKeys.map((id) => (
                  <li key={id}>
                    <Destination id={id} />
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <p className="mt-7 text-sm text-ivory/85 lg:text-taupe-deep">
              {content.home.comingSoon}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
