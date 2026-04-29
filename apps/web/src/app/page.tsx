import Link from 'next/link';
import { PublicShell } from '@/components/layout/PublicShell';
import { TourCard } from '@/components/tour/TourCard';
import { getDestinations, getTours } from '@/lib/data';

export const dynamic = 'force-dynamic';

const FAQ = [
  {
    q: 'Нужна ли виза в Китай?',
    a: 'Большинство туров включает безвизовый транзит (Пекин, Шанхай — до 144 ч) или упрощённые визы. Для Хайнаня виза не нужна — достаточно загранпаспорта. Остальные туры — оформляем под ключ, стандартно 2 500 ₽.',
  },
  {
    q: 'Есть ли русскоговорящие гиды?',
    a: 'Да, все групповые туры сопровождает русскоговорящий гид. На индивидуальных — по желанию: местный гид со знанием русского либо англоговорящий.',
  },
  {
    q: 'Что с оплатой?',
    a: 'Бронь тура — 30% при оформлении, остаток за 14 дней до вылета. Принимаем карты МИР, переводы СБП и безналичные для юрлиц.',
  },
  {
    q: 'Когда лучше всего ехать?',
    a: 'Пекин и Шанхай — апрель–май и сентябрь–октябрь. Санья — круглый год. Харбин — январь–февраль ради фестиваля льда. Байкал — февраль (лёд) или август (тёплое лето).',
  },
];

export default async function HomePage() {
  const [toursAll, destinations] = await Promise.all([
    getTours(new URLSearchParams({ featured: 'true' })),
    getDestinations(),
  ]);
  const featured = toursAll.slice(0, 3);

  return (
    <PublicShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(800px 400px at 20% 0%, rgba(255,59,59,0.18), transparent 60%), radial-gradient(800px 500px at 100% 100%, rgba(225,29,72,0.14), transparent 60%)',
          }}
        />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-20 md:px-6 md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-white/70">
            <span className="size-1.5 rounded-full bg-brand-500 shadow-glow" />
            Туры 2025 · акции до конца месяца
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Туры <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">между Россией</span>{' '}
            и Китаем
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/70">
            Пекин, Шанхай, Санья, Харбин — и Москва, Санкт-Петербург, Байкал, Владивосток. Подбираем маршруты, оформляем визы, встречаем в аэропорту.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tours"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-brand-500 px-6 text-base font-medium text-white shadow-[0_0_0_1px_rgba(255,59,59,0.4),0_8px_24px_rgba(255,59,59,0.25)] transition-all duration-200 ease-out-soft hover:translate-y-[-1px] hover:bg-brand-600"
            >
              Смотреть все туры
            </Link>
            <Link
              href="/booking"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-6 text-base font-medium text-white transition-all duration-200 hover:border-white/[0.14] hover:bg-white/[0.08]"
            >
              Подобрать тур
            </Link>
          </div>

          <dl className="mt-12 grid w-full grid-cols-2 gap-6 border-t border-white/[0.06] pt-8 md:grid-cols-4 md:gap-10">
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/40">направлений</dt>
              <dd className="mt-2 text-3xl font-semibold">{destinations.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/40">туров в каталоге</dt>
              <dd className="mt-2 text-3xl font-semibold">{toursAll.length > 0 ? '10+' : '—'}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/40">лет на рынке</dt>
              <dd className="mt-2 text-3xl font-semibold">11</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-white/40">довольных клиентов</dt>
              <dd className="mt-2 text-3xl font-semibold">5 200+</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Featured tours */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Хиты сезона</h2>
            <p className="mt-1.5 text-sm text-white/60">Самые востребованные маршруты за последние 90 дней.</p>
          </div>
          <Link href="/tours" className="hidden text-sm font-medium text-brand-400 hover:text-brand-300 md:block">
            Все туры →
          </Link>
        </div>

        {featured.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.02] px-6 py-14 text-center text-sm text-white/60">
            Каталог наполняется — запустите <code className="rounded bg-white/[0.06] px-1.5 py-0.5">npm run db:seed</code>.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {featured.map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
        )}

        <div className="mt-6 md:hidden">
          <Link href="/tours" className="text-sm font-medium text-brand-400 hover:text-brand-300">
            Все туры →
          </Link>
        </div>
      </section>

      {/* Directions */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Направления</h2>
          <p className="mt-1.5 text-sm text-white/60">От тропической Саньи до сибирского Байкала.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {destinations.map((d) => (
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-xs text-white/60">{d.country}</div>
                <div className="text-base font-semibold transition-colors group-hover:text-brand-400">{d.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            { t: 'Под ключ', d: 'Авиабилеты, визы, отели, трансферы, экскурсии — одна точка ответственности.' },
            { t: 'Свои гиды', d: 'Русскоговорящие в Китае и китайскоговорящие в России — без сюрпризов на месте.' },
            { t: 'Фиксированная цена', d: 'Озвучиваем финальную сумму сразу. Никаких доплат в аэропорту.' },
          ].map((f) => (
            <div
              key={f.t}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 shadow-card transition-colors hover:border-white/[0.12]"
            >
              <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                <span className="size-2 rounded-full bg-brand-500" />
              </div>
              <h3 className="text-base font-semibold">{f.t}</h3>
              <p className="mt-1.5 text-sm text-white/60">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-4xl px-4 py-12 md:px-6 md:py-16">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Частые вопросы</h2>
        <div className="mt-6 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.06] bg-white/[0.02]">
          {FAQ.map((item) => (
            <details key={item.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4">
                <span className="text-sm font-medium">{item.q}</span>
                <span className="text-white/40 transition-transform group-open:rotate-180">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-sm text-white/60">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-ink-800 to-ink-900 p-8 md:p-12">
          <div
            aria-hidden
            className="absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(600px 300px at 0% 0%, rgba(255,59,59,0.25), transparent 60%), radial-gradient(600px 300px at 100% 100%, rgba(225,29,72,0.2), transparent 60%)',
            }}
          />
          <div className="relative flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Не определились с маршрутом?</h3>
              <p className="mt-2 max-w-xl text-white/60">
                Оставьте заявку — за 20 минут пришлём 2–3 варианта с ценами, вылетами и программой.
              </p>
            </div>
            <Link
              href="/booking"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-brand-500 px-6 text-base font-medium text-white shadow-[0_0_0_1px_rgba(255,59,59,0.4),0_8px_24px_rgba(255,59,59,0.25)] transition-all hover:translate-y-[-1px] hover:bg-brand-600"
            >
              Оставить заявку →
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
