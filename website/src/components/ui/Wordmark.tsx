import { site } from '../../config/site';

export function Wordmark({ className = '' }: { className?: string }) {
  // Typographic apostrophe for display; the plain one stays in config and metadata.
  return <span className={`eyebrow ${className}`}>{site.brandName.replace("'", '’')}</span>;
}
