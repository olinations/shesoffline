import type { ReactNode } from 'react';

/**
 * Stands in for an external button whose URL isn't configured yet: same place, same
 * label, visibly disabled, and going nowhere.
 */
export function DisabledAction({
  children,
  note = 'Link coming soon',
  className = '',
}: {
  children: ReactNode;
  note?: string;
  className?: string;
}) {
  return (
    <span className={`flex flex-col items-center gap-2 ${className}`}>
      <button
        type="button"
        disabled
        className="button-primary w-full cursor-not-allowed opacity-45 sm:w-auto"
      >
        {children}
      </button>
      <span className="text-sm text-taupe-deep">{note}</span>
    </span>
  );
}
