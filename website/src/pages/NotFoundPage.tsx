import { InternalLink } from '../components/ui/InternalLink';
import { content } from '../config/content';

export function NotFoundPage() {
  const { notFound } = content;
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 px-6 py-32 text-center">
      <p className="eyebrow text-taupe-deep">{notFound.eyebrow}</p>
      <h1 className="text-5xl sm:text-6xl">{notFound.title}</h1>
      <p className="text-espresso">{notFound.body}</p>
      <InternalLink to="/" className="button-secondary mt-4">
        {notFound.cta}
      </InternalLink>
    </div>
  );
}
