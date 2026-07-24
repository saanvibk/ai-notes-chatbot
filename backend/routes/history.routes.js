import { Router } from 'express';
import { deleteHistoryController, getHistoryController } from '../controllers/history.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.get('/', requireAuth, getHistoryController);
router.delete('/', requireAuth, deleteHistoryController);
export default router;
