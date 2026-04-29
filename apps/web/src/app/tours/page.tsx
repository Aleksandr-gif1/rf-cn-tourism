import Link from 'next/link';
import { PublicShell } from '@/components/layout/PublicShell';
import { TourCard } from '@/components/tour/TourCard';
import { TourFilters } from '@/components/tour/TourFilters';
import { getTours } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Все туры — РФ ↔ Китай' };

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default async function ToursPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const qs = new URLSearchParams();
  const direction = first(searchParams?.direction);
  if (direction) qs.set('direction', direction);
  const minPrice = first(searchParams?.minPrice);
  if (minPrice) qs.set('minPrice', minPrice);
  const maxPrice = first(searchParams?.maxPrice);
  if (maxPrice) qs.set('maxPrice', maxPrice);
  const minDays = first(searchParams?.minDays);
  if (minDays) qs.set('minDays', minDays);
  const maxDays = first(searchParams?.maxDays);
  if (maxDays) qs.set('maxDays', maxDays);

  const tours = await getTours(qs);

  return (
    <PublicShell>
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Каталог туров</h1>
          <p className="mt-2 max-w-2xl text-white/60">
            Готовые маршруты между Россией и Китаем. Все цены актуальны, места в группах подтверждаем в течение часа.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <TourFilters />

        {tours.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-6 py-16 text-center">
            <h3 className="text-base font-semibold">Ничего не нашли</h3>
            <p className="mt-2 text-sm text-white/60">
              Попробуйте ослабить фильтры или свяжитесь с нами — соберём индивидуальный маршрут.
            </p>
            <Link
              href="/booking"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-5 text-sm font-medium text-white transition-all hover:translate-y-[-1px] hover:bg-brand-600"
            >
              Индивидуальный подбор
            </Link>
          </div>
        ) : (
          <>
            <p className="mb-5 text-sm text-white/60">
              Найдено туров: <span className="font-semibold text-white">{tours.length}</span>
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {tours.map((t) => (
                <TourCard key={t.slug} tour={t} />
              ))}
            </div>
          </>
        )}
      </section>
    </PublicShell>
  );
}
