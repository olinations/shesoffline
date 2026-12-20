import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
}

export function PageHeader({ eyebrow, title, subtitle, align = 'center' }: PageHeaderProps) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start';
  return (
    <header className={`flex max-w-2xl flex-col gap-5 ${alignment}`}>
      <p className="eyebrow animate-rise text-taupe-deep">{eyebrow}</p>
      <h1 className="animate-rise text-5xl [animation-delay:80ms] sm:text-6xl lg:text-7xl">
        {title}
      </h1>
      {subtitle && (
        <p className="animate-rise font-display text-xl text-espresso italic [animation-delay:160ms] sm:text-2xl">
          {subtitle}
        </p>
      )}
    </header>
  );
}
