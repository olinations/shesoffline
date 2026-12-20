import { site } from '../../config/site';

export function Wordmark({
  className = '',
  stacked = false,
}: {
  className?: string;
  /** One word per line, for tight spaces beside the name. */
  stacked?: boolean;
}) {
  // Typographic apostrophe for display; the plain one stays in config and metadata.
  const name = site.brandName.replace("'", '’');
  if (!stacked) return <span className={`eyebrow ${className}`}>{name}</span>;
  return (
    <span className={`eyebrow flex flex-col leading-relaxed ${className}`}>
      {name.split(' ').map((word) => (
        <span key={word}>{word}</span>
      ))}
    </span>
  );
}
