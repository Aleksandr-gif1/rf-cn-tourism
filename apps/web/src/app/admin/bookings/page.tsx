import { cookies } from 'next/headers';
import { BookingsTable } from './BookingsTable';
import type { Booking } from '@/types/tour';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Заявки — Админ-панель' };

async function fetchBookings(): Promise<Booking[]> {
  const token = cookies().get('token')?.value;
  if (!token) return [];
  const api = process.env.INTERNAL_API_URL || 'http://localhost:4000';
  const res = await fetch(`${api}/api/bookings`, {
    headers: { cookie: `token=${token}` },
    cache: 'no-store',
  });
  if (!res.ok) return [];
  const data = (await res.json()) as { bookings: Booking[] };
  return data.bookings;
}

export default async function AdminBookingsPage() {
  const bookings = await fetchBookings();

  const counts = {
    NEW: 0,
    CONTACTED: 0,
    CONFIRMED: 0,
    CANCELLED: 0,
  } as Record<Booking['status'], number>;
  for (const b of bookings) counts[b.status] += 1;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Заявки от клиентов</h1>
        <p className="mt-1.5 text-sm text-white/60">
          Все заявки с сайта. Обновите страницу, чтобы увидеть новые поступления.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Всего" value={bookings.length} tone="neutral" />
        <StatCard label="Новые" value={counts.NEW} tone="accent" />
        <StatCard label="В работе" value={counts.CONTACTED} tone="neutral" />
        <StatCard label="Подтверждены" value={counts.CONFIRMED} tone="success" />
      </div>

      <BookingsTable bookings={bookings} />
    </div>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: 'neutral' | 'accent' | 'success';
}) {
  const toneClass =
    tone === 'accent'
      ? 'text-brand-400'
      : tone === 'success'
        ? 'text-emerald-300'
        : 'text-white';
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="text-xs text-white/50">{label}</div>
      <div className={`mt-2 text-3xl font-semibold ${toneClass}`}>{value}</div>
    </div>
  );
}
