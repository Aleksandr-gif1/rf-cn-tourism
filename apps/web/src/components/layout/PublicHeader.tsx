'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { cn } from '@/lib/cn';

const NAV = [
  { href: '/tours', label: 'Туры' },
  { href: '/destinations', label: 'Направления' },
  { href: '/about', label: 'О нас' },
  { href: '/contacts', label: 'Контакты' },
];

export function PublicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-900/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow">
            <span className="text-xs font-bold text-white">🐉</span>
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            РФ <span className="text-white/40">↔</span> Китай
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-xl px-3 py-1.5 text-sm transition-colors duration-200',
                  active ? 'bg-white/[0.06] text-white' : 'text-white/60 hover:bg-white/[0.04] hover:text-white',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/booking"
            className="inline-flex h-9 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white shadow-[0_0_0_1px_rgba(255,59,59,0.4),0_8px_24px_rgba(255,59,59,0.25)] transition-all duration-200 ease-out-soft hover:translate-y-[-1px] hover:bg-brand-600"
          >
            Оставить заявку
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-xl text-white/70 hover:bg-white/[0.05] hover:text-white md:hidden"
            aria-label="Меню"
            aria-expanded={open}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/[0.06] md:hidden">
          <nav className="mx-auto flex w-full max-w-7xl flex-col py-2">
            {NAV.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'px-4 py-3 text-sm transition-colors',
                    active ? 'bg-white/[0.06] text-white' : 'text-white/60 hover:bg-white/[0.04] hover:text-white',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
