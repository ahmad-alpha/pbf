'use client';

import { useState, useEffect } from 'react';
import { mockPlayers } from '@/lib/mockData';
import Link from 'next/link';

export default function PlayersPage() {
  const [filterGender, setFilterGender] = useState<string>('All');
  const [filterRegion, setFilterRegion] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'ranking' | 'name'>('ranking');
  const [playersSource, setPlayersSource] = useState<any[]>(mockPlayers);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('pbf_players');
      if (stored) {
        setPlayersSource(JSON.parse(stored));
      }
    } catch { }
  }, []);

  const filteredPlayers = playersSource.filter((player) => {
    const matchGender = filterGender === 'All' || player.gender === filterGender;
    const matchRegion = filterRegion === 'All' || player.region === filterRegion;
    return matchGender && matchRegion;
  });

  const sortedPlayers = [...filteredPlayers].sort((a, b) => {
    if (sortBy === 'ranking') {
      return a.nationalRanking - b.nationalRanking;
    }
    return a.name.localeCompare(b.name);
  });

  const regions = ['All', ...new Set(playersSource.map((p) => p.region))];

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
            Player Rankings
          </h1>
          <p style={{
            fontSize: '1.25rem',
            opacity: 0.95,
            lineHeight: '1.6',
          }}>
            Discover Pakistan's top badminton players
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
            {/* Gender Filter */}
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
                Gender
              </label>
              <select
                value={filterGender}
                onChange={(e) => setFilterGender(e.target.value)}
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
                <option>All</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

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

            {/* Sort By */}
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
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'ranking' | 'name')}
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
                <option value="ranking">National Ranking</option>
                <option value="name">Name (A-Z)</option>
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
                {sortedPlayers.length} players
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Players Grid */}
      <section style={{ padding: '2rem 1rem', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem',
        }}>
          {sortedPlayers.map((player) => (
            <Link
              key={player.id}
              href={`/players/${player.id}`}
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
                {/* Player Image */}
                <div style={{
                  width: '100%',
                  height: '240px',
                  overflow: 'hidden',
                  backgroundColor: '#e2e8f0',
                  position: 'relative',
                }}>
                  <img
                    src={player.image}
                    alt={player.name}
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
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.875rem',
                    fontWeight: '700',
                    boxShadow: 'var(--shadow-sm)',
                  }}>
                    #{player.nationalRanking}
                  </div>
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
                    {player.name}
                  </h3>

                  <div style={{
                    fontSize: '0.9375rem',
                    color: '#64748b',
                    marginBottom: '1.25rem',
                    display: 'flex',
                    gap: '0.75rem',
                    alignItems: 'center',
                  }}>
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      background: 'rgba(37, 99, 235, 0.1)',
                      borderRadius: '999px',
                      fontWeight: '600',
                      color: '#2563eb',
                    }}>
                      {player.gender}
                    </span>
                    <span style={{ color: '#cbd5e1' }}>•</span>
                    <span>Age {player.age}</span>
                  </div>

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
                        National
                      </div>
                      <div style={{
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: '1.5rem',
                      }}>
                        #{player.nationalRanking}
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
                        Local
                      </div>
                      <div style={{
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, var(--pbf-secondary) 0%, var(--pbf-secondary-dark) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: '1.5rem',
                      }}>
                        #{player.localRanking}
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
                      <strong style={{ color: '#1e293b' }}>Club:</strong> {player.club}
                    </div>
                    <div>
                      <strong style={{ color: '#1e293b' }}>Record:</strong> {player.matchesWon}W - {player.matchesLost}L
                    </div>
                  </div>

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
                </div>
              </div>
            </Link>
          ))}
        </div>

        {sortedPlayers.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            backgroundColor: 'white',
            borderRadius: '12px',
            color: '#666',
          }}>
            <p style={{ fontSize: '1.1rem' }}>No players found matching your criteria.</p>
          </div>
        )}
      </section>
    </main>
  );
}