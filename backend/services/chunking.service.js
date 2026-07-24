import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
  separators: ['\n\n', '\n', '. ', ' ', ''],
});

export async function createDocumentChunks({ text, filename, page = 1 }) {
  const chunks = await splitter.createDocuments([text]);

  return chunks.map((document, index) => ({
    chunk: document.pageContent,
    metadata: {
      filename,
      page,
      chunkId: index,
    },
  }));
}
