import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import PdfUploader from '../components/PdfUploader.jsx';
import ChatWindow from '../components/ChatWindow.jsx';
import AuthPanel from '../components/AuthPanel.jsx';
import './index.css';

function App() {
  return <main><h1>AI Notes Chatbot</h1><AuthPanel /><PdfUploader /><ChatWindow /></main>;
}

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>,
);
