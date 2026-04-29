import type { Direction, Prisma } from '@prisma/client';
import { prisma } from '../config/db';
import { notFound } from '../utils/http';

export interface ListToursFilter {
  direction?: Direction;
  minPrice?: number;
  maxPrice?: number;
  minDays?: number;
  maxDays?: number;
  featured?: boolean;
  q?: string;
}

const tourSelect = {
  id: true,
  slug: true,
  title: true,
  subtitle: true,
  summary: true,
  description: true,
  direction: true,
  durationDays: true,
  priceRub: true,
  heroImage: true,
  featured: true,
  highlights: true,
  itinerary: true,
  includes: true,
  excludes: true,
  destinations: {
    select: {
      id: true,
      slug: true,
      name: true,
      country: true,
    },
  },
  images: {
    select: { id: true, url: true, alt: true, order: true },
    orderBy: { order: 'asc' as const },
  },
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.TourSelect;

export async function list(filter: ListToursFilter = {}) {
  const where: Prisma.TourWhereInput = {};

  if (filter.direction) where.direction = filter.direction;
  if (filter.featured !== undefined) where.featured = filter.featured;
  if (filter.minPrice !== undefined) where.priceRub = { ...(where.priceRub as object), gte: filter.minPrice };
  if (filter.maxPrice !== undefined) where.priceRub = { ...(where.priceRub as object), lte: filter.maxPrice };
  if (filter.minDays !== undefined) where.durationDays = { ...(where.durationDays as object), gte: filter.minDays };
  if (filter.maxDays !== undefined) where.durationDays = { ...(where.durationDays as object), lte: filter.maxDays };
  if (filter.q && filter.q.trim()) {
    const term = filter.q.trim();
    where.OR = [
      { title: { contains: term, mode: 'insensitive' } },
      { subtitle: { contains: term, mode: 'insensitive' } },
      { summary: { contains: term, mode: 'insensitive' } },
    ];
  }

  return prisma.tour.findMany({
    where,
    orderBy: [{ featured: 'desc' }, { priceRub: 'asc' }, { createdAt: 'desc' }],
    select: tourSelect,
  });
}

export async function getBySlug(slug: string) {
  const tour = await prisma.tour.findUnique({ where: { slug }, select: tourSelect });
  if (!tour) throw notFound('Тур не найден');
  return tour;
}

export type PublicTour = Awaited<ReturnType<typeof getBySlug>>;
