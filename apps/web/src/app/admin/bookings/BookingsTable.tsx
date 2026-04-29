'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { cn } from '@/lib/cn';
import type { Booking } from '@/types/tour';

const STATUS_LABEL: Record<Booking['status'], string> = {
  NEW: 'Новая',
  CONTACTED: 'Связались',
  CONFIRMED: 'Подтверждена',
  CANCELLED: 'Отменена',
};

const STATUS_STYLES: Record<Booking['status'], string> = {
  NEW: 'bg-brand-500/15 text-brand-300 border border-brand-500/30',
  CONTACTED: 'bg-white/[0.06] text-white/80 border border-white/[0.08]',
  CONFIRMED: 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/30',
  CANCELLED: 'bg-white/[0.04] text-white/40 border border-white/[0.06]',
};

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function BookingsTable({ bookings }: { bookings: Booking[] }) {
  const router = useRouter();
  const [updating, setUpdating] = React.useState<string | null>(null);

  async function setStatus(id: string, status: Booking['status']) {
    setUpdating(id);
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      router.refresh();
    } finally {
      setUpdating(null);
    }
  }

  if (bookings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-6 py-16 text-center">
        <h3 className="text-sm font-semibold">Заявок пока нет</h3>
        <p className="mt-2 text-sm text-white/60">
          Все новые заявки с сайта будут появляться здесь в реальном времени.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-white/[0.06] bg-white/[0.02] text-xs uppercase tracking-wider text-white/50">
          <tr>
            <th className="px-4 py-3">Контакт</th>
            <th className="px-4 py-3">Тур</th>
            <th className="px-4 py-3">Чел.</th>
            <th className="px-4 py-3">Комментарий</th>
            <th className="px-4 py-3">Дата</th>
            <th className="px-4 py-3">Статус</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.04]">
          {bookings.map((b) => (
            <tr key={b.id} className="transition-colors hover:bg-white/[0.02]">
              <td className="px-4 py-3 align-top">
                <div className="font-medium">{b.name}</div>
                <div className="mt-0.5 text-xs text-white/60">{b.phone}</div>
                <div className="text-xs text-white/50">{b.email}</div>
              </td>
              <td className="px-4 py-3 align-top">
                {b.tour ? (
                  <a href={`/tours/${b.tour.slug}`} target="_blank" rel="noreferrer" className="text-brand-400 hover:text-brand-300">
                    {b.tour.title}
                  </a>
                ) : (
                  <span className="text-white/40">Любой / подобрать</span>
                )}
              </td>
              <td className="px-4 py-3 align-top">{b.people}</td>
              <td className="px-4 py-3 align-top text-white/70">
                {b.comment ? (
                  <span className="block max-w-xs truncate" title={b.comment}>
                    {b.comment}
                  </span>
                ) : (
                  <span className="text-white/30">—</span>
                )}
              </td>
              <td className="px-4 py-3 align-top whitespace-nowrap text-white/60">{formatDateTime(b.createdAt)}</td>
              <td className="px-4 py-3 align-top">
                <select
                  value={b.status}
                  disabled={updating === b.id}
                  onChange={(e) => setStatus(b.id, e.target.value as Booking['status'])}
                  className={cn(
                    'h-8 rounded-full px-2.5 text-xs font-medium transition-colors disabled:opacity-60',
                    STATUS_STYLES[b.status],
                  )}
                >
                  {(Object.keys(STATUS_LABEL) as Booking['status'][]).map((s) => (
                    <option key={s} value={s} className="bg-ink-800 text-white">
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
