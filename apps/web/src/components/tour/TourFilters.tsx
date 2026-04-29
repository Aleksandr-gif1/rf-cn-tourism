'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import * as React from 'react';

const DIRECTIONS = [
  { value: '', label: 'Все направления' },
  { value: 'RU_TO_CN', label: 'Россия → Китай' },
  { value: 'CN_TO_RU', label: 'Китай → Россия' },
];

interface Bucket {
  label: string;
  min: string;
  max: string;
}

const PRICE_BUCKETS: Bucket[] = [
  { label: 'Любая цена', min: '', max: '' },
  { label: 'до 80 000 ₽', min: '', max: '80000' },
  { label: '80 000 – 150 000 ₽', min: '80000', max: '150000' },
  { label: '150 000 – 250 000 ₽', min: '150000', max: '250000' },
  { label: 'от 250 000 ₽', min: '250000', max: '' },
];

const DURATIONS: Bucket[] = [
  { label: 'Любая длительность', min: '', max: '' },
  { label: 'до 5 дней', min: '', max: '5' },
  { label: '6–9 дней', min: '6', max: '9' },
  { label: '10+ дней', min: '10', max: '' },
];

function bucketIndex(buckets: Bucket[], min: string | null, max: string | null): number {
  const idx = buckets.findIndex((b) => (b.min || '') === (min ?? '') && (b.max || '') === (max ?? ''));
  return idx < 0 ? 0 : idx;
}

export function TourFilters() {
  const router = useRouter();
  const sp = useSearchParams();

  const direction = sp.get('direction') ?? '';
  const minPrice = sp.get('minPrice');
  const maxPrice = sp.get('maxPrice');
  const minDays = sp.get('minDays');
  const maxDays = sp.get('maxDays');

  const [localDir, setLocalDir] = React.useState(direction);
  const [priceIdx, setPriceIdx] = React.useState(bucketIndex(PRICE_BUCKETS, minPrice, maxPrice));
  const [daysIdx, setDaysIdx] = React.useState(bucketIndex(DURATIONS, minDays, maxDays));

  function apply(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (localDir) params.set('direction', localDir);
    const price = PRICE_BUCKETS[priceIdx];
    if (price.min) params.set('minPrice', price.min);
    if (price.max) params.set('maxPrice', price.max);
    const dur = DURATIONS[daysIdx];
    if (dur.min) params.set('minDays', dur.min);
    if (dur.max) params.set('maxDays', dur.max);
    const qs = params.toString();
    router.push(qs ? `/tours?${qs}` : '/tours');
  }

  function reset() {
    setLocalDir('');
    setPriceIdx(0);
    setDaysIdx(0);
    router.push('/tours');
  }

  return (
    <form
      onSubmit={apply}
      className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 md:grid-cols-4"
    >
      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-white/70">Направление</span>
        <select
          value={localDir}
          onChange={(e) => setLocalDir(e.target.value)}
          className="h-10 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-sm text-white transition-colors hover:border-white/[0.14] focus:border-brand-500/60 focus:bg-white/[0.05] focus:outline-none"
        >
          {DIRECTIONS.map((d) => (
            <option key={d.value} value={d.value} className="bg-ink-800">
              {d.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-white/70">Цена</span>
        <select
          value={priceIdx}
          onChange={(e) => setPriceIdx(Number(e.target.value))}
          className="h-10 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-sm text-white transition-colors hover:border-white/[0.14] focus:border-brand-500/60 focus:bg-white/[0.05] focus:outline-none"
        >
          {PRICE_BUCKETS.map((b, i) => (
            <option key={b.label} value={i} className="bg-ink-800">
              {b.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-white/70">Длительность</span>
        <select
          value={daysIdx}
          onChange={(e) => setDaysIdx(Number(e.target.value))}
          className="h-10 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-sm text-white transition-colors hover:border-white/[0.14] focus:border-brand-500/60 focus:bg-white/[0.05] focus:outline-none"
        >
          {DURATIONS.map((d, i) => (
            <option key={d.label} value={i} className="bg-ink-800">
              {d.label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-end gap-2">
        <button
          type="submit"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-xl bg-brand-500 px-4 text-sm font-medium text-white transition-all hover:translate-y-[-1px] hover:bg-brand-600"
        >
          Применить
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 text-sm text-white/70 transition-colors hover:border-white/[0.14] hover:text-white"
        >
          Сбросить
        </button>
      </div>
    </form>
  );
}
