import { useState } from 'react';
import type { ImageAsset } from '../../config/types';

interface ResponsiveImageProps {
  image: ImageAsset;
  /** The rendered width at each breakpoint, so the browser picks the right file. */
  sizes: string;
  /** Above-the-fold images load eagerly with high priority; everything else is lazy. */
  priority?: boolean;
  className?: string;
}

export function ResponsiveImage({
  image,
  sizes,
  priority = false,
  className = '',
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  // A missing file shows a quiet tonal block rather than a broken-image icon.
  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`bg-gradient-to-b from-champagne to-taupe/60 ${className}`}
      />
    );
  }

  return (
    <picture>
      {image.sources?.map((source) => (
        <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={sizes} />
      ))}
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet ? sizes : undefined}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        style={image.focus ? { objectPosition: image.focus } : undefined}
        className={`bg-champagne ${className}`}
      />
    </picture>
  );
}
