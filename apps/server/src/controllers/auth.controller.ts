import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import * as authService from '../services/auth.service';
import { clearAuthCookie, setAuthCookie } from '../utils/cookies';
import type { AuthedRequest } from '../types';
import { unauthorized } from '../utils/http';

const loginSchema = z.object({
  email: z.string().email('Неверный email'),
  password: z.string().min(1, 'Введите пароль'),
});

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = loginSchema.parse(req.body);
    const { user, token } = await authService.login(body);
    setAuthCookie(res, token);
    res.json({ user });
  } catch (err) {
    next(err);
  }
}

export async function logout(_req: Request, res: Response): Promise<void> {
  clearAuthCookie(res);
  res.status(204).end();
}

export async function me(req: AuthedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw unauthorized();
    const user = await authService.getById(req.user.sub);
    if (!user) throw unauthorized();
    res.json({ user });
  } catch (err) {
    next(err);
  }
}
