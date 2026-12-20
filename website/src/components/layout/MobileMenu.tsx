import { Menu, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import type { NavItem } from '../../config/navigation';
import { InternalLink } from '../ui/InternalLink';
import { Wordmark } from '../ui/Wordmark';

/** Full-screen menu built on <dialog>, which provides focus trapping, Escape and inert background. */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-controls="site-menu"
        className="-mr-3 inline-flex size-12 items-center justify-center md:hidden"
      >
        <Menu aria-hidden="true" strokeWidth={1.25} className="size-6" />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ivory text-ink open:animate-fade backdrop:bg-ink/40"
      >
        <div className="flex h-full flex-col px-6 pt-4 pb-10">
          <div className="flex h-12 items-center justify-between">
            <Wordmark />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="-mr-3 inline-flex size-12 items-center justify-center"
            >
              <X aria-hidden="true" strokeWidth={1.25} className="size-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Main" className="mt-16">
            <ul className="flex flex-col">
              <li>
                <InternalLink
                  to="/"
                  className="block border-b border-ink/10 py-5 font-display text-4xl"
                >
                  Home
                </InternalLink>
              </li>
              {items.map((item) => (
                <li key={item.to}>
                  <InternalLink
                    to={item.to}
                    aria-current={pathname === item.to ? 'page' : undefined}
                    className="block border-b border-ink/10 py-5 font-display text-4xl aria-[current=page]:italic"
                  >
                    {item.label}
                  </InternalLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
