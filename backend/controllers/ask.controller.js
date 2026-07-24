import { generateQueryEmbedding } from '../services/embedding.service.js';
import { compressContext, retrieveDocuments } from '../services/retrieval.service.js';
import { answerFromDocuments } from '../services/answer.service.js';
import { saveConversation } from '../services/history.service.js';

export async function askController(req, res, next) {
  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';

  if (!question) {
    return res.status(400).json({ success: false, message: 'Question is required.' });
  }

  try {
    const questionEmbedding = await generateQueryEmbedding(question);
    const results = compressContext(await retrieveDocuments(questionEmbedding, req.user.id));
    const answer = await answerFromDocuments(question, results);

    const sources = results.map(({ metadata, distance }) => ({ ...metadata, distance }));
    await saveConversation({ userId: req.user.id, question, answer, sources });
    return res.json({
      success: true,
      question,
      answer,
      sources,
    });
  } catch (error) {
    return next(error);
  }
}
