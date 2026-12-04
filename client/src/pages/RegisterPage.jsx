import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api.js';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  function update(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); }

  async function submit(event) {
    event.preventDefault(); setError(''); setSubmitting(true);
    try {
      const result = await register(form);
      localStorage.setItem('access_token', result.access_token);
      if (result.user) localStorage.setItem('currentUser', JSON.stringify(result.user));
      navigate('/', { replace: true });
    } catch (err) { setError(err.message || 'Unable to create your account.'); }
    finally { setSubmitting(false); }
  }

  return <div className="form-page"><form className="account-form" onSubmit={submit}>
    <span className="eyebrow">JOIN THE COMMUNITY</span><h1>Create an account</h1><p>Save your reading list and book library spaces.</p>
    {error && <p className="form-error" role="alert">{error}</p>}
    <label>Full name<input name="name" autoComplete="name" value={form.name} onChange={update} required /></label>
    <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={update} required /></label>
    <label>Password<input name="password" type="password" autoComplete="new-password" value={form.password} onChange={update} minLength="8" required /></label>
    <small className="field-hint">Use at least 8 characters.</small>
    <button className="primary-button form-submit" disabled={submitting}>{submitting ? 'Creating account…' : 'Register'}</button>
    <p className="form-footnote">Already registered? <Link to="/login">Log in</Link></p>
  </form></div>;
}
