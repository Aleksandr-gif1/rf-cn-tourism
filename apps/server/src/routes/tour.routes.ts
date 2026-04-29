import { Router } from 'express';
import * as tourController from '../controllers/tour.controller';

const router = Router();

router.get('/', tourController.list);
router.get('/:slug', tourController.getBySlug);

export default router;
