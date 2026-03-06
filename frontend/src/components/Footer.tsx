"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-custom">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          <div>
            <div style={{
              fontWeight: 800,
              color: '#fff',
              fontSize: '1.5rem',
              marginBottom: '1rem',
              background: 'linear-gradient(135deg, #fff 0%, #cbd5e1 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              PBF
            </div>
            <p style={{
              color: '#cbd5e1',
              marginTop: '0.75rem',
              lineHeight: '1.7',
              fontSize: '0.9375rem'
            }}>
              Developing badminton across Pakistan with integrity and excellence.
            </p>
          </div>

          <div>
            <div style={{
              fontWeight: 700,
              color: '#fff',
              marginBottom: '1rem',
              fontSize: '1.125rem'
            }}>
              Quick Links
            </div>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <li>
                <Link href="/players" style={{
                  color: '#cbd5e1',
                  fontSize: '0.9375rem',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}
                >
                  Players
                </Link>
              </li>
              <li>
                <Link href="/coaches" style={{
                  color: '#cbd5e1',
                  fontSize: '0.9375rem',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}
                >
                  Coaches
                </Link>
              </li>
              <li>
                <Link href="/events" style={{
                  color: '#cbd5e1',
                  fontSize: '0.9375rem',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}
                >
                  Events
                </Link>
              </li>
              <li>
                <Link href="/merchandise" style={{
                  color: '#cbd5e1',
                  fontSize: '0.9375rem',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}
                >
                  Merchandise
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div style={{
              fontWeight: 700,
              color: '#fff',
              marginBottom: '1rem',
              fontSize: '1.125rem'
            }}>
              Contact
            </div>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <a 
                href="mailto:info@pbf.org" 
                style={{
                  color: '#cbd5e1',
                  fontSize: '0.9375rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}
              >
                info@pbf.org
              </a>
              <p style={{
                color: '#94a3b8',
                fontSize: '0.875rem',
                marginTop: '1rem'
              }}>
                &copy; 2025 Pakistan Badminton Federation. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
