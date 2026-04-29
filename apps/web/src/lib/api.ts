/**
 * Client-side fetch wrapper. Always sends cookies (`credentials: include`) so
 * the httpOnly JWT cookie travels with every request to the backend.
 *
 * Next.js rewrites /api/* to the backend (see next.config.mjs), so all calls
 * hit the same origin and the browser happily sends the cookie.
 */
export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly issues?: Record<string, string[]>;

  constructor(status: number, code: string, message: string, issues?: Record<string, string[]>) {
    super(message);
    this.status = status;
    this.code = code;
    this.issues = issues;
  }
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

async function request<T>(
  method: Method,
  path: string,
  body?: unknown,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    ...init,
  });

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  const data = text ? (JSON.parse(text) as unknown) : undefined;

  if (!res.ok) {
    const err = (data ?? {}) as { error?: string; message?: string; issues?: Record<string, string[]> };
    throw new ApiError(
      res.status,
      err.error ?? 'error',
      err.message ?? 'Request failed',
      err.issues,
    );
  }

  return data as T;
}

export const api = {
  get: <T>(path: string, init?: RequestInit) => request<T>('GET', path, undefined, init),
  post: <T>(path: string, body?: unknown, init?: RequestInit) => request<T>('POST', path, body, init),
  put: <T>(path: string, body?: unknown, init?: RequestInit) => request<T>('PUT', path, body, init),
  patch: <T>(path: string, body?: unknown, init?: RequestInit) => request<T>('PATCH', path, body, init),
  delete: <T>(path: string, init?: RequestInit) => request<T>('DELETE', path, undefined, init),
};
