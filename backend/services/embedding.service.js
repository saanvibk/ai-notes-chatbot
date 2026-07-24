import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';

let embeddingModel;

function getEmbeddingModel() {
  if (!embeddingModel) {
    if (!process.env.GOOGLE_API_KEY) {
      throw new Error('GOOGLE_API_KEY is not configured.');
    }
    embeddingModel = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GOOGLE_API_KEY,
      model: 'gemini-embedding-001',
    });
  }
  return embeddingModel;
}

export async function generateEmbeddings(chunks) {
  const texts = chunks.map(({ chunk }) => chunk);
  const vectors = await getEmbeddingModel().embedDocuments(texts);

  return chunks.map((item, index) => ({
    ...item,
    embedding: vectors[index],
  }));
}

export async function generateQueryEmbedding(question) {
  return getEmbeddingModel().embedQuery(question);
}
