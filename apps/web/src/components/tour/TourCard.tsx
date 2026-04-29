import Link from 'next/link';
import { cn } from '@/lib/cn';
import { directionShort, formatPrice, pluralizeDays } from '@/lib/format';

export interface TourCardData {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  direction: 'RU_TO_CN' | 'CN_TO_RU';
  durationDays: number;
  priceRub: number;
  heroImage: string;
  featured?: boolean;
}

export function TourCard({
  tour,
  className,
}: {
  tour: TourCardData;
  className?: string;
}) {
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] shadow-card',
        'transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-white/[0.12]',
        className,
      )}
    >
      <div
        className="relative aspect-[16/10] w-full bg-ink-800"
        style={{ backgroundImage: `url(${tour.heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-transparent" />
        {tour.featured ? (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand-500/95 px-2.5 py-1 text-[11px] font-medium text-white shadow-glow">
            ★ Хит продаж
          </span>
        ) : null}
        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur">
          {directionShort(tour.direction)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2 text-xs text-white/50">
          <span>{pluralizeDays(tour.durationDays)}</span>
          <span className="size-1 rounded-full bg-white/30" />
          <span>от {formatPrice(tour.priceRub)}</span>
        </div>
        <h3 className="text-lg font-semibold leading-tight tracking-tight transition-colors group-hover:text-brand-400">
          {tour.title}
        </h3>
        <p className="text-sm text-white/60">{tour.subtitle}</p>
        <p className="mt-2 line-clamp-2 text-sm text-white/50">{tour.summary}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-sm font-medium text-brand-400">Подробнее</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-400"
          >
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
