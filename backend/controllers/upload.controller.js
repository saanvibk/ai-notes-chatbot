import { extractPdfText } from '../services/pdfExtraction.service.js';
import { createDocumentChunks } from '../services/chunking.service.js';
import { generateEmbeddings } from '../services/embedding.service.js';
import { addEmbeddedDocuments } from '../services/inMemoryDocumentStore.js';
import { saveDocuments } from '../services/vectorDatabase.service.js';

export async function uploadPdfController(req, res, next) {
  if (!req.files?.length) return res.status(400).json({ success: false, message: 'Please upload at least one PDF file.' });

  try {
    const files = [];
    const embeddedChunks = [];
    for (const file of req.files) {
      const extraction = await extractPdfText(file.path);
      const chunks = await createDocumentChunks({ text: extraction.text, filename: file.originalname, page: 1 });
      console.log(`Created ${chunks.length} chunks for ${file.originalname}`);
      chunks.forEach(({ chunk, metadata }) => console.log({ ...metadata, chunk }));
      embeddedChunks.push(...await generateEmbeddings(chunks));
      files.push({ filename: file.originalname, storedFilename: file.filename, size: file.size, pageCount: extraction.pageCount, text: extraction.text, chunkCount: chunks.length });
    }

    const userChunks = embeddedChunks.map((item) => ({ ...item, metadata: { ...item.metadata, userId: req.user.id } }));
    addEmbeddedDocuments(userChunks);
    const vectorResult = await saveDocuments(userChunks);
    return res.status(201).json({ success: true, message: `${files.length} PDF(s) uploaded and processed successfully.`, files, storedInVectorDatabase: vectorResult.count });
  } catch (error) {
    return next(error);
  }
}
