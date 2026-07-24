import { ChromaClient } from 'chromadb';

const collectionName = process.env.CHROMA_COLLECTION || 'ai-notes-documents';
let collectionPromise;

async function getCollection() {
  if (!collectionPromise) {
    const client = new ChromaClient({
      path: process.env.CHROMA_URL || 'http://localhost:8000',
    });
    collectionPromise = client.getOrCreateCollection({ name: collectionName });
  }
  return collectionPromise;
}

export async function saveDocuments(documents) {
  if (!documents.length) return { count: 0 };

  const collection = await getCollection();
  await collection.add({
    ids: documents.map(({ metadata }, index) => `${metadata.filename}-${metadata.chunkId}-${Date.now()}-${index}`),
    embeddings: documents.map(({ embedding }) => embedding),
    documents: documents.map(({ chunk }) => chunk),
    metadatas: documents.map(({ metadata }) => metadata),
  });

  return { count: documents.length };
}

export async function searchDocuments(queryEmbedding, topK = 5, userId) {
  const collection = await getCollection();
  const result = await collection.query({
    queryEmbeddings: [queryEmbedding],
    nResults: topK,
    ...(userId ? { where: { userId } } : {}),
  });

  return (result.documents?.[0] || []).map((chunk, index) => ({
    chunk,
    metadata: result.metadatas?.[0]?.[index] || {},
    distance: result.distances?.[0]?.[index],
  }));
}
