import { generateStudyFeature } from '../services/studyFeatures.service.js';

export async function studyFeatureController(req, res, next) {
  const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
  if (!content) return res.status(400).json({ success: false, message: 'Document content is required.' });
  try { return res.json({ success: true, type: req.params.type, result: await generateStudyFeature(req.params.type, content) }); } catch (error) { return next(error); }
}
