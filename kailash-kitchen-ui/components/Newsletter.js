'use client';
import { useState } from 'react';
import { subscribeNewsletter } from '@/lib/api';

export default function Newsletter() {
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || loading) return;
    setLoading(true);
    setError('');
    try {
      const res = await subscribeNewsletter(email.trim());
      setMessage(res.message || 'Subscribed to KAILASH updates!');
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not subscribe right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="newsletter-bar">
      <div className="container">
        <form
          className="newsletter-inner"
          aria-live="polite"
          onSubmit={handleSubmit}
        >
          {sent ? (
            <div>
              <h2 style={{ fontSize: 24 }}>{message || 'Thanks for subscribing!'}</h2>
              <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 14 }}>
                We&apos;ll send fresh harvest arrivals and recipe ideas to {email}.
              </p>
            </div>
          ) : (
            <>
              <div className="newsletter-left">
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#781A18"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <div>
                  <h2 style={{ fontSize: 23 }}>Get KAILASH updates</h2>
                  <p style={{ margin: '3px 0 0', color: 'var(--muted)', fontSize: 13.5 }}>
                    Subscribe for new arrivals, exclusive offers, and recipe ideas.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div className="newsletter-form">
                  <input
                    className="newsletter-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address"
                  />
                  <button
                    type="submit"
                    className="btn-crimson"
                    disabled={loading}
                  >
                    {loading ? 'Subscribing...' : 'Subscribe →'}
                  </button>
                </div>
                {error && (
                  <span style={{ color: '#B3261E', fontSize: 12.5 }}>{error}</span>
                )}
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
