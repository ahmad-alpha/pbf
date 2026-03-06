'use client';

import { useState } from 'react';
import { mockCoaches } from '@/lib/mockData';
import Link from 'next/link';

export default function CoachesPage() {
  const [filterRegion, setFilterRegion] = useState<string>('All');
  const [filterLevel, setFilterLevel] = useState<string>('All');

  const filteredCoaches = mockCoaches.filter((coach) => {
    const matchRegion = filterRegion === 'All' || coach.region === filterRegion;
    const matchLevel =
      filterLevel === 'All' || coach.certificationLevel === filterLevel;
    return matchRegion && matchLevel;
  });

  const regions = ['All', ...new Set(mockCoaches.map((c) => c.region))];
  const levels = [
    'All',
    ...new Set(mockCoaches.map((c) => c.certificationLevel).filter(Boolean)),
  ];

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Header */}
      <section style={{
        background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 50%, var(--pbf-secondary) 100%)',
        color: 'white',
        padding: '4rem 1rem',
        marginBottom: '3rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
        }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            marginBottom: '0.75rem',
            fontWeight: '800',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 20px rgba(0,0,0,0.2)',
          }}>
            Certified Coaches
          </h1>
          <p style={{
            fontSize: '1.25rem',
            opacity: 0.95,
            lineHeight: '1.6',
          }}>
            Find and book certified badminton coaches
          </p>
        </div>
      </section>

      {/* Filters */}
      <section style={{
        backgroundColor: 'white',
        padding: '2rem',
        marginBottom: '3rem',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        borderRadius: '1.5rem',
        maxWidth: '1280px',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: '-2rem',
        position: 'relative',
        zIndex: 10,
        border: '1px solid rgba(226, 232, 240, 0.8)',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
          }}>
            {/* Region Filter */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                marginBottom: '0.75rem',
                color: '#1e293b',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                Region
              </label>
              <select
                value={filterRegion}
                onChange={(e) => setFilterRegion(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  border: '2px solid #e2e8f0',
                  fontSize: '0.9375rem',
                  cursor: 'pointer',
                  backgroundColor: '#f8fafc',
                  transition: 'all 0.2s',
                  fontWeight: '500',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#2563eb';
                  e.currentTarget.style.backgroundColor = 'white';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                }}
              >
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>

            {/* Certification Level Filter */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                marginBottom: '0.75rem',
                color: '#1e293b',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                Certification Level
              </label>
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  border: '2px solid #e2e8f0',
                  fontSize: '0.9375rem',
                  cursor: 'pointer',
                  backgroundColor: '#f8fafc',
                  transition: 'all 0.2s',
                  fontWeight: '500',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#2563eb';
                  e.currentTarget.style.backgroundColor = 'white';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                }}
              >
                {levels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '600',
                marginBottom: '0.75rem',
                color: '#1e293b',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                Results
              </label>
              <div style={{
                padding: '0.75rem 1rem',
                background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)',
                borderRadius: '0.75rem',
                fontWeight: '700',
                color: 'white',
                fontSize: '1.125rem',
                textAlign: 'center',
                boxShadow: 'var(--shadow-md)',
              }}>
                {filteredCoaches.length} coaches
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coaches Grid */}
      <section style={{ padding: '2rem 1rem', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem',
        }}>
          {filteredCoaches.map((coach) => (
            <Link
              key={coach.id}
              href={`/coaches/${coach.id}`}
              style={{
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <div
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: 'white',
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                }}
                onMouseEnter={(e) => {
                  const card = e.currentTarget as HTMLDivElement;
                  card.style.transform = 'translateY(-12px)';
                  card.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
                  card.style.borderColor = 'rgba(37, 99, 235, 0.3)';
                }}
                onMouseLeave={(e) => {
                  const card = e.currentTarget as HTMLDivElement;
                  card.style.transform = 'translateY(0)';
                  card.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
                  card.style.borderColor = 'rgba(226, 232, 240, 0.8)';
                }}
              >
                {/* Coach Image */}
                <div style={{
                  width: '100%',
                  height: '240px',
                  overflow: 'hidden',
                  backgroundColor: '#e2e8f0',
                  position: 'relative',
                }}>
                  <img
                    src={coach.image}
                    alt={coach.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                  {coach.certificationLevel && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'linear-gradient(135deg, var(--pbf-accent) 0%, var(--pbf-accent-light) 100%)',
                      color: 'white',
                      padding: '0.5rem 1rem',
                      borderRadius: '999px',
                      fontSize: '0.875rem',
                      fontWeight: '700',
                      boxShadow: 'var(--shadow-sm)',
                    }}>
                      {coach.certificationLevel}
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div style={{ padding: '1.75rem' }}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    marginBottom: '0.5rem',
                    color: '#0f172a',
                    letterSpacing: '-0.02em',
                  }}>
                    {coach.name}
                  </h3>

                  <p style={{
                    fontSize: '0.9375rem',
                    color: '#64748b',
                    marginBottom: '1.25rem',
                    lineHeight: '1.6',
                  }}>
                    {coach.certification}
                  </p>

                  {/* Stats */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '1rem',
                    marginBottom: '1.25rem',
                  }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                      padding: '1rem',
                      borderRadius: '0.75rem',
                      border: '1px solid #e2e8f0',
                    }}>
                      <div style={{
                        color: '#64748b',
                        marginBottom: '0.5rem',
                        fontSize: '0.8125rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}>
                        Experience
                      </div>
                      <div style={{
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: '1.5rem',
                      }}>
                        {coach.experience}y
                      </div>
                    </div>
                    <div style={{
                      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                      padding: '1rem',
                      borderRadius: '0.75rem',
                      border: '1px solid #e2e8f0',
                    }}>
                      <div style={{
                        color: '#64748b',
                        marginBottom: '0.5rem',
                        fontSize: '0.8125rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}>
                        Rate/hr
                      </div>
                      <div style={{
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, var(--pbf-secondary) 0%, var(--pbf-secondary-dark) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: '1.5rem',
                      }}>
                        ${coach.hourlyRate}
                      </div>
                    </div>
                  </div>

                  <div style={{
                    fontSize: '0.875rem',
                    color: '#475569',
                    marginBottom: '1.25rem',
                    paddingBottom: '1.25rem',
                    borderBottom: '1px solid #e2e8f0',
                    lineHeight: '1.7',
                  }}>
                    <div style={{ marginBottom: '0.5rem' }}>
                      <strong style={{ color: '#1e293b' }}>Region:</strong> {coach.region}
                    </div>
                    {coach.certificationLevel && (
                      <div>
                        <strong style={{ color: '#1e293b' }}>Level:</strong> {coach.certificationLevel}
                      </div>
                    )}
                  </div>

                  {coach.bookingAvailable && (
                    <button
                      style={{
                        width: '100%',
                        padding: '0.875rem',
                        background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '0.75rem',
                        fontWeight: '700',
                        fontSize: '0.9375rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        boxShadow: 'var(--shadow-md)',
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 10px 15px -3px rgba(37, 99, 235, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 6px -1px rgba(37, 99, 235, 0.3)';
                      }}
                    >
                      View Profile →
                    </button>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCoaches.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            backgroundColor: 'white',
            borderRadius: '12px',
            color: '#666',
          }}>
            <p style={{ fontSize: '1.1rem' }}>No coaches found matching your criteria.</p>
          </div>
        )}
      </section>
    </main>
  );
}
