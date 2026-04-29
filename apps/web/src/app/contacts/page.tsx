import { PublicShell } from '@/components/layout/PublicShell';

export const metadata = { title: 'Контакты — РФ ↔ Китай' };

const CONTACTS = [
  { city: 'Москва', address: 'ул. Маросейка, 12, офис 3', phone: '+7 (495) 000-00-00' },
  { city: 'Пекин', address: '朝阳区三里屯路 19 号', phone: '+86 (10) 0000-0000' },
  { city: 'Владивосток', address: 'ул. Светланская, 35', phone: '+7 (423) 000-00-00' },
];

export default function ContactsPage() {
  return (
    <PublicShell>
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Контакты</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">
            Офисы в России и Китае, русскоговорящие менеджеры на обоих концах.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CONTACTS.map((c) => (
            <div key={c.city} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
              <h3 className="text-base font-semibold">{c.city}</h3>
              <p className="mt-2 text-sm text-white/60">{c.address}</p>
              <p className="mt-3 text-sm text-white/80">{c.phone}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
            <h3 className="text-sm font-semibold">Общая почта</h3>
            <p className="mt-2 text-sm text-white/80">hello@rf-cn-tourism.ru</p>
          </div>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
            <h3 className="text-sm font-semibold">Корпоративные туры</h3>
            <p className="mt-2 text-sm text-white/80">b2b@rf-cn-tourism.ru</p>
          </div>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
            <h3 className="text-sm font-semibold">Режим работы</h3>
            <p className="mt-2 text-sm text-white/80">Пн–Вс, 09:00–21:00 МСК</p>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
