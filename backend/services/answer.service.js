export async function answerFromDocuments(question, results) {
  const context = results.map((result, index) => {
    const source = `${result.metadata.filename || 'Unknown file'}, page ${result.metadata.page || 'unknown'}`;
    return `[Context ${index + 1} | Source: ${source}]\n${result.chunk}`;
  }).join('\n\n');

  const prompt = `You answer questions about uploaded documents.\n\nAnswer ONLY from the provided context. If the information is not available, reply exactly: "I couldn't find that in the uploaded documents." Do not use outside knowledge. Include source citations in the format [filename, page X].\n\nContext:\n${context || '(No relevant context found.)'}\n\nQuestion: ${question}`;
  const response = await fetch(`${process.env.OLLAMA_URL || 'http://localhost:11434'}/api/chat`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: process.env.OLLAMA_MODEL || 'llama3.2:3b', messages: [{ role: 'user', content: prompt }], stream: false }),
  });
  if (!response.ok) throw new Error(`Ollama request failed (${response.status}). Is Ollama running?`);
  const data = await response.json();
  return data.message?.content || 'I could not generate an answer.';
}
