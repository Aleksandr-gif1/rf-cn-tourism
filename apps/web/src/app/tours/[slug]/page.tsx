import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PublicShell } from '@/components/layout/PublicShell';
import { getTour } from '@/lib/data';
import { directionLabel, formatPrice, pluralizeDays } from '@/lib/format';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const tour = await getTour(params.slug);
  if (!tour) return { title: 'Тур не найден' };
  return {
    title: `${tour.title} — РФ ↔ Китай`,
    description: tour.summary,
  };
}

export default async function TourDetailPage({ params }: { params: { slug: string } }) {
  const tour = await getTour(params.slug);
  if (!tour) notFound();

  return (
    <PublicShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: `url(${tour.heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-ink-900/30" aria-hidden />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-20">
          <nav className="mb-4 text-sm text-white/50">
            <Link href="/" className="hover:text-white">
              Главная
            </Link>
            <span className="mx-2">/</span>
            <Link href="/tours" className="hover:text-white">
              Туры
            </Link>
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
              {directionLabel(tour.direction)}
            </span>
            <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
              {pluralizeDays(tour.durationDays)}
            </span>
            {tour.featured ? (
              <span className="rounded-full bg-brand-500/95 px-3 py-1 text-xs font-medium text-white shadow-glow">
                ★ Хит продаж
              </span>
            ) : null}
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">{tour.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/70">{tour.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-10 md:px-6 md:py-14 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-10">
          {/* Summary */}
          <div>
            <p className="text-lg text-white/80">{tour.summary}</p>
            <p className="mt-4 text-white/60">{tour.description}</p>
          </div>

          {/* Highlights */}
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Что вас ждёт</h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
              {tour.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                >
                  <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-sm text-white/80">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Itinerary */}
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Программа по дням</h2>
            <ol className="mt-4 flex flex-col gap-3">
              {tour.itinerary.map((day) => (
                <li
                  key={day.day}
                  className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.12]"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 font-semibold text-brand-400">
                      {day.day}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-base font-semibold">{day.title}</h3>
                      <p className="mt-1 text-sm text-white/60">{day.body}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Includes / excludes */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                Включено
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-white/70">
                {tour.includes.map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                Не включено
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-white/70">
                {tour.excludes.map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Destinations */}
          {tour.destinations.length > 0 ? (
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Направления в туре</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {tour.destinations.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/destinations/${d.slug}`}
                    className="rounded-full border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-sm text-white/80 transition-colors hover:border-white/[0.16] hover:bg-white/[0.08] hover:text-white"
                  >
                    {d.name} <span className="text-white/40">· {d.country}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {/* Gallery */}
          {tour.images.length > 0 ? (
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Галерея</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
                {tour.images.map((img) => (
                  <div
                    key={img.id}
                    className="aspect-[4/3] rounded-xl border border-white/[0.06] bg-ink-800"
                    style={{
                      backgroundImage: `url(${img.url})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    aria-label={img.alt}
                    role="img"
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Booking panel */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 shadow-card backdrop-blur">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold">{formatPrice(tour.priceRub)}</span>
              <span className="text-sm text-white/50">/ человек</span>
            </div>
            <p className="mt-1 text-xs text-white/50">Цена за место в группе, размещение двухместно</p>

            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-white/50">Длительность</dt>
                <dd className="mt-0.5 font-medium">{pluralizeDays(tour.durationDays)}</dd>
              </div>
              <div>
                <dt className="text-white/50">Направление</dt>
                <dd className="mt-0.5 font-medium">{directionLabel(tour.direction)}</dd>
              </div>
            </dl>

            <Link
              href={`/booking?tour=${tour.slug}`}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-500 px-5 text-sm font-medium text-white shadow-[0_0_0_1px_rgba(255,59,59,0.4),0_8px_24px_rgba(255,59,59,0.25)] transition-all hover:translate-y-[-1px] hover:bg-brand-600"
            >
              Оставить заявку
            </Link>
            <Link
              href="/contacts"
              className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-5 text-sm text-white/80 transition-colors hover:border-white/[0.14] hover:text-white"
            >
              Задать вопрос
            </Link>
          </div>
        </aside>
      </section>
    </PublicShell>
  );
}
