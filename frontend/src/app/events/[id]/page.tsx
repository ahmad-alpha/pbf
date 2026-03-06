"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { mockEvents } from '@/lib/mockData';
import Link from 'next/link';
import { formatDate } from '@/lib/format';

export default function EventDetailPage() {
  const params = useParams();
  const id = params?.id as string || '';
  const [event, setEvent] = useState<any | null>(null);
  const [scores, setScores] = useState<any[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [draws, setDraws] = useState<any[]>([]);

  useEffect(() => {
    setHydrated(true);
    const loadEvents = () => {
      try {
        const raw = localStorage.getItem('pbf_events');
        return raw ? JSON.parse(raw) : mockEvents;
      } catch {
        return mockEvents;
      }
    };
    const loadDraws = () => {
      try {
        const raw = localStorage.getItem('pbf_draws');
        if (raw) setDraws(JSON.parse(raw));
      } catch { }
    };
    const eventsSource = loadEvents();
    const e = eventsSource.find((ev: any) => ev.id === id) || null;
    setEvent(e);
    loadDraws();
  }, [id]);

  const TournamentDraws = ({ eventId, categories }: { eventId: string, categories: string[] }) => {
    const defaultCategories = ['Men Single'];
    const displayCategories = categories && categories.length > 0 ? categories : defaultCategories;

    return (
      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.75rem' }}>Tournament Draws</h3>
        {displayCategories.map(category => {
          const drawConfig = draws.find(d => d.eventId === eventId && d.category === category);
          if (!drawConfig) {
            return (
              <div key={category} style={{ marginBottom: '2.5rem', background: 'white', padding: '1.5rem', borderRadius: 12, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
                <h4 style={{ color: 'var(--pbf-primary-dark)', marginTop: 0, marginBottom: '0.5rem', fontSize: '1.25rem' }}>{category} Bracket</h4>
                <div style={{ color: '#64748b' }}>Draw pending or not configured yet.</div>
              </div>
            );
          }
          const size = drawConfig.drawSize || 8;
          const names = drawConfig.players || Array(size * 2 - 1).fill('');

          return (
            <div key={category} style={{ marginBottom: '2.5rem', background: 'white', padding: '1.5rem', borderRadius: 12, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
              <h4 style={{ color: 'var(--pbf-primary-dark)', marginTop: 0, marginBottom: '1.5rem', fontSize: '1.25rem' }}>{category} Bracket</h4>
              <div style={{ display: 'flex', overflowX: 'auto', paddingBottom: '2rem', paddingRight: '2rem' }}>
                {Array.from({ length: Math.log2(size) }).map((_, roundIndex) => {
                  const matchCount = size / Math.pow(2, roundIndex + 1);
                  const isFinal = matchCount === 1;
                  const isSemi = matchCount === 2;
                  const roundName = isFinal ? 'Finals' : isSemi ? 'Semifinals' : `Round of ${matchCount * 2}`;

                  return (
                    <div key={roundIndex} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: '220px', position: 'relative' }}>
                      <div style={{ fontWeight: 700, color: isFinal ? 'var(--pbf-accent)' : '#64748b', marginBottom: '1.5rem', textAlign: 'center', position: 'absolute', top: -30, width: '100%' }}>{roundName}</div>

                      {Array.from({ length: matchCount }).map((_, matchIndex) => {
                        const isTop = matchIndex % 2 === 0;
                        const hasNextRound = !isFinal;
                        let currentRoundStart = 0;
                        for (let r = 0; r < roundIndex; r++) {
                          currentRoundStart += size / Math.pow(2, r);
                        }
                        const nodeIdx1 = currentRoundStart + matchIndex * 2;
                        const nodeIdx2 = currentRoundStart + matchIndex * 2 + 1;

                        // Lookahead logic for color coding
                        const nextRoundStart = currentRoundStart + (size / Math.pow(2, roundIndex));
                        const winnerNodeIdx = nextRoundStart + matchIndex;

                        const val1 = names[nodeIdx1];
                        const val2 = names[nodeIdx2];
                        const winnerVal = hasNextRound ? names[winnerNodeIdx] : (isFinal ? names[size * 2 - 2] : null);

                        const hasAdvancedSlot = hasNextRound || isFinal;
                        const isP1Winner = hasAdvancedSlot && val1 && val1.trim() !== '' && winnerVal === val1;
                        const isP2Winner = hasAdvancedSlot && val2 && val2.trim() !== '' && winnerVal === val2;

                        const isP1Loser = isP2Winner && val1 && val1.trim() !== '';
                        const isP2Loser = isP1Winner && val2 && val2.trim() !== '';

                        const bg1 = isP1Winner ? '#dcfce7' : isP1Loser ? '#fee2e2' : (val1 ? '#fff' : 'transparent');
                        const bg2 = isP2Winner ? '#dcfce7' : isP2Loser ? '#fee2e2' : (val2 ? '#fff' : 'transparent');

                        return (
                          <div key={matchIndex} style={{ position: 'relative', padding: isFinal ? '1rem 0' : '0.75rem 0', paddingRight: hasNextRound ? '2rem' : 0, display: 'flex', alignItems: 'center', flex: 1, minHeight: `${80 * Math.pow(1.5, roundIndex)}px` }}>
                            <div style={{ width: '100%', border: isFinal ? '2px solid var(--pbf-accent)' : '1px solid #cbd5e1', borderRadius: 6, background: isFinal ? '#fff' : '#f8fafc', boxShadow: isFinal ? '0 4px 12px rgba(0,0,0,0.1)' : '0 1px 3px rgba(0,0,0,0.05)', position: 'relative', zIndex: 2 }}>

                              <div style={{ padding: '0.4rem 0.6rem', borderBottom: '1px solid #e2e8f0', color: '#111', fontStyle: 'normal', fontWeight: val1 ? 600 : 400, fontSize: '0.9rem', backgroundColor: bg1, borderTopLeftRadius: 6, borderTopRightRadius: 6, transition: 'background-color 0.2s ease' }}>
                                {val1 || (roundIndex === 0 ? 'TBD' : 'Waiting...')}
                              </div>
                              <div style={{ padding: '0.4rem 0.6rem', color: '#111', fontStyle: 'normal', fontWeight: val2 ? 600 : 400, fontSize: '0.9rem', backgroundColor: bg2, borderBottomLeftRadius: 6, borderBottomRightRadius: 6, transition: 'background-color 0.2s ease' }}>
                                {val2 || (roundIndex === 0 ? 'BYE' : 'Waiting...')}
                              </div>
                            </div>

                            {/* Connector Lines */}
                            {hasNextRound && (
                              <div style={{
                                position: 'absolute',
                                right: 0,
                                top: isTop ? '50%' : 0,
                                width: '2rem',
                                height: '50%',
                                borderRight: '2px solid #cbd5e1',
                                borderTop: isTop ? '2px solid #cbd5e1' : 'none',
                                borderBottom: !isTop ? '2px solid #cbd5e1' : 'none',
                                borderTopRightRadius: isTop ? '6px' : 0,
                                borderBottomRightRadius: !isTop ? '6px' : 0,
                                zIndex: 1
                              }}>
                                {/* Horizontal line connecting to next round */}
                                {isTop && (
                                  <div style={{ position: 'absolute', right: '-1rem', bottom: '-1px', width: '1rem', height: '2px', backgroundColor: '#cbd5e1' }} />
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}

                {/* Final Winner Box (Public View) */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: '220px', position: 'relative' }}>
                  <div style={{ fontWeight: 800, color: 'var(--pbf-secondary)', marginBottom: '1.5rem', textAlign: 'center', position: 'absolute', top: -30, width: '100%' }}>Winner</div>

                  <div style={{ position: 'relative', padding: '1rem 0', display: 'flex', alignItems: 'center' }}>
                    <div style={{ width: '100%', border: '2px solid var(--pbf-secondary)', borderRadius: 8, background: '#fff', boxShadow: '0 8px 16px rgba(0,0,0,0.15)', position: 'relative', zIndex: 2, overflow: 'hidden' }}>

                      <div style={{ padding: '0.8rem', backgroundColor: 'var(--pbf-secondary)', color: 'white', textAlign: 'center', fontWeight: 700, fontSize: '0.9rem' }}>
                        Champion
                      </div>
                      <div style={{ padding: '0.6rem', backgroundColor: '#fff', textAlign: 'center', fontWeight: 800, color: '#111', fontSize: '1.1rem', minHeight: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', textTransform: 'uppercase' }}>
                        {names[size * 2 - 2] || 'TBD'}
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    );
  };


  useEffect(() => {
    const loadScores = () => {
      try {
        const raw = localStorage.getItem(`pbf_event_scores_${id}`) || '[]';
        setScores(JSON.parse(raw));
      } catch {
        setScores([]);
      }
    };
    loadScores();
    const onScores = (e: Event) => {
      try {
        const detail: any = (e as CustomEvent).detail;
        if (detail && detail.eventId === id) {
          setScores(detail.scores || []);
          return;
        }
        // fallback: reload from storage
        loadScores();
      } catch {
        loadScores();
      }
    };
    try { window.addEventListener('pbf_scores_updated', onScores as EventListener); } catch { }
    try { window.addEventListener('storage', onScores as EventListener); } catch { }
    return () => {
      try { window.removeEventListener('pbf_scores_updated', onScores as EventListener); } catch { }
      try { window.removeEventListener('storage', onScores as EventListener); } catch { }
    };
  }, [id]);

  // Scores are managed via admin panel and persisted to localStorage under `pbf_event_scores_<id>`

  if (!event) {
    return (
      <main style={{ padding: '4rem 1rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p>Event not found.</p>
          <Link href="/events">← Back to events</Link>
        </div>
      </main>
    );
  }

  const today = new Date().toISOString().split('T')[0];
  const isOngoing = event.status === 'Ongoing' || (event.date || '').slice(0, 10) === today;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ongoing': return 'var(--pbf-secondary)';
      case 'Completed': return '#10b981';
      case 'Upcoming': return '#3b82f6';
      case 'Postponed': return '#f59e0b';
      case 'Delayed': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <main style={{ minHeight: '70vh' }}>
      <div style={{ position: 'relative', minHeight: 260, display: 'flex', alignItems: 'center', color: 'white' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: event.background ? `url(${event.background})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.55)'
        }} />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: 1100, margin: '0 auto', padding: '3rem 1rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <h1 style={{ margin: 0, fontSize: '2.25rem', fontWeight: 900 }}>{event.name}</h1>
            <div style={{ background: getStatusColor(event.status || 'Upcoming'), color: 'white', padding: '0.35rem 0.6rem', borderRadius: 8, fontWeight: 800, textTransform: 'uppercase', fontSize: '0.85rem' }}>
              {event.status || 'Upcoming'}
            </div>
          </div>
          <div style={{ marginTop: '0.5rem', color: '#e6eef8' }}>{formatDate(event.date)} • {event.location}</div>
        </div>
      </div>

      <section style={{ maxWidth: 1100, margin: '2rem auto', padding: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem' }}>
          <div style={{ background: 'white', padding: '1.25rem', borderRadius: 12, boxShadow: '0 6px 18px rgba(2,6,23,0.06)' }}>
            <h2 style={{ marginTop: 0 }}>About</h2>
            <p style={{ color: '#475569', lineHeight: 1.7 }}>{event.description}</p>
            {event.participants && (
              <div style={{ marginTop: '1rem', fontWeight: 700 }}>Participants: {event.participants}</div>
            )}
            {/* external registration removed per UI preference */}
          </div>

          <aside style={{ background: 'white', padding: '1rem', borderRadius: 12, height: '100%' }}>
            <h3 style={{ marginTop: 0 }}>Tournament Results</h3>
            {scores.length === 0 ? (
              <div style={{ color: '#6b7280' }}>No scores yet.</div>
            ) : (
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {Array.from(new Set(scores.map((s) => s.category || 'Men Single'))).map(category => (
                  <div key={category}>
                    <h4 style={{ margin: '0 0 0.75rem', color: 'var(--pbf-primary-dark)', borderBottom: '2px solid var(--pbf-light)', paddingBottom: '0.5rem' }}>{category}</h4>
                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                      {Array.from(new Set(scores.filter(s => (s.category || 'Men Single') === category).map((s) => s.court || '1'))).map((court) => {
                        const forCourt = scores.filter((s) => (s.court || '1') === court && (s.category || 'Men Single') === category);
                        const current = forCourt.find((s) => s.status === 'Ongoing') || forCourt[0];
                        const others = forCourt.filter((s) => s.id !== current.id);
                        return (
                          <div key={court} style={{ borderRadius: 8, border: '1px solid #e6e6e6', padding: 12, background: current.status === 'Ongoing' ? 'rgba(132, 204, 22, 0.1)' : 'var(--pbf-light)', textAlign: 'center' }}>
                            <div style={{ fontWeight: 800, marginBottom: 6 }}>Court {court} • {current.status}</div>
                            <div style={{ padding: '0.75rem', borderRadius: 6, background: '#ffffff', display: 'block' }}>
                              <div style={{ fontWeight: 800 }}>{current.aName} vs {current.bName}</div>
                              <div style={{ fontWeight: 900, fontSize: '1.4rem', marginTop: 8 }}>{current.aScore} — {current.bScore}</div>
                            </div>
                            {others.length > 0 && (
                              <div style={{ marginTop: 10 }}>
                                <div style={{ fontWeight: 700, marginBottom: 6 }}>Finished Matches</div>
                                <div style={{ display: 'grid', gap: 8 }}>
                                  {others.map((s) => (
                                    <div key={s.id} style={{ padding: '0.55rem', borderRadius: 6, background: '#f8fafc', textAlign: 'center' }}>
                                      <div style={{ fontWeight: 700 }}>{s.aName} vs {s.bName}</div>
                                      <div style={{ fontWeight: 800 }}>{s.aScore} — {s.bScore}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>

        <TournamentDraws eventId={event.id} categories={event.categories} />

        <div style={{ marginTop: '1.5rem' }}>
          <Link href="/events" style={{ color: 'var(--pbf-primary)', fontWeight: 700 }}>← Back to events</Link>
        </div>
      </section >
    </main >
  );
}
