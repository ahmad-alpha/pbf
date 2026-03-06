'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!email || !password) {
        setError('Email and password are required');
        setLoading(false);
        return;
      }

      // Login with email and password
      await login(email, password);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section">
      <div className="container-custom" style={{ maxWidth: 420, paddingTop: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 6 }}>Login</h1>
          <p style={{ color: 'var(--pbf-gray)' }}>Sign in to your Pakistan Badminton Federation account</p>
        </div>

        <form onSubmit={handleSubmit} className="card">
          {error && <div style={{ backgroundColor: '#fee', color: '#c33', padding: 12, borderRadius: 8, marginBottom: 12 }}>{error}</div>}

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
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter your password" 
              style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid #ddd' }} 
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: 12 }} disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
            <div style={{ flex: 1, height: 1, backgroundColor: '#eee' }}></div>
            <div style={{ color: 'var(--pbf-gray)', fontSize: '0.9rem' }}>OR</div>
            <div style={{ flex: 1, height: 1, backgroundColor: '#eee' }}></div>
          </div>

          <p style={{ textAlign: 'center', color: 'var(--pbf-gray)', marginTop: 12 }}>Don't have an account? <Link href="/auth/signup" style={{ color: 'var(--pbf-primary)', fontWeight: 700 }}>Sign up here</Link></p>
        </form>

        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <Link href="/" style={{ color: 'var(--pbf-primary)' }}>← Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
