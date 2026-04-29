'use client';

import * as React from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ApiError, api } from '@/lib/api';
import type { Tour } from '@/types/tour';

interface TourOption {
  slug: string;
  title: string;
}

export function BookingForm({
  tours,
  preselect,
}: {
  tours: Tour[] | TourOption[];
  preselect?: string;
}) {
  const [loading, setLoading] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const payload = {
      name: String(form.get('name') ?? ''),
      phone: String(form.get('phone') ?? ''),
      email: String(form.get('email') ?? ''),
      people: Number(form.get('people') ?? 1),
      comment: String(form.get('comment') ?? '') || undefined,
      tourSlug: String(form.get('tourSlug') ?? '') || undefined,
    };

    setLoading(true);
    setError(null);
    setFieldErrors({});

    try {
      await api.post('/bookings', payload);
      setSubmitted(true);
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.issues) {
          const flat: Record<string, string> = {};
          for (const [k, v] of Object.entries(err.issues)) {
            if (v?.[0]) flat[k] = v[0];
          }
          setFieldErrors(flat);
        }
        setError(err.message);
      } else {
        setError('Что-то пошло не так. Попробуйте ещё раз.');
      }
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-6">
        <h3 className="text-lg font-semibold text-emerald-100">Заявка отправлена</h3>
        <p className="mt-2 text-sm text-emerald-100/80">
          Спасибо! Менеджер свяжется с вами в течение 20 минут в рабочее время (с 09:00 до 21:00 МСК).
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-medium text-emerald-200 hover:text-emerald-100"
        >
          Оставить ещё одну заявку →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6" noValidate>
      {error ? <Alert variant="error">{error}</Alert> : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input label="Ваше имя" name="name" placeholder="Иван Петров" required error={fieldErrors.name} />
        <Input
          label="Телефон"
          name="phone"
          type="tel"
          placeholder="+7 (___) ___-__-__"
          required
          error={fieldErrors.phone}
        />
      </div>

      <Input label="Email" name="email" type="email" placeholder="you@example.com" required error={fieldErrors.email} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-white/70">Интересующий тур</span>
          <select
            name="tourSlug"
            defaultValue={preselect ?? ''}
            className="h-10 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-sm text-white transition-colors hover:border-white/[0.14] focus:border-brand-500/60 focus:bg-white/[0.05] focus:outline-none"
          >
            <option value="" className="bg-ink-800">
              Любой / подскажите
            </option>
            {tours.map((t) => (
              <option key={t.slug} value={t.slug} className="bg-ink-800">
                {t.title}
              </option>
            ))}
          </select>
        </label>
        <Input
          label="Количество человек"
          name="people"
          type="number"
          min={1}
          max={50}
          defaultValue={2}
          required
          error={fieldErrors.people}
        />
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-white/70">Комментарий (необязательно)</span>
        <textarea
          name="comment"
          rows={4}
          placeholder="Даты, пожелания по отелям, города — всё, что поможет подобрать идеальный вариант"
          className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 transition-colors hover:border-white/[0.14] focus:border-brand-500/60 focus:bg-white/[0.05] focus:outline-none"
        />
      </label>

      <p className="text-xs text-white/40">
        Нажимая «Отправить», вы соглашаетесь с{' '}
        <span className="underline-offset-2 hover:underline">обработкой персональных данных</span>.
      </p>

      <Button type="submit" size="lg" fullWidth loading={loading}>
        Отправить заявку
      </Button>
    </form>
  );
}
