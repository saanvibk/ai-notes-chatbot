import { Router } from 'express';
import { uploadPdfController } from '../controllers/upload.controller.js';
import { uploadPdf } from '../utils/upload.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, uploadPdf.array('files', 10), uploadPdfController);

export default router;
