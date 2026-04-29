import { Router } from 'express';
import authRoutes from './auth.routes';
import tourRoutes from './tour.routes';
import destinationRoutes from './destination.routes';
import bookingRoutes from './booking.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

router.use('/auth', authRoutes);
router.use('/tours', tourRoutes);
router.use('/destinations', destinationRoutes);
router.use('/bookings', bookingRoutes);

export default router;
