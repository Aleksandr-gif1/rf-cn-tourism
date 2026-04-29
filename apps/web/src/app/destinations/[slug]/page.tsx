import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PublicShell } from '@/components/layout/PublicShell';
import { TourCard } from '@/components/tour/TourCard';
import { getDestination } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const d = await getDestination(params.slug);
  if (!d) return { title: 'Направление не найдено' };
  return { title: `${d.name} — туры`, description: d.summary };
}

export default async function DestinationPage({ params }: { params: { slug: string } }) {
  const dest = await getDestination(params.slug);
  if (!dest) notFound();

  return (
    <PublicShell>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        {dest.heroImage ? (
          <div
            className="absolute inset-0"
            style={{ backgroundImage: `url(${dest.heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            aria-hidden
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-ink-900/30" aria-hidden />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-20">
          <nav className="mb-4 text-sm text-white/50">
            <Link href="/" className="hover:text-white">
              Главная
            </Link>
            <span className="mx-2">/</span>
            <Link href="/destinations" className="hover:text-white">
              Направления
            </Link>
          </nav>
          <span className="inline-flex items-center rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
            {dest.country}
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">{dest.name}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/70">{dest.summary}</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4 py-10 md:px-6 md:py-14">
        <p className="text-lg text-white/80">{dest.description}</p>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 md:px-6">
        <h2 className="text-xl font-semibold tracking-tight">Туры в это направление</h2>
        {dest.tours.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-6 py-14 text-center">
            <p className="text-sm text-white/60">Сейчас нет готовых туров, но мы можем собрать индивидуальный.</p>
            <Link
              href="/booking"
              className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-brand-500 px-5 text-sm font-medium text-white transition-all hover:translate-y-[-1px] hover:bg-brand-600"
            >
              Индивидуальный подбор
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {dest.tours.map((t) => (
              <TourCard
                key={t.slug}
                tour={{
                  slug: t.slug,
                  title: t.title,
                  subtitle: t.subtitle,
                  summary: t.summary,
                  direction: t.direction,
                  durationDays: t.durationDays,
                  priceRub: t.priceRub,
                  heroImage: t.heroImage,
                  featured: t.featured,
                }}
              />
            ))}
          </div>
        )}
      </section>
    </PublicShell>
  );
}
