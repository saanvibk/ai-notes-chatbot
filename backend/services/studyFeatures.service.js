const prompts = {
  summary: 'Create a concise study summary with headings and bullet points.',
  flashcards: 'Create 10 flashcards as a JSON array with "question" and "answer" fields.',
  quiz: 'Create 10 multiple-choice quiz questions as a JSON array with "question", "options", and "answer" fields.',
  importantQuestions: 'List the 10 most important exam-style questions and briefly explain why each matters.',
  topics: 'Extract the key topics as a JSON array of topic names with a one-sentence explanation for each.',
  studyPlanner: 'Create a practical 7-day study plan based only on this content.',
  exportNotes: 'Rewrite this content as clean, well-structured Markdown notes suitable for export.',
};

export async function generateStudyFeature(type, content) {
  if (!prompts[type]) throw new Error(`Unsupported study feature: ${type}`);
  const response = await fetch(`${process.env.OLLAMA_URL || 'http://localhost:11434'}/api/chat`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: process.env.OLLAMA_MODEL || 'llama3.2:3b', messages: [{ role: 'user', content: `${prompts[type]}\n\nUse ONLY this uploaded-document content:\n${content}` }], stream: false }),
  });
  if (!response.ok) throw new Error(`Ollama request failed (${response.status}). Is Ollama running?`);
  const data = await response.json();
  return data.message?.content || '';
}
