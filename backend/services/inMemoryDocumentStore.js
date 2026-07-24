const documents = [];

export function addEmbeddedDocuments(items) {
  documents.push(...items);
}

export function getEmbeddedDocuments() {
  return [...documents];
}

export function clearEmbeddedDocuments() {
  documents.length = 0;
}
