/**
 * Server-side data helpers. Called from Server Components; they hit the Express
 * backend directly via INTERNAL_API_URL to avoid going through the Next rewrite
 * during SSR.
 */
import type { Tour, Destination, DestinationWithTours } from '@/types/tour';

function apiBase(): string {
  return process.env.INTERNAL_API_URL || 'http://localhost:4000';
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${apiBase()}/api${path}`, { cache: 'no-store', ...init });
  if (!res.ok) {
    throw new Error(`API ${path} failed: ${res.status}`);
  }
  return (await res.json()) as T;
}

export async function getTours(params: URLSearchParams = new URLSearchParams()): Promise<Tour[]> {
  const qs = params.toString();
  const data = await fetchJson<{ tours: Tour[] }>(`/tours${qs ? `?${qs}` : ''}`);
  return data.tours;
}

export async function getTour(slug: string): Promise<Tour | null> {
  try {
    const data = await fetchJson<{ tour: Tour }>(`/tours/${encodeURIComponent(slug)}`);
    return data.tour;
  } catch {
    return null;
  }
}

export async function getDestinations(): Promise<Destination[]> {
  const data = await fetchJson<{ destinations: Destination[] }>('/destinations');
  return data.destinations;
}

export async function getDestination(slug: string): Promise<DestinationWithTours | null> {
  try {
    const data = await fetchJson<{ destination: DestinationWithTours }>(
      `/destinations/${encodeURIComponent(slug)}`,
    );
    return data.destination;
  } catch {
    return null;
  }
}
