import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { login } from '../services/api.js';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  function update(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); }

  async function submit(event) {
    event.preventDefault(); setError(''); setSubmitting(true);
    try {
      const result = await login(form);
      localStorage.setItem('access_token', result.access_token);
      if (result.user) localStorage.setItem('currentUser', JSON.stringify(result.user));
      // The guest reading list remains in localStorage after login.
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) { setError(err.message || 'Unable to log in.'); }
    finally { setSubmitting(false); }
  }

  return <div className="form-page"><form className="account-form" onSubmit={submit}>
    <span className="eyebrow">WELCOME BACK</span><h1>Log in</h1><p>Sign in to continue to your library.</p>
    {error && <p className="form-error" role="alert">{error}</p>}
    <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={update} required /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" value={form.password} onChange={update} minLength="8" required /></label>
    <button className="primary-button form-submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Log in'}</button>
    <p className="form-footnote">New to Open Shelf? <Link to="/register">Create an account</Link></p>
  </form></div>;
}
