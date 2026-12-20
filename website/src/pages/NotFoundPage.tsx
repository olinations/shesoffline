import { InternalLink } from '../components/ui/InternalLink';
import { content } from '../config/content';

export function NotFoundPage() {
  const { notFound } = content;
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-6 py-32 text-center">
      <p className="eyebrow animate-rise text-taupe-deep">{notFound.eyebrow}</p>
      <h1 className="animate-rise text-5xl [animation-delay:80ms] sm:text-6xl">{notFound.title}</h1>
      <p className="animate-rise text-espresso [animation-delay:160ms]">{notFound.body}</p>
      <InternalLink to="/" className="button-secondary mt-4 animate-rise [animation-delay:240ms]">
        {notFound.cta}
      </InternalLink>
    </div>
  );
}
