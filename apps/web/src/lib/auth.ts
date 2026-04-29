/**
 * Server-side auth helpers. Only usable in Server Components / Route Handlers.
 * Reads the httpOnly auth cookie and forwards it to the backend for the
 * authoritative `/auth/me` check — we never trust a JWT parsed on the frontend.
 */
import { cookies } from 'next/headers';
import { cache } from 'react';
import type { User } from '@/types/user';

const COOKIE_NAME = 'token';

function apiBase(): string {
  return process.env.INTERNAL_API_URL || 'http://localhost:4000';
}

export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const res = await fetch(`${apiBase()}/api/auth/me`, {
      headers: { cookie: `${COOKIE_NAME}=${token}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { user: User };
    return data.user;
  } catch {
    return null;
  }
});
