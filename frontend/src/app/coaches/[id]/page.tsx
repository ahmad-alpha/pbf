'use client';

import Link from 'next/link';
import { mockCoaches } from '@/lib/mockData';

interface Props {
  params: {
    id: string;
  };
}

export default function CoachProfile({ params }: Props) {
  const coach = mockCoaches.find((c) => c.id === params.id);

  if (!coach) {
    return (
      <main style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h1>Coach Not Found</h1>
        <Link href="/coaches" style={{ marginTop: '1rem', color: '#d85b4f' }}>
          Back to Coaches
        </Link>
      </main>
    );
  }

  return (
    <main style={{ minHeight: 'calc(100vh - 120px)', padding: '2rem 1rem', backgroundColor: '#f9f7f4' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Back Link */}
        <Link href="/coaches" style={{ color: '#d85b4f', textDecoration: 'none', fontSize: '0.95rem', marginBottom: '2rem', display: 'inline-block' }}>
          ← Back to Coaches
        </Link>

        {/* Profile Header */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          marginBottom: '2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
        }}>
          {/* Coach Image */}
          <div>
            <img
              src={coach.image}
              alt={coach.name}
              style={{
                width: '100%',
                height: '300px',
                objectFit: 'cover',
                borderRadius: '10px',
              }}
            />
          </div>

          {/* Coach Info */}
          <div>
            <h1 style={{ fontSize: '2.5rem', color: '#1a1a1a', marginBottom: '0.5rem' }}>
              {coach.name}
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
              {coach.certification}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ backgroundColor: '#f5f1ed', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Experience</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#d85b4f' }}>
                  {coach.experience} Years
                </p>
              </div>
              <div style={{ backgroundColor: '#f5f1ed', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Hourly Rate</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#d85b4f' }}>
                  ${coach.hourlyRate}/hr
                </p>
              </div>
            </div>

            {coach.certificationLevel && (
              <div style={{ backgroundColor: '#fff9f6', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #d85b4f', marginBottom: '1rem' }}>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Certification Level</p>
                <p style={{ fontSize: '1.1rem', color: '#1a1a1a', fontWeight: '500' }}>
                  {coach.certificationLevel}
                </p>
              </div>
            )}

            <div style={{ backgroundColor: '#fff9f6', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #d85b4f' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Location</p>
              <p style={{ fontSize: '1.1rem', color: '#1a1a1a', fontWeight: '500' }}>
                {coach.region}
              </p>
              {coach.bookingAvailable && (
                <p style={{ color: '#2d5016', fontSize: '0.95rem', marginTop: '0.5rem', fontWeight: '500' }}>
                  ✓ Available for Bookings
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Clubs Section */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          marginBottom: '2rem',
        }}>
          <h2 style={{ fontSize: '1.5rem', color: '#1a1a1a', marginBottom: '1.5rem' }}>
            Clubs & Associations
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {coach.clubs.map((club, index) => (
            <div
                key={index}
                style={{
                backgroundColor: '#f5f1ed',
                padding: '1rem',
                borderRadius: '8px',
                borderLeft: '4px solid #d85b4f',
                }}
            >
                <p style={{ color: '#1a1a1a', fontWeight: '500' }}>{club}</p>
            </div>
            ))}

          </div>
        </div>

        {/* Contact Section */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}>
          <h2 style={{ fontSize: '1.5rem', color: '#1a1a1a', marginBottom: '1.5rem' }}>
            Contact Information
          </h2>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ backgroundColor: '#f5f1ed', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Email</p>
              <a
                href={`mailto:${coach.contactInfo.email}`}
                style={{
                  color: '#d85b4f',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                }}
              >
                {coach.contactInfo.email}
              </a>
            </div>

            <div style={{ backgroundColor: '#f5f1ed', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Phone</p>
              <a
                href={`tel:${coach.contactInfo.phone}`}
                style={{
                  color: '#d85b4f',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                }}
              >
                {coach.contactInfo.phone}
              </a>
            </div>
          </div>

          <button
            style={{
              marginTop: '1.5rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#d85b4f',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background-color 0.3s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#c24a3e';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#d85b4f';
            }}
            onClick={() => {
              window.location.href = `mailto:${coach.contactInfo.email}`;
            }}
          >
            Book a Session
          </button>
        </div>
      </div>
    </main>
  );
}
