import { useRef, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function PdfUploader() {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');

  function upload(file) {
    if (!file || file.type !== 'application/pdf') {
      setMessage('Please choose a PDF file.');
      return;
    }

    const formData = new FormData();
    formData.append('files', file);
    const request = new XMLHttpRequest();
    request.open('POST', `${API_URL}/upload`);
    const token = localStorage.getItem('token');
    if (token) request.setRequestHeader('Authorization', `Bearer ${token}`);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) setProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      const result = JSON.parse(request.responseText || '{}');
      setMessage(request.status >= 200 && request.status < 300 ? result.message : result.message || 'Upload failed.');
      if (request.status >= 200 && request.status < 300) setProgress(100);
    };
    request.onerror = () => setMessage('Could not connect to the server.');
    request.send(formData);
  }

  return (
    <section
      onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => { event.preventDefault(); setDragging(false); Array.from(event.dataTransfer.files).forEach(upload); }}
      onClick={() => inputRef.current?.click()}
      style={{ border: `2px dashed ${dragging ? '#2563eb' : '#94a3b8'}`, padding: '2rem', textAlign: 'center', cursor: 'pointer' }}
    >
      <input ref={inputRef} type="file" accept="application/pdf,.pdf" multiple hidden onChange={(event) => Array.from(event.target.files).forEach(upload)} />
      <p>Drag and drop PDFs here, or click to browse.</p>
      {progress > 0 && <progress value={progress} max="100">{progress}%</progress>}
      {progress > 0 && <p>{progress}%</p>}
      {message && <p role="status">{message}</p>}
    </section>
  );
}
