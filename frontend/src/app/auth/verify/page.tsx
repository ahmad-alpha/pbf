'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function VerifyEmail() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const isSignup = searchParams.get('isSignup') === 'true';
  const { login, signup } = useAuth();
  
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [resending, setResending] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Verification failed');
        setLoading(false);
        return;
      }

      setSuccess('Email verified successfully! Signing you in...');
      
      // Sign in the user
      try {
        if (isSignup) {
          // For signup, create account and then sign in
          const name = email.split('@')[0];
          await signup(name, email, '', 'user');
        } else {
          // For login, just sign in
          await login(email, '');
        }
        setTimeout(() => {
          router.push('/');
        }, 1500);
      } catch (loginErr) {
        // Even if login fails, redirect to home page since email is verified
        console.log('Auto-login skipped, redirecting to home');
        setTimeout(() => {
          router.push('/');
        }, 1500);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setSuccess('');
    setResending(true);

    try {
      const response = await fetch('/api/auth/send-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, isSignup }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to resend code');
        setResending(false);
        return;
      }

      setSuccess('Verification code sent! Check your email.');
      setCode('');
    } catch (err) {
      setError('Failed to resend code. Please try again.');
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="section">
      <div className="container-custom" style={{ maxWidth: 420, paddingTop: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 6 }}>
            {isSignup ? 'Create Account' : 'Verify Email'}
          </h1>
          <p style={{ color: 'var(--pbf-gray)' }}>
            We've sent a verification code to <span style={{ fontWeight: 700, color: 'var(--pbf-primary-dark)' }}>{email}</span>
          </p>
        </div>

        <form onSubmit={handleVerify} className="card">
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Verification Code</label>
            <input
              id="code"
              type="text"
              placeholder="Enter 6-digit code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              required
              style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #ddd', textAlign: 'center', fontSize: '1.25rem', letterSpacing: '0.35rem' }}
              disabled={loading || resending}
            />
            <p style={{ fontSize: '0.85rem', color: 'var(--pbf-gray)', marginTop: 6 }}>Code expires in 10 minutes</p>
          </div>

          {error && (
            <div style={{ backgroundColor: '#fee', color: '#c33', padding: 12, borderRadius: 8, marginBottom: 12 }}>{error}</div>
          )}

          {success && (
            <div style={{ backgroundColor: '#efe', color: '#3c3', padding: 12, borderRadius: 8, marginBottom: 12 }}>{success}</div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: 12 }} disabled={!code || loading || resending}>
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
            <div style={{ flex: 1, height: 1, backgroundColor: '#eee' }}></div>
            <div style={{ color: 'var(--pbf-gray)', fontSize: '0.9rem' }}>OR</div>
            <div style={{ flex: 1, height: 1, backgroundColor: '#eee' }}></div>
          </div>

          <button
            onClick={handleResend}
            disabled={resending || loading}
            className="btn"
            style={{ width: '100%', background: 'transparent', border: '1px solid #ddd', color: 'var(--pbf-primary)', padding: '10px 12px' }}
          >
            {resending ? 'Sending...' : 'Resend Code'}
          </button>

          <p style={{ textAlign: 'center', color: 'var(--pbf-gray)', marginTop: 12 }}>
            Wrong email?{' '}
            <Link href={isSignup ? '/auth/signup' : '/auth/login'} style={{ color: 'var(--pbf-primary)', fontWeight: 700 }}>
              Go back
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
