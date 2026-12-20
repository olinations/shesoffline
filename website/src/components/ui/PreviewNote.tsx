import type { ReactNode } from 'react';
import { previewUnfinished } from '../../config/preview';

/** Explains an unfinished feature in preview mode. Renders nothing in production. */
export function PreviewNote({ children }: { children: ReactNode }) {
  if (!previewUnfinished) return null;
  return (
    <p role="note" className="w-full border border-dashed border-gold px-4 py-3 text-sm text-ink">
      <strong className="font-medium">Preview only:</strong> {children}
    </p>
  );
}
