'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import * as React from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { cn } from '@/lib/cn';
import type { User } from '@/types/user';

const NAV = [
  {
    href: '/admin/bookings',
    label: 'Заявки',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/admin/tours',
    label: 'Туры',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 7l9-4 9 4-9 4z" strokeLinejoin="round" />
        <path d="M3 7v10l9 4 9-4V7" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function AdminShell({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await api.post('/auth/logout');
    } finally {
      router.replace('/login');
      router.refresh();
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[16rem_1fr]">
      {/* Sidebar */}
      <button
        aria-label="Закрыть меню"
        onClick={() => setOpen(false)}
        className={cn(
          'fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity duration-200 md:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 shrink-0 border-r border-white/[0.06] bg-ink-900/95 backdrop-blur-xl',
          'flex flex-col gap-1 p-3 transition-transform duration-250 ease-out-soft',
          'md:sticky md:top-0 md:h-screen md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <Link href="/admin/bookings" className="mb-3 flex items-center gap-2 rounded-xl px-3 py-3" onClick={() => setOpen(false)}>
          <span className="flex size-6 items-center justify-center rounded-md bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow">
            <span className="text-[10px] font-bold text-white">🐉</span>
          </span>
          <span className="text-sm font-semibold tracking-tight">Админ-панель</span>
        </Link>

        <nav className="flex flex-col gap-0.5">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all duration-200',
                  active
                    ? 'bg-white/[0.06] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                    : 'text-white/60 hover:bg-white/[0.04] hover:text-white',
                )}
              >
                <span
                  className={cn(
                    'flex size-5 items-center justify-center transition-colors',
                    active ? 'text-brand-400' : 'text-white/50 group-hover:text-white/80',
                  )}
                >
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <Avatar name={user.name} src={user.avatarUrl} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-medium">{user.name}</div>
            <div className="truncate text-xs text-white/50">{user.email}</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-white/[0.06] bg-ink-900/80 px-4 backdrop-blur-xl md:px-6">
          <button
            onClick={() => setOpen(true)}
            className="inline-flex size-9 items-center justify-center rounded-xl text-white/70 hover:bg-white/[0.05] hover:text-white md:hidden"
            aria-label="Открыть меню"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>

          <Link href="/" className="text-sm text-white/60 hover:text-white">
            ← На сайт
          </Link>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden flex-col items-end leading-tight sm:flex">
              <span className="text-sm font-medium">{user.name}</span>
              <span className="text-xs text-white/50">{user.email}</span>
            </div>
            <Avatar name={user.name} src={user.avatarUrl} />
            <Button variant="ghost" size="sm" onClick={handleLogout} loading={loggingOut}>
              Выйти
            </Button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-10">
          <div className="mx-auto w-full max-w-6xl animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  );
}
