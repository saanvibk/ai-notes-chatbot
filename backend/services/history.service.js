import { Conversation } from '../models/conversation.model.js';

export function saveConversation(data) {
  if (Conversation.db.readyState !== 1) return null;
  return Conversation.create(data);
}

export function getConversations(userId) {
  if (Conversation.db.readyState !== 1) return [];
  return Conversation.find({ userId }).sort({ timestamp: -1 }).lean();
}

export function deleteConversations(userId) {
  if (Conversation.db.readyState !== 1) return { deletedCount: 0 };
  return Conversation.deleteMany({ userId });
}
