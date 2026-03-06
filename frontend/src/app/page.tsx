"use client";

import React, { useEffect, useState } from 'react';
import Link from "next/link";
import Carousel from '@/components/Carousel';

export default function Home() {
  const [sponsors, setSponsors] = useState<any[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('pbf_sponsors');
      if (raw) setSponsors(JSON.parse(raw));
      else setSponsors([
        { id: 's1', name: 'Sponsor A', image: 'https://via.placeholder.com/300x120?text=Sponsor+1' },
        { id: 's2', name: 'Sponsor B', image: 'https://via.placeholder.com/300x120?text=Sponsor+2' },
        { id: 's3', name: 'Sponsor C', image: 'https://via.placeholder.com/300x120?text=Sponsor+3' },
      ]);
    } catch {
      setSponsors([
        { id: 's1', name: 'Sponsor A', image: 'https://via.placeholder.com/300x120?text=Sponsor+1' },
      ]);
    }
  }, []);

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 50%, var(--pbf-secondary) 100%)',
        color: 'white',
        padding: '6rem 1rem',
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
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            marginBottom: '1rem',
            fontWeight: '800',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 20px rgba(0,0,0,0.2)',
          }}>
            Pakistan Badminton Federation
          </h1>
          <p style={{
            fontSize: 'clamp(1.125rem, 2vw, 1.5rem)',
            opacity: 0.95,
            marginBottom: '2rem',
            lineHeight: '1.6',
            maxWidth: '700px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            Promoting Excellence in Badminton Across Pakistan
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link href="/players" style={{
              padding: '0.875rem 2rem',
              backgroundColor: 'white',
              color: 'var(--pbf-primary)',
              borderRadius: '0.75rem',
              fontWeight: 700,
              textDecoration: 'none',
              fontSize: '1rem',
              transition: 'all 0.3s',
              boxShadow: 'var(--shadow-md)',
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
              }}
            >
              View Players
            </Link>
            <Link href="/events" style={{
              padding: '0.875rem 2rem',
              backgroundColor: 'rgba(255,255,255,0.15)',
              color: 'white',
              borderRadius: '0.75rem',
              textDecoration: 'none',
              border: '2px solid rgba(255,255,255,0.3)',
              fontWeight: 700,
              fontSize: '1rem',
              transition: 'all 0.3s',
              backdropFilter: 'blur(10px)',
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Upcoming Events
            </Link>
          </div>
        </div>
      </section>

      {/* Running images carousel */}
      <Carousel />

      {/* Quick Stats */}
      <section style={{
        padding: '4rem 1rem',
        marginBottom: '3rem',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}>
            <div style={{
              padding: '2.5rem 2rem',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
              borderRadius: '1.5rem',
              textAlign: 'center',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              transition: 'all 0.3s',
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
              }}
            >
              <div style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.5rem',
                lineHeight: '1',
              }}>
                500+
              </div>
              <div style={{
                color: '#64748b',
                fontSize: '1.125rem',
                fontWeight: 600,
              }}>
                Registered Players
              </div>
            </div>
            <div style={{
              padding: '2.5rem 2rem',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
              borderRadius: '1.5rem',
              textAlign: 'center',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              transition: 'all 0.3s',
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
              }}
            >
              <div style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, var(--pbf-secondary) 0%, var(--pbf-secondary-dark) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.5rem',
                lineHeight: '1',
              }}>
                50+
              </div>
              <div style={{
                color: '#64748b',
                fontSize: '1.125rem',
                fontWeight: 600,
              }}>
                Certified Coaches
              </div>
            </div>
            <div style={{
              padding: '2.5rem 2rem',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
              borderRadius: '1.5rem',
              textAlign: 'center',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              transition: 'all 0.3s',
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
              }}
            >
              <div style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                background: 'linear-gradient(135deg, var(--pbf-accent) 0%, var(--pbf-accent-light) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0.5rem',
                lineHeight: '1',
              }}>
                100+
              </div>
              <div style={{
                color: '#64748b',
                fontSize: '1.125rem',
                fontWeight: 600,
              }}>
                Annual Events
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section style={{
        padding: '4rem 1rem',
        maxWidth: '1280px',
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: '2rem',
        marginBottom: '3rem',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }}>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: 800,
          marginBottom: '2rem',
          textAlign: 'center',
          color: '#0f172a',
          letterSpacing: '-0.02em',
        }}>
          Our Sponsors
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1.5rem',
          alignItems: 'center'
        }}>
          {sponsors.map((s) => (
            <div
              key={s.id}
              style={{
                backgroundColor: '#f8fafc',
                padding: '2rem',
                borderRadius: '1rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                textAlign: 'center',
                border: '1px solid rgba(226, 232, 240, 0.8)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(37, 99, 235, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = 'rgba(226, 232, 240, 0.8)';
              }}
            >
              <img
                src={s.image}
                alt={s.name}
                style={{
                  maxWidth: '100%',
                  maxHeight: 120,
                  objectFit: 'contain',
                  marginBottom: '1rem',
                  filter: 'grayscale(20%)',
                  transition: 'filter 0.3s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0%)'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(20%)'}
              />
              <div style={{
                fontWeight: 700,
                color: '#1e293b',
                fontSize: '1.125rem',
              }}>
                {s.name}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
