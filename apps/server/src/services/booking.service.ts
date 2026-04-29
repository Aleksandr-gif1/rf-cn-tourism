import type { BookingStatus, Prisma } from '@prisma/client';
import { prisma } from '../config/db';
import { badRequest, notFound } from '../utils/http';

export interface CreateBookingInput {
  name: string;
  phone: string;
  email: string;
  people: number;
  comment?: string;
  tourSlug?: string;
}

export async function create(input: CreateBookingInput) {
  let tourId: string | null = null;
  if (input.tourSlug) {
    const tour = await prisma.tour.findUnique({
      where: { slug: input.tourSlug },
      select: { id: true },
    });
    if (!tour) throw badRequest('Тур не найден');
    tourId = tour.id;
  }

  return prisma.booking.create({
    data: {
      name: input.name.trim(),
      phone: input.phone.trim(),
      email: input.email.toLowerCase().trim(),
      people: input.people,
      comment: input.comment?.trim() || null,
      tourId,
    },
    select: { id: true, createdAt: true },
  });
}

export async function list(status?: BookingStatus) {
  const where: Prisma.BookingWhereInput = {};
  if (status) where.status = status;

  return prisma.booking.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      phone: true,
      email: true,
      people: true,
      comment: true,
      status: true,
      createdAt: true,
      tour: { select: { id: true, slug: true, title: true } },
    },
  });
}

export async function updateStatus(id: string, status: BookingStatus) {
  try {
    return await prisma.booking.update({
      where: { id },
      data: { status },
      select: { id: true, status: true },
    });
  } catch {
    throw notFound('Заявка не найдена');
  }
}
