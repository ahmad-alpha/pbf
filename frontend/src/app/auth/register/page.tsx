'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    role: 'player',
    specialization: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Prefill from query params if coming from external login
  useEffect(() => {
    const emailParam = searchParams.get('email');
    const nameParam = searchParams.get('name');
    if (emailParam || nameParam) {
      setFormData((prev) => ({
        ...prev,
        email: emailParam || '',
        name: nameParam || '',
      }));
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('Name, email, and password are required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await signup(formData.name, formData.email, formData.password, formData.role);
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f9f7f4', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '550px', margin: '0 auto', paddingTop: '1.5rem' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', color: '#1a1a1a', marginBottom: '0.5rem', fontWeight: 700 }}>
            Register with PBF
          </h1>
          <p style={{ color: '#666', marginBottom: '0.5rem' }}>
            Join the Pakistan Badminton Federation
          </p>
          <p style={{ color: '#999', fontSize: '0.9rem' }}>
            Already have an account?{' '}
            <Link href="/auth/login" style={{ color: '#d85b4f', textDecoration: 'none', fontWeight: 600 }}>
              Sign in here
            </Link>
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}>
          {error && (
            <div style={{
              backgroundColor: '#fee',
              color: '#c33',
              padding: '0.75rem',
              borderRadius: '6px',
              marginBottom: '1.5rem',
              fontSize: '0.9rem',
            }}>
              {error}
            </div>
          )}

          {/* Full Name */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
              }}
              placeholder="Your full name"
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
              }}
              placeholder="you@example.com"
            />
          </div>

          {/* Phone */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
              }}
              placeholder="+92 300 1234567"
            />
          </div>

          {/* City */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              City
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
              }}
              placeholder="Karachi, Lahore, etc."
            />
          </div>

          {/* Address */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
                minHeight: '80px',
                fontFamily: 'inherit',
              }}
              placeholder="Street address"
            />
          </div>

          {/* Role */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              I am a... *
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
                cursor: 'pointer',
              }}
            >
              <option value="player">Player</option>
              <option value="coach">Coach</option>
              <option value="user">Fan / Enthusiast</option>
            </select>
          </div>

          {/* Specialization (for coaches) */}
          {formData.role === 'coach' && (
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{
                display: 'block',
                fontSize: '0.95rem',
                fontWeight: 600,
                marginBottom: '0.5rem',
                color: '#1a1a1a',
              }}>
                Specialization
              </label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: '6px',
                  border: '1px solid #ddd',
                  fontSize: '0.95rem',
                  boxSizing: 'border-box',
                }}
                placeholder="e.g., Singles, Doubles, Youth Training"
              />
            </div>
          )}

          {/* Password */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Password *
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
              }}
              placeholder="Create a strong password (min. 6 characters)"
            />
          </div>

          {/* Confirm Password */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Confirm Password *
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
              }}
              placeholder="Confirm your password"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: loading ? '#999' : '#d85b4f',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 600,
              fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.3s',
              marginBottom: '1rem',
            }}
            onMouseEnter={(e) => {
              if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#c24a3e';
            }}
            onMouseLeave={(e) => {
              if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#d85b4f';
            }}
          >
            {loading ? 'Registering...' : 'Create Account'}
          </button>

          {/* Divider */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            margin: '1.5rem 0',
          }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
            <span style={{ color: '#999', fontSize: '0.85rem' }}>OR</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#ddd' }}></div>
          </div>

          {/* Login Link */}
          <p style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
            Already registered?{' '}
            <Link
              href="/auth/login"
              style={{
                color: '#d85b4f',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              Sign in here
            </Link>
          </p>
        </form>

        {/* Back to Home */}
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <Link
            href="/"
            style={{
              color: '#d85b4f',
              textDecoration: 'none',
              fontSize: '0.9rem',
            }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
