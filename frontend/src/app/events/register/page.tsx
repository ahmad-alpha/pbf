'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { mockEvents } from '@/lib/mockData';
import { useAuth } from '@/context/AuthContext';

export default function RegisterEventPage() {
  const [eventId, setEventId] = useState<string>('');
  const [event, setEvent] = useState<any>(null);
  const [formData, setFormData] = useState({
    participantName: '',
    email: '',
    phone: '',
    category: 'Singles',
    experience: 'Beginner',
    club: '',
    additionalInfo: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  // Get event ID from query params
  useEffect(() => {
    const id = searchParams.get('eventId');
    if (id) {
      setEventId(id);
      const foundEvent = mockEvents.find((e) => e.id === id);
      setEvent(foundEvent);

      // Prefill with logged-in user data if available
      if (user) {
        setFormData((prev) => ({
          ...prev,
          participantName: user.name,
          email: user.email,
        }));
      }
    }
  }, [searchParams, user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.participantName || !formData.email || !formData.phone) {
      setError('Name, email, and phone are required');
      return;
    }

    setLoading(true);

    try {
      // Simulate registration - in real app, send to backend
      const registration = {
        id: Math.random().toString(36).substr(2, 9),
        eventId,
        eventName: event?.name,
        participantName: formData.participantName,
        email: formData.email,
        phone: formData.phone,
        category: formData.category,
        experience: formData.experience,
        club: formData.club,
        additionalInfo: formData.additionalInfo,
        registeredAt: new Date().toISOString(),
      };

      // Store in localStorage for demo
      const registrations = JSON.parse(localStorage.getItem('pbf_registrations') || '[]');
      registrations.push(registration);
      localStorage.setItem('pbf_registrations', JSON.stringify(registrations));

      setSuccess(true);
      setTimeout(() => {
        router.push('/events');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (!event) {
    return (
      <main style={{ minHeight: '100vh', backgroundColor: '#f9f7f4', padding: '2rem 1rem' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '2rem', textAlign: 'center' }}>
          <h1 style={{ color: '#d85b4f' }}>Event Not Found</h1>
          <p style={{ color: '#666', marginBottom: '1rem' }}>The event you're trying to register for doesn't exist.</p>
          <Link href="/events" style={{ color: '#d85b4f', textDecoration: 'none', fontWeight: 600 }}>
            ← Back to Events
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f9f7f4', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '650px', margin: '0 auto', paddingTop: '1.5rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <Link href="/events" style={{ color: '#d85b4f', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>
            ← Back to Events
          </Link>
          <h1 style={{ fontSize: '2rem', color: '#1a1a1a', marginBottom: '0.5rem', fontWeight: 700, marginTop: '0.5rem' }}>
            Register for Event
          </h1>
          <div style={{ backgroundColor: '#f5f1ed', padding: '1rem', borderRadius: 12, marginBottom: '1.5rem' }}>
            <div style={{ fontWeight: 700, color: '#d85b4f', marginBottom: '0.25rem' }}>
              {event.name}
            </div>
            <div style={{ color: '#666', fontSize: '0.95rem' }}>
              {event.date} • {event.location}
            </div>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div style={{
            backgroundColor: '#e6ffef',
            color: '#0b7f3b',
            padding: '1rem',
            borderRadius: 8,
            marginBottom: '1.5rem',
            fontWeight: 600,
          }}>
            ✓ Registration successful! Redirecting to events...
          </div>
        )}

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

          {/* Participant Name */}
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
              name="participantName"
              value={formData.participantName}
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
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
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
              placeholder="+92 300 1234567"
            />
          </div>

          {/* Category */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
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
              <option value="Singles">Singles</option>
              <option value="Doubles">Doubles</option>
              <option value="Mixed Doubles">Mixed Doubles</option>
              <option value="Junior">Junior</option>
            </select>
          </div>

          {/* Experience Level */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Experience Level *
            </label>
            <select
              name="experience"
              value={formData.experience}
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
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Professional">Professional</option>
            </select>
          </div>

          {/* Club */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Club / Organization
            </label>
            <input
              type="text"
              name="club"
              value={formData.club}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
              }}
              placeholder="Your club name"
            />
          </div>

          {/* Additional Info */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.95rem',
              fontWeight: 600,
              marginBottom: '0.5rem',
              color: '#1a1a1a',
            }}>
              Additional Information
            </label>
            <textarea
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '6px',
                border: '1px solid #ddd',
                fontSize: '0.95rem',
                boxSizing: 'border-box',
                minHeight: '100px',
                fontFamily: 'inherit',
              }}
              placeholder="Any additional details about your participation..."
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
            }}
            onMouseEnter={(e) => {
              if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#c24a3e';
            }}
            onMouseLeave={(e) => {
              if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#d85b4f';
            }}
          >
            {loading ? 'Registering...' : 'Complete Registration'}
          </button>
        </form>

        {/* Back Link */}
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <Link
            href="/events"
            style={{
              color: '#d85b4f',
              textDecoration: 'none',
              fontSize: '0.9rem',
            }}
          >
            ← Back to Events
          </Link>
        </div>
      </div>
    </main>
  );
}
