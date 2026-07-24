import { Router } from 'express';
import { askController } from '../controllers/ask.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, askController);

export default router;
