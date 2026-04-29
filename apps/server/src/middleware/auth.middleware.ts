import type { NextFunction, Response } from 'express';
import { env } from '../config/env';
import type { AuthedRequest } from '../types';
import { verifyToken } from '../utils/jwt';
import { unauthorized } from '../utils/http';

export function authMiddleware(req: AuthedRequest, _res: Response, next: NextFunction): void {
  try {
    const token = req.cookies?.[env.COOKIE_NAME];
    if (!token || typeof token !== 'string') {
      throw unauthorized('Требуется авторизация');
    }
    req.user = verifyToken(token);
    next();
  } catch (err) {
    if (err instanceof Error && err.name === 'HttpError') {
      next(err);
      return;
    }
    next(unauthorized('Сессия недействительна или истекла'));
  }
}
