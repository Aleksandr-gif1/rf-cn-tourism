import Link from 'next/link';
import { PublicShell } from '@/components/layout/PublicShell';
import { getDestinations } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Направления — РФ ↔ Китай' };

export default async function DestinationsPage() {
  const destinations = await getDestinations();
  const byCountry = destinations.reduce<Record<string, typeof destinations>>((acc, d) => {
    (acc[d.country] ||= []).push(d);
    return acc;
  }, {});

  const order = ['Китай', 'Россия'];

  return (
    <PublicShell>
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Направления</h1>
          <p className="mt-2 max-w-2xl text-white/60">
            Куда мы возим. В каждое направление — несколько готовых туров с фиксированной ценой.
          </p>
        </div>
      </section>

      {order.map((country) => {
        const items = byCountry[country];
        if (!items || items.length === 0) return null;
        return (
          <section key={country} className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6">
            <h2 className="mb-6 text-xl font-semibold tracking-tight text-white/80">{country}</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {items.map((d) => (
                <Link
                  key={d.slug}
                  href={`/destinations/${d.slug}`}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-all hover:border-white/[0.12]"
                >
                  <div
                    className="aspect-[4/3] w-full bg-ink-800"
                    style={{
                      backgroundImage: `url(${d.heroImage ?? ''})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/95 via-ink-900/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold transition-colors group-hover:text-brand-400">{d.name}</h3>
                      {d._count && d._count.tours > 0 ? (
                        <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-xs text-white/70">
                          {d._count.tours} тур{d._count.tours === 1 ? '' : 'а'}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-white/60">{d.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </PublicShell>
  );
}
