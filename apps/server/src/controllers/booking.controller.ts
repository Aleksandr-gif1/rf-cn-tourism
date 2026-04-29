import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import * as bookingService from '../services/booking.service';
import { badRequest } from '../utils/http';

const createSchema = z.object({
  name: z.string().min(2, 'Укажите имя').max(120),
  phone: z
    .string()
    .min(5, 'Укажите телефон')
    .max(40)
    .regex(/^[\d+()\-\s]+$/, 'Неверный формат телефона'),
  email: z.string().email('Неверный email'),
  people: z.coerce.number().int().min(1).max(50).default(1),
  comment: z.string().max(1000).optional(),
  tourSlug: z.string().max(200).optional(),
});

const listQuerySchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'CONFIRMED', 'CANCELLED']).optional(),
});

const updateStatusSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'CONFIRMED', 'CANCELLED']),
});

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = createSchema.parse(req.body);
    const booking = await bookingService.create(body);
    res.status(201).json({ booking });
  } catch (err) {
    next(err);
  }
}

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { status } = listQuerySchema.parse(req.query);
    const bookings = await bookingService.list(status);
    res.json({ bookings });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { status } = updateStatusSchema.parse(req.body);
    const id = req.params.id;
    if (!id) throw badRequest('Не указан id');
    const booking = await bookingService.updateStatus(id, status);
    res.json({ booking });
  } catch (err) {
    next(err);
  }
}
