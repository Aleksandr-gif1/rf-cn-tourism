'use client';

import { useRouter } from 'next/navigation';
import * as React from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ApiError, api } from '@/lib/api';
import type { User } from '@/types/user';

export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get('email') ?? '');
    const password = String(form.get('password') ?? '');

    setLoading(true);
    setError(null);
    setFieldErrors({});

    try {
      await api.post<{ user: User }>('/auth/login', { email, password });
      router.replace(redirectTo);
      router.refresh();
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

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      {error ? <Alert variant="error">{error}</Alert> : null}
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="admin@rf-cn-tourism.local"
        required
        error={fieldErrors.email}
      />
      <Input
        label="Пароль"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="••••••••"
        required
        error={fieldErrors.password}
      />
      <Button type="submit" size="lg" fullWidth loading={loading}>
        Войти
      </Button>
    </form>
  );
}
