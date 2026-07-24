import { deleteConversations, getConversations } from '../services/history.service.js';

export async function getHistoryController(_req, res, next) {
  try { return res.json({ success: true, history: await getConversations(req.user.id) }); } catch (error) { return next(error); }
}

export async function deleteHistoryController(_req, res, next) {
  try { await deleteConversations(req.user.id); return res.json({ success: true, message: 'Chat history deleted.' }); } catch (error) { return next(error); }
}
