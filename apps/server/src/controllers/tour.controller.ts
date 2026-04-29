import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import * as tourService from '../services/tour.service';
import { badRequest } from '../utils/http';

const listQuerySchema = z.object({
  direction: z.enum(['RU_TO_CN', 'CN_TO_RU']).optional(),
  minPrice: z.coerce.number().int().min(0).optional(),
  maxPrice: z.coerce.number().int().min(0).optional(),
  minDays: z.coerce.number().int().min(1).optional(),
  maxDays: z.coerce.number().int().min(1).optional(),
  featured: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
  q: z.string().max(200).optional(),
});

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const filter = listQuerySchema.parse(req.query);
    const tours = await tourService.list(filter);
    res.json({ tours });
  } catch (err) {
    next(err);
  }
}

export async function getBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const slug = req.params.slug;
    if (!slug) throw badRequest('Не указан slug');
    const tour = await tourService.getBySlug(slug);
    res.json({ tour });
  } catch (err) {
    next(err);
  }
}
