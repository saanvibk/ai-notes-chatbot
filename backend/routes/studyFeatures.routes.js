import { Router } from 'express';
import { studyFeatureController } from '../controllers/studyFeatures.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.post('/:type', requireAuth, studyFeatureController);
export default router;
