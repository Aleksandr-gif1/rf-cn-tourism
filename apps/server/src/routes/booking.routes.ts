import { Router } from 'express';
import * as bookingController from '../controllers/booking.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

// Public: submit a booking request.
router.post('/', bookingController.create);

// Admin-only: list + update status.
router.get('/', authMiddleware, requireRole('ADMIN'), bookingController.list);
router.patch('/:id/status', authMiddleware, requireRole('ADMIN'), bookingController.updateStatus);

export default router;
