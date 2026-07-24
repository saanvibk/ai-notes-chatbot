import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages, loading]);

  async function ask(event) {
    event.preventDefault();
    const value = question.trim();
    if (!value || loading) return;
    setQuestion('');
    setMessages((current) => [...current, { role: 'user', content: value }]);
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/ask`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: value }), headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Request failed.');
      setMessages((current) => [...current, { role: 'assistant', content: result.answer, sources: result.sources }]);
    } catch (error) {
      setMessages((current) => [...current, { role: 'assistant', content: error.message }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="chat-shell">
      <div className="messages" aria-live="polite">
        {!messages.length && <p className="empty-state">Ask a question about your uploaded notes.</p>}
        {messages.map((message, index) => (
          <article className={`message ${message.role}`} key={`${message.role}-${index}`}>
            <ReactMarkdown>{message.content}</ReactMarkdown>
            {message.sources?.length > 0 && <small>Sources: {message.sources.map((source) => `${source.filename}, p. ${source.page}`).join(' · ')}</small>}
          </article>
        ))}
        {loading && <article className="message assistant loading">Thinking…</article>}
        <div ref={endRef} />
      </div>
      <form className="question-form" onSubmit={ask}>
        <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about your documents…" aria-label="Question" />
        <button type="submit" disabled={loading || !question.trim()}>Send</button>
      </form>
    </section>
  );
}
