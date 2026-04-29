import { Router } from 'express';
import * as destinationController from '../controllers/destination.controller';

const router = Router();

router.get('/', destinationController.list);
router.get('/:slug', destinationController.getBySlug);

export default router;
