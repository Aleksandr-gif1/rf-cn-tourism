import Link from 'next/link';
import { getTours } from '@/lib/data';
import { directionShort, formatPrice, pluralizeDays } from '@/lib/format';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Туры — Админ-панель' };

export default async function AdminToursPage() {
  const tours = await getTours();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Каталог туров</h1>
        <p className="mt-1.5 text-sm text-white/60">
          Предпросмотр карточек с публичного сайта. Редактирование — через Prisma Studio (<code className="rounded bg-white/[0.06] px-1.5 py-0.5 text-xs">npm run db:studio</code>).
        </p>
      </div>

      {tours.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-6 py-14 text-center">
          <p className="text-sm text-white/60">
            В базе нет туров. Запустите <code className="rounded bg-white/[0.06] px-1.5 py-0.5">npm run db:seed</code>.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/[0.06] bg-white/[0.02] text-xs uppercase tracking-wider text-white/50">
              <tr>
                <th className="px-4 py-3">Тур</th>
                <th className="px-4 py-3">Направление</th>
                <th className="px-4 py-3">Длит.</th>
                <th className="px-4 py-3">Цена</th>
                <th className="px-4 py-3">Хит</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {tours.map((t) => (
                <tr key={t.id} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <div className="font-medium">{t.title}</div>
                    <div className="mt-0.5 text-xs text-white/50">{t.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-white/70">{directionShort(t.direction)}</td>
                  <td className="px-4 py-3 text-white/70">{pluralizeDays(t.durationDays)}</td>
                  <td className="px-4 py-3 font-medium">{formatPrice(t.priceRub)}</td>
                  <td className="px-4 py-3">
                    {t.featured ? <span className="text-brand-400">★</span> : <span className="text-white/20">—</span>}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/tours/${t.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-400 hover:text-brand-300"
                    >
                      Открыть →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
