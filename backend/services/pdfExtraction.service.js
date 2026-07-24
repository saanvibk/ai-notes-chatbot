import fs from 'node:fs/promises';
import pdfParse from 'pdf-parse';

/**
 * Reads a saved PDF and extracts its text without creating embeddings.
 */
export async function extractPdfText(filePath) {
  const pdfBuffer = await fs.readFile(filePath);
  const parsedPdf = await pdfParse(pdfBuffer);

  return {
    text: parsedPdf.text.trim(),
    pageCount: parsedPdf.numpages,
  };
}
