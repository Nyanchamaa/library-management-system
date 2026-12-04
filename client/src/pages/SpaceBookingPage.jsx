import { useState } from 'react';
import { createSpaceBooking } from '../services/api.js';

const spaces = ['Quiet Study Room', 'Group Study Room', 'Computer Lab'];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({ space: '', date: '', startTime: '', endTime: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  function update(event) { setForm((current) => ({ ...current, [event.target.name]: event.target.value })); }

  async function submit(event) {
    event.preventDefault(); setMessage(''); setError('');
    if (form.endTime <= form.startTime) { setError('End time must be later than start time.'); return; }
    setSubmitting(true);
    try {
      await createSpaceBooking(form);
      setMessage('Your space booking request was submitted.');
      setForm({ space: '', date: '', startTime: '', endTime: '' });
    } catch (err) { setError(err.message || 'Could not submit the booking.'); }
    finally { setSubmitting(false); }
  }

  return <div className="form-page"><form className="account-form booking-form" onSubmit={submit}>
    <span className="eyebrow">MAKE SOME ROOM TO FOCUS</span><h1>Book a library space</h1>
    <p>Choose a space and the time you would like to use it.</p>
    {message && <p className="form-success" role="status">{message}</p>}
    {error && <p className="form-error" role="alert">{error}</p>}
    <label>Library space<select name="space" value={form.space} onChange={update} required><option value="">Choose a space</option>{spaces.map((space) => <option key={space} value={space}>{space}</option>)}</select></label>
    <label>Date<input name="date" type="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={update} required /></label>
    <div className="time-fields">
      <label>Start time<input name="startTime" type="time" value={form.startTime} onChange={update} required /></label>
      <label>End time<input name="endTime" type="time" value={form.endTime} onChange={update} required /></label>
    </div>
    <button className="primary-button form-submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit booking request'}</button>
    <small className="field-hint">Booking submission requires the backend POST /spaces/bookings endpoint.</small>
  </form></div>;
}
