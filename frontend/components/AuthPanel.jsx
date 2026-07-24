import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AuthPanel() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  async function submit(event) {
    event.preventDefault();
    const response = await fetch(`${API_URL}/auth/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const result = await response.json();
    if (!response.ok) return setMessage(result.message || 'Authentication failed.');
    localStorage.setItem('token', result.token);
    setMessage(`Logged in as ${result.user.name}.`);
  }

  return <form className="auth-panel" onSubmit={submit}>
    <h2>{mode === 'login' ? 'Login' : 'Create account'}</h2>
    {mode === 'register' && <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
    <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
    <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
    <button type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
    <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Create account' : 'Use login'}</button>
    {message && <small role="status">{message}</small>}
  </form>;
}
