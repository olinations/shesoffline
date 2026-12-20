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
      className="group flex min-h-16 items-center gap-4 border-t border-ink/[0.07] py-2.5"
    >
      <span className="flex-1">
        <span className="block font-display text-[1.75rem] leading-tight">{title}</span>
        <span className="block text-sm text-taupe-deep">{subtitle}</span>
      </span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1}
        className="size-5 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-1"
      />
    </InternalLink>
  );
}

// One grid serves both layouts, so the heading and navigation exist only once.
// Phones: the photo fills the top half with Harmony's name and the wordmark at its
// foot; the destinations sit below it on ivory, all within Instagram's in-app
// viewport. Desktop: photo on the left, everything else vertically centred on the right.
const desktopColumn = 'lg:col-start-2 lg:px-16 xl:px-24';

export function HomePage() {
  return (
    <section className="grid min-h-svh grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_1fr_auto_auto_1fr]">
      <div className="relative col-start-1 row-start-1 h-[50svh] min-h-80 lg:row-span-5 lg:h-svh lg:min-h-[44rem]">
        <ResponsiveImage
          image={images.hero}
          sizes="(min-width: 1024px) 54vw, 100vw"
          priority
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent via-35% to-ink/75 lg:hidden"
        />
      </div>

      <div
        className={`relative col-start-1 row-start-1 flex min-h-11 items-center justify-end self-start px-6 pt-3 text-ivory sm:px-10 lg:pt-12 lg:text-ink ${desktopColumn}`}
      >
        <SocialLinks placement="home" className="-mr-3" />
      </div>

      <div
        className={`relative col-start-1 row-start-1 self-end px-6 pb-4 text-ivory sm:px-10 lg:row-start-3 lg:pb-0 lg:text-ink ${desktopColumn}`}
      >
        <div className="flex items-end justify-between gap-3 lg:max-w-[28rem]">
          <h1 className="text-[4rem] sm:text-8xl">{site.creatorName}</h1>
          <Wordmark stacked className="shrink-0 pb-2 text-right sm:pb-3" />
        </div>
        <p className="mt-1 font-display text-2xl italic sm:text-3xl">{site.taglines.primary}</p>
      </div>

      <div
        className={`row-start-2 px-6 pt-2 pb-7 sm:px-10 lg:row-start-4 lg:max-w-[40rem] lg:pt-12 lg:pb-0 ${desktopColumn}`}
      >
        {primaryKeys.length > 0 ? (
          <nav aria-label="Explore">
            <ul className="flex flex-col">
              {primaryKeys.map((id) => (
                <li key={id} className="first:*:border-t-0">
                  <Destination id={id} />
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <p className="text-sm text-taupe-deep">{content.home.comingSoon}</p>
        )}
      </div>
    </section>
  );
}
