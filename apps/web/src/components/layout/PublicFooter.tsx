import Link from 'next/link';

export function PublicFooter() {
  return (
    <footer className="mt-20 border-t border-white/[0.06] bg-ink-900/60">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow">
              <span className="text-xs font-bold text-white">🐉</span>
            </span>
            <span className="text-sm font-semibold tracking-tight">
              РФ <span className="text-white/40">↔</span> Китай
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-white/60">
            Подбор туров между Россией и Китаем под ключ: авиабилеты, отели, визы, трансферы, русскоговорящие и китайскоговорящие гиды.
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-white/40">Разделы</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-white/70">
            <li>
              <Link href="/tours" className="hover:text-white">
                Каталог туров
              </Link>
            </li>
            <li>
              <Link href="/destinations" className="hover:text-white">
                Направления
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                О нас
              </Link>
            </li>
            <li>
              <Link href="/contacts" className="hover:text-white">
                Контакты
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-white/40">Контакты</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-white/70">
            <li>+7 (495) 000-00-00</li>
            <li>hello@rf-cn-tourism.ru</li>
            <li>Москва, Китай-город</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 text-xs text-white/40 md:px-6">
          <span>© {new Date().getFullYear()} РФ ↔ Китай. Сайт-демо, не публичное предложение.</span>
          <Link href="/login" className="hover:text-white/70">
            Вход для сотрудников
          </Link>
        </div>
      </div>
    </footer>
  );
}
