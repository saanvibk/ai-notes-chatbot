import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  question: { type: String, required: true },
  answer: { type: String, required: true },
  sources: { type: [mongoose.Schema.Types.Mixed], default: [] },
  timestamp: { type: Date, default: Date.now },
});

export const Conversation = mongoose.model('Conversation', conversationSchema);
