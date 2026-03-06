'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);

    try {
      if (!email) {
        setError('Email is required');
        setLoading(false);
        return;
      }

      // Send verification code for signup
      const response = await fetch('/api/auth/send-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, isSignup: true }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to send verification code');
        setLoading(false);
        return;
      }

      if (!data.isNewAccount) {
        setError('An account with this email already exists. Please sign in instead.');
        setLoading(false);
        return;
      }

      setInfo('Verification code sent! Check your email.');
      // Redirect to verification page with signup flag
      setTimeout(() => {
        router.push(`/auth/verify?email=${encodeURIComponent(email)}&isSignup=true`);
      }, 1500);
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section">
      <div className="container-custom" style={{ maxWidth: 420, paddingTop: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 6 }}>Create Account</h1>
          <p style={{ color: 'var(--pbf-gray)' }}>Join Pakistan Badminton Federation</p>
        </div>

        <form onSubmit={handleSubmit} className="card">
          {error && (
            <div style={{ backgroundColor: '#fee', color: '#c33', padding: 12, borderRadius: 8, marginBottom: 12 }}>
              {error}
            </div>
          )}

          {info && (
            <div style={{ backgroundColor: '#efe', color: '#3c3', padding: 12, borderRadius: 8, marginBottom: 12 }}>
              {info}
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #ddd' }}
            />
            <p style={{ fontSize: '0.85rem', color: 'var(--pbf-gray)', marginTop: 6 }}>
              We'll send you a verification code to confirm your email
            </p>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginBottom: 12 }}
            disabled={loading}
          >
            {loading ? 'Sending Code...' : 'Continue with Email'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
            <div style={{ flex: 1, height: 1, backgroundColor: '#eee' }}></div>
            <div style={{ color: 'var(--pbf-gray)', fontSize: '0.9rem' }}>OR</div>
            <div style={{ flex: 1, height: 1, backgroundColor: '#eee' }}></div>
          </div>

          <p style={{ textAlign: 'center', color: 'var(--pbf-gray)', marginTop: 12 }}>
            Already have an account?{' '}
            <Link href="/auth/login" style={{ color: 'var(--pbf-primary)', fontWeight: 700 }}>
              Sign in here
            </Link>
          </p>
        </form>

        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <Link href="/" style={{ color: 'var(--pbf-primary)' }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
