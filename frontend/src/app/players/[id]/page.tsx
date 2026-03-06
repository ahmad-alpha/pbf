'use client';

import Link from 'next/link';
import { mockPlayers } from '@/lib/mockData';

interface Props {
  params: {
    id: string;
  };
}

export default function PlayerProfile({ params }: Props) {
  const player = mockPlayers.find((p) => p.id === params.id);

  if (!player) {
    return (
      <main style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h1>Player Not Found</h1>
        <Link href="/players" style={{ marginTop: '1rem', color: '#d85b4f' }}>
          Back to Players
        </Link>
      </main>
    );
  }

  const winPercentage = (
    (player.matchesWon / (player.matchesWon + player.matchesLost)) *
    100
  ).toFixed(1);

  return (
    <main style={{ minHeight: 'calc(100vh - 120px)', padding: '2rem 1rem', backgroundColor: '#f9f7f4' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Back Link */}
        <Link href="/players" style={{ color: '#d85b4f', textDecoration: 'none', fontSize: '0.95rem', marginBottom: '2rem', display: 'inline-block' }}>
          ← Back to Players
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
          {/* Player Image */}
          <div>
            <img
              src={player.image}
              alt={player.name}
              style={{
                width: '100%',
                height: '300px',
                objectFit: 'cover',
                borderRadius: '10px',
              }}
            />
          </div>

          {/* Player Info */}
          <div>
            <h1 style={{ fontSize: '2.5rem', color: '#1a1a1a', marginBottom: '0.5rem' }}>
              {player.name}
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '2rem' }}>
              {player.gender} • Age {player.age}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ backgroundColor: '#f5f1ed', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>National Ranking</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#d85b4f' }}>
                  #{player.nationalRanking}
                </p>
              </div>
              <div style={{ backgroundColor: '#f5f1ed', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Local Ranking</p>
                <p style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#d85b4f' }}>
                  #{player.localRanking}
                </p>
              </div>
            </div>

            <div style={{ backgroundColor: '#fff9f6', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #d85b4f' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.3rem' }}>Club</p>
              <p style={{ fontSize: '1.1rem', color: '#1a1a1a', fontWeight: '500' }}>
                {player.club}
              </p>
              <p style={{ color: '#888', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                {player.region}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          marginBottom: '2rem',
        }}>
          <h2 style={{ fontSize: '1.5rem', color: '#1a1a1a', marginBottom: '1.5rem' }}>
            Match Statistics
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem' }}>
            <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f5f1ed', borderRadius: '8px' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Matches Won</p>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d5016' }}>
                {player.matchesWon}
              </p>
            </div>

            <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f5f1ed', borderRadius: '8px' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Matches Lost</p>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#d85b4f' }}>
                {player.matchesLost}
              </p>
            </div>

            <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f5f1ed', borderRadius: '8px' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Win Rate</p>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0071bc' }}>
                {winPercentage}%
              </p>
            </div>

            <div style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f5f1ed', borderRadius: '8px' }}>
              <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Matches</p>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1a1a1a' }}>
                {player.matchesWon + player.matchesLost}
              </p>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        {player.achievements.length > 0 && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}>
            <h2 style={{ fontSize: '1.5rem', color: '#1a1a1a', marginBottom: '1.5rem' }}>
              Achievements
            </h2>

            <ul style={{ listStyle: 'none', padding: 0 }}>
              {player.achievements.map((achievement, index) => (
                <li
                  key={index}
                  style={{
                    padding: '1rem',
                    borderBottom: index < player.achievements.length - 1 ? '1px solid #eee' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '8px',
                      backgroundColor: '#d85b4f',
                      borderRadius: '50%',
                      flexShrink: 0,
                    }}
                  ></span>
                  <span style={{ color: '#1a1a1a' }}>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}
