import type { NextFunction, Response } from 'express';
import type { AuthedRequest } from '../types';
import { forbidden, unauthorized } from '../utils/http';

type Role = 'USER' | 'ADMIN';

/**
 * Guards a route so only users with one of the allowed roles can access it.
 * Future-ready: used once RBAC is needed beyond the default USER role.
 */
export function requireRole(...roles: Role[]) {
  return (req: AuthedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(unauthorized());
      return;
    }
    if (!roles.includes(req.user.role)) {
      next(forbidden('Недостаточно прав'));
      return;
    }
    next();
  };
}
