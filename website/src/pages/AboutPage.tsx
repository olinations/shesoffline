import { Container } from '../components/ui/Container';
import { InternalLink } from '../components/ui/InternalLink';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';
import { content } from '../config/content';
import { images } from '../config/images';
import { routes } from '../config/routes';
import { site } from '../config/site';

export function AboutPage() {
  const { about } = content;
  return (
    <>
      <Container className="grid gap-12 py-16 sm:py-24 md:grid-cols-[5fr_6fr] md:items-end md:gap-16">
        <ResponsiveImage
          image={images.portrait}
          sizes="(min-width: 1152px) 480px, (min-width: 768px) 42vw, 100vw"
          priority
          className="aspect-[4/5] w-full animate-fade object-cover"
        />
        <div className="flex flex-col gap-6 md:pb-8">
          <p className="eyebrow animate-rise text-taupe-deep">{about.eyebrow}</p>
          <h1 className="animate-rise text-5xl [animation-delay:80ms] sm:text-6xl lg:text-7xl">
            {about.title}
          </h1>
          <p className="animate-rise font-display text-2xl text-espresso italic [animation-delay:160ms] sm:text-3xl">
            {about.intro}
          </p>
        </div>
      </Container>

      <Container className="pb-8">
        <div className="grid gap-x-16 gap-y-12 border-t border-ink/10 pt-16 md:grid-cols-2">
          {about.sections.map((section) => (
            <section key={section.heading} className="reveal flex flex-col gap-3">
              <h2 className="text-3xl">{section.heading}</h2>
              <p className="text-espresso">{section.body}</p>
            </section>
          ))}
        </div>
      </Container>

      <figure className="reveal mx-auto flex max-w-3xl flex-col items-center gap-8 px-6 py-24 text-center">
        <blockquote className="font-display text-4xl italic sm:text-5xl">
          “{site.taglines.primary}”
        </blockquote>
        <figcaption className="eyebrow text-taupe-deep">{site.creatorName}</figcaption>
        {routes.wishlist.enabled && (
          <InternalLink to={routes.wishlist.path} className="button-secondary mt-2">
            {content.home.ctas.wishlist.title}
          </InternalLink>
        )}
      </figure>
    </>
  );
}
