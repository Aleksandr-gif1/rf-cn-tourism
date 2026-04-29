import type { NextFunction, Request, Response } from 'express';
import * as destinationService from '../services/destination.service';
import { badRequest } from '../utils/http';

export async function list(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const destinations = await destinationService.list();
    res.json({ destinations });
  } catch (err) {
    next(err);
  }
}

export async function getBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const slug = req.params.slug;
    if (!slug) throw badRequest('Не указан slug');
    const destination = await destinationService.getBySlug(slug);
    res.json({ destination });
  } catch (err) {
    next(err);
  }
}
