import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <header className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
      <p className="eyebrow text-taupe-deep">{eyebrow}</p>
      <h1 className="text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
      {subtitle && (
        <p className="font-display text-xl text-espresso italic sm:text-2xl">{subtitle}</p>
      )}
    </header>
  );
}
