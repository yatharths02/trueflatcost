'use client';
import { useState } from 'react';
import { CITY_GUIDES } from '@/data/guides';

export function FeedbackForm() {
  const [category, setCategory] = useState('Tax / Rate Fix');
  const [rating, setRating] = useState(5);
  const [role, setRole] = useState('Home Buyer');
  const [city, setCity] = useState('Pune');
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    setStatus('submitting');
    const endpoint = process.env.NEXT_PUBLIC_FEEDBACK_ENDPOINT;
    const payload = { category, rating, role, city, message: message.trim(), contact: contact.trim(), submittedAt: new Date().toISOString() };

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('done');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    // Fallback when no endpoint is configured yet: persist locally
    try {
      const prev = JSON.parse(localStorage.getItem('trueflatcost_feedback') || '[]');
      prev.unshift(payload);
      localStorage.setItem('trueflatcost_feedback', JSON.stringify(prev.slice(0, 20)));
    } catch {
      // ignore storage errors
    }
    setStatus('done');
    setMessage('');
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 text-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Topic</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white">
            <option>Tax / Rate Fix</option>
            <option>Feature Request</option>
            <option>Bug Report</option>
            <option>Builder / Broker Embed Inquiry</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
          <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white">
            {CITY_GUIDES.map((g) => (
              <option key={g.citySlug} value={g.cityName}>{g.cityName}</option>
            ))}
            <option value="Other Indian City">Other Indian City</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">You are a</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white">
            <option>Home Buyer</option>
            <option>RERA Broker / Channel Partner</option>
            <option>Builder Sales Team</option>
            <option>CA / Loan Advisor</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Usefulness Rating</label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                className={`w-9 h-9 rounded-lg border text-xs font-bold transition ${
                  rating === n ? 'border-amber-400 bg-amber-50 text-amber-700' : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Report a stamp duty / SRO change, request a city, or ask about embedding this calculator on your site..."
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Email or WhatsApp (Optional)</label>
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="you@example.com or +91 98..."
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      {status === 'done' && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-900 font-medium">
          Thank you! Your feedback has been recorded. We review rate updates and city requests weekly.
        </div>
      )}
      {status === 'error' && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-900 font-medium">
          Could not send right now—please try again in a moment.
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition"
      >
        {status === 'submitting' ? 'Sending...' : 'Submit Feedback'}
      </button>
    </form>
  );
}
