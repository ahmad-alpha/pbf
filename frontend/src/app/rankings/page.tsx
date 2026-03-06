'use client';

import React, { useState } from 'react';
import { mockPlayers } from '@/lib/mockData';

export default function RankingsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlayers = mockPlayers.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedPlayers = [...filteredPlayers].sort((a, b) => a.nationalRanking - b.nationalRanking);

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
            National Badminton Rankings
          </p>
        </div>
      </section>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem 2rem' }}>

        {/* Search Bar */}
        <div style={{ marginBottom: '2rem', marginTop: '-2rem', position: 'relative', zIndex: 10 }}>
          <input
            type="text"
            placeholder="Search players by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem 1.5rem',
              borderRadius: '1rem',
              border: '2px solid #e2e8f0',
              fontSize: '1.125rem',
              boxShadow: 'var(--shadow-md)',
              outline: 'none',
              transition: 'all 0.3s',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'var(--pbf-primary)';
              e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.boxShadow = 'var(--shadow-md)';
            }}
          />
        </div>

        {/* Rankings List */}
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {sortedPlayers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '1rem', color: '#64748b' }}>
              No players found matching "{searchQuery}"
            </div>
          ) : (
            sortedPlayers.map((player, index) => (
              <div
                key={player.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  padding: '1.75rem',
                  backgroundColor: 'white',
                  borderRadius: '1.5rem',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  border: index < 3 ? '2px solid' : '1px solid rgba(226, 232, 240, 0.8)',
                  borderColor: index === 0 ? '#fbbf24' : index === 1 ? '#94a3b8' : index === 2 ? '#f97316' : 'rgba(226, 232, 240, 0.8)',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(4px)';
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
                }}
              >
                {/* Rank Badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '70px',
                    height: '70px',
                    background: index === 0
                      ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)'
                      : index === 1
                        ? 'linear-gradient(135deg, #94a3b8 0%, #64748b 100%)'
                        : index === 2
                          ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
                          : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                    borderRadius: '50%',
                    fontWeight: 800,
                    fontSize: '1.75rem',
                    color: index < 3 ? '#fff' : '#64748b',
                    boxShadow: index < 3 ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none',
                  }}
                >
                  {index + 1}
                </div>

                {/* Player Image */}
                <img
                  src={player.image}
                  alt={player.name}
                  style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: '1rem',
                    objectFit: 'cover',
                    border: '2px solid #e2e8f0',
                  }}
                />

                {/* Player Info */}
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    margin: '0 0 0.5rem',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    letterSpacing: '-0.02em',
                  }}>
                    {player.name}
                  </h3>
                  <div style={{ color: '#64748b', fontSize: '0.9375rem', marginBottom: '0.5rem' }}>
                    {player.region} • {player.club}
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                    {player.matchesWon}W - {player.matchesLost}L
                  </div>
                </div>

                {/* Rating/Badge */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '0.5rem',
                  }}
                >
                  <div style={{
                    fontSize: '0.8125rem',
                    color: '#64748b',
                    textAlign: 'right',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    National Ranking
                  </div>
                  <div style={{
                    fontSize: '2rem',
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    #{player.nationalRanking}
                  </div>
                </div>
              </div>
            )))}
        </div>
      </div>
    </main>
  );
}
