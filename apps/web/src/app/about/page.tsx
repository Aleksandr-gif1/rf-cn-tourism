import Link from 'next/link';
import { PublicShell } from '@/components/layout/PublicShell';

export const metadata = { title: 'О нас — РФ ↔ Китай' };

const VALUES = [
  {
    title: 'Локальная экспертиза',
    body: 'У нас офис в Пекине и партнёрские агентства в Шанхае, Санье и Харбине. В России — своё представительство в Москве и Владивостоке.',
  },
  {
    title: 'Никаких сюрпризов',
    body: 'Мы фиксируем финальную цену в договоре. Все трансферы, экскурсии и услуги гида входят в стоимость — никаких «сборов» на месте.',
  },
  {
    title: 'Поддержка 24/7',
    body: 'На время поездки каждый клиент получает прямой чат с русскоговорящим координатором в WeChat и Telegram.',
  },
];

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">О компании</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">
            Мы специализируемся на турах между Россией и Китаем с 2014 года. За 11 лет отправили в путешествия более 5 200 клиентов — от самостоятельных путешественников до корпоративных групп.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 shadow-card transition-colors hover:border-white/[0.12]"
            >
              <h3 className="text-base font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-white/60">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-6 px-4 py-8 md:grid-cols-4 md:px-6 md:py-12">
        {[
          { v: '5 200+', l: 'довольных клиентов' },
          { v: '11 лет', l: 'на рынке' },
          { v: '8', l: 'направлений' },
          { v: '4.9 / 5', l: 'средняя оценка' },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 text-center">
            <div className="text-2xl font-semibold md:text-3xl">{s.v}</div>
            <div className="mt-1 text-xs text-white/50">{s.l}</div>
          </div>
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 md:px-6">
        <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-br from-ink-800 to-ink-900 p-8 md:p-12">
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Начнём подбирать тур</h3>
          <p className="mt-2 max-w-xl text-white/60">Расскажите о своих планах — подберём маршрут, который понравится именно вам.</p>
          <Link
            href="/booking"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-brand-500 px-6 text-base font-medium text-white shadow-[0_0_0_1px_rgba(255,59,59,0.4),0_8px_24px_rgba(255,59,59,0.25)] transition-all hover:translate-y-[-1px] hover:bg-brand-600"
          >
            Оставить заявку
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
