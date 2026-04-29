import { PublicShell } from '@/components/layout/PublicShell';
import { BookingForm } from './BookingForm';
import { getTours } from '@/lib/data';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Оставить заявку — РФ ↔ Китай' };

export default async function BookingPage({
  searchParams,
}: {
  searchParams?: { tour?: string };
}) {
  const tours = await getTours();
  const preselect = searchParams?.tour;

  return (
    <PublicShell>
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 md:px-6 md:py-14">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Оставить заявку</h1>
          <p className="mt-2 max-w-2xl text-white/60">
            Заполните форму — менеджер свяжется с вами в течение 20 минут, уточнит детали и пришлёт 2–3 варианта с ценами.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-8 px-4 py-10 md:px-6 md:py-14 lg:grid-cols-[1fr_280px]">
        <BookingForm tours={tours} preselect={preselect} />

        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
            <h3 className="text-sm font-semibold">Как это работает</h3>
            <ol className="mt-3 flex flex-col gap-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-semibold text-brand-400">
                  1
                </span>
                <span>Вы оставляете заявку</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-semibold text-brand-400">
                  2
                </span>
                <span>Менеджер звонит за 20 мин</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-semibold text-brand-400">
                  3
                </span>
                <span>Получаете 2–3 варианта с ценами</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-xs font-semibold text-brand-400">
                  4
                </span>
                <span>Бронируете → летите</span>
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 text-sm">
            <h3 className="text-sm font-semibold">Или напишите напрямую</h3>
            <p className="mt-3 text-white/70">
              WhatsApp / Telegram: <br />
              <span className="font-medium text-white">+7 (495) 000-00-00</span>
            </p>
            <p className="mt-2 text-white/70">
              Email: <span className="font-medium text-white">hello@rf-cn-tourism.ru</span>
            </p>
          </div>
        </aside>
      </section>
    </PublicShell>
  );
}
