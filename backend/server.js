// Application entry point. Feature routes will be added in later steps.
import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import uploadRoutes from './routes/upload.routes.js';
import askRoutes from './routes/ask.routes.js';
import historyRoutes from './routes/history.routes.js';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes.js';
import studyFeatureRoutes from './routes/studyFeatures.routes.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(helmet());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: 'draft-7', legacyHeaders: false }));
app.use(express.json());
app.use('/upload', uploadRoutes);
app.use('/ask', askRoutes);
app.use('/history', historyRoutes);
app.use('/auth', authRoutes);
app.use('/study', studyFeatureRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use((error, _req, res, _next) => {
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ success: false, message: 'PDF must be 10 MB or smaller.' });
  }
  return res.status(400).json({ success: false, message: error.message || 'Upload failed.' });
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI).then(() => console.log('Connected to MongoDB')).catch((error) => console.error('MongoDB connection failed:', error.message));
} else {
  console.warn('MONGODB_URI is not configured; chat history will be unavailable.');
}

app.listen(port, () => console.log(`Backend listening on port ${port}`));
