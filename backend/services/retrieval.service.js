import { searchDocuments } from './vectorDatabase.service.js';

const TOP_K = Number(process.env.RAG_TOP_K || 5);
const CANDIDATE_K = Number(process.env.RAG_CANDIDATE_K || 15);
const MAX_DISTANCE = Number(process.env.RAG_MAX_DISTANCE || 0.75);

// Chroma distances are lower for more similar results. This pass favors relevant
// candidates while avoiding a response dominated by one filename.
export async function retrieveDocuments(queryEmbedding, userId) {
  const candidates = await searchDocuments(queryEmbedding, CANDIDATE_K, userId);
  const relevant = candidates.filter((item) => item.distance == null || item.distance <= MAX_DISTANCE);
  const selected = [];
  const seenFiles = new Set();

  for (const item of relevant) {
    const filename = item.metadata.filename || 'unknown';
    if (!seenFiles.has(filename) || selected.length >= TOP_K - 1) {
      selected.push(item);
      seenFiles.add(filename);
    }
    if (selected.length === TOP_K) break;
  }

  return selected;
}

export function compressContext(results, maxCharacters = 1400) {
  return results.map((result) => ({
    ...result,
    chunk: result.chunk.length > maxCharacters ? `${result.chunk.slice(0, maxCharacters)}…` : result.chunk,
  }));
}
