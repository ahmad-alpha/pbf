"use client";

import { mockEvents } from '@/lib/mockData';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { formatDate } from '@/lib/format';
import { useRouter } from 'next/navigation';

export default function EventsPage() {
  const [filterType, setFilterType] = useState<string>('All');
  const [scorePanelEventId, setScorePanelEventId] = useState<string | null>(null);
  const [scores, setScores] = useState<any[]>([]);

  const [eventsSource, setEventsSource] = useState<any[]>(mockEvents);
  const router = useRouter();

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

  function EventHero({ event }: { event: any }) {
    const [eventScores, setEventScores] = useState<any[]>([]);
    useEffect(() => {
      const load = () => {
        try {
          const raw = localStorage.getItem(`pbf_event_scores_${event.id}`) || '[]';
          setEventScores(JSON.parse(raw));
        } catch {
          setEventScores([]);
        }
      };
      load();
      const onScores = (e: Event) => {
        try {
          const detail: any = (e as CustomEvent).detail;
          if (detail && detail.eventId === event.id) {
            setEventScores(detail.scores || []);
            return;
          }
          load();
        } catch {
          load();
        }
      };
      try { window.addEventListener('pbf_scores_updated', onScores as EventListener); } catch { }
      try { window.addEventListener('storage', onScores as EventListener); } catch { }
      return () => {
        try { window.removeEventListener('pbf_scores_updated', onScores as EventListener); } catch { }
        try { window.removeEventListener('storage', onScores as EventListener); } catch { }
      };
    }, [event.id]);

    if (!eventScores || eventScores.length === 0) return null;
    return (
      <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
        {Array.from(new Set(eventScores.map((s) => s.court || '1'))).map((court) => {
          const forCourt = eventScores.filter((s) => (s.court || '1') === court);
          const current = forCourt.find((s) => s.status === 'Ongoing') || forCourt[0];
          if (!current) return null;
          return (
            <div key={String(court)} style={{ background: '#eef2ff', padding: '0.75rem', borderRadius: 8, border: '1px solid #e6e6e6' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div style={{ fontSize: '0.75rem', color: '#374151', fontWeight: 800 }}>Court {court}</div>
                <div style={{ fontSize: '0.7rem', color: 'white', background: 'var(--pbf-primary)', padding: '0.15rem 0.4rem', borderRadius: 4, fontWeight: 700, textTransform: 'uppercase' }}>{current.category || 'Men Single'}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900 }}>
                <div>{current.aName} vs {current.bName}</div>
                <div>{current.aScore} — {current.bScore}</div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  useEffect(() => {
    const loadEvents = () => {
      try {
        const raw = localStorage.getItem('pbf_events');
        if (raw) setEventsSource(JSON.parse(raw));
        else setEventsSource(mockEvents);
      } catch {
        setEventsSource(mockEvents);
      }
    };
    loadEvents();
    const onUpdate = () => loadEvents();
    try { window.addEventListener('pbf_events_updated', onUpdate as EventListener); } catch { }
    try { window.addEventListener('storage', onUpdate as EventListener); } catch { }
    const onScores = (e: Event) => {
      try {
        const detail: any = (e as CustomEvent).detail;
        if (detail && detail.eventId && detail.scores && scorePanelEventId === detail.eventId) {
          setScores(detail.scores || []);
        } else if (scorePanelEventId) {
          const raw = localStorage.getItem(`pbf_event_scores_${scorePanelEventId}`) || '[]';
          setScores(JSON.parse(raw));
        }
      } catch { }
    };
    try { window.addEventListener('pbf_scores_updated', onScores as EventListener); } catch { }
    return () => {
      try { window.removeEventListener('pbf_events_updated', onUpdate as EventListener); } catch { }
      try { window.removeEventListener('storage', onUpdate as EventListener); } catch { }
      try { window.removeEventListener('pbf_scores_updated', onScores as EventListener); } catch { }
    };
  }, [scorePanelEventId]);

  const filteredEvents = eventsSource.filter((event) => filterType === 'All' || event.type === filterType);

  // Group by status primarily, fallback to date logic if status missing
  const today = new Date().toISOString().split('T')[0];
  const upcomingEvents = filteredEvents.filter((e) => e.status === 'Upcoming' || (!e.status && e.date > today));
  const completedEvents = filteredEvents.filter((e) => e.status === 'Completed' || (!e.status && e.date < today));
  const ongoingEvents = filteredEvents.filter((e) => e.status === 'Ongoing' || (!e.status && (typeof e.date === 'string' ? e.date.slice(0, 10) : '') === today));

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <section style={{ background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 50%, var(--pbf-secondary) 100%)', color: 'white', padding: '4rem 1rem', marginBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.75rem', fontWeight: '800', letterSpacing: '-0.02em', textShadow: '0 2px 20px rgba(0,0,0,0.2)' }}>Badminton Events</h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.95, lineHeight: '1.6' }}>Browse tournaments and register for upcoming events</p>
        </div>
      </section>

      <section style={{ backgroundColor: 'white', padding: '2rem', marginBottom: '3rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1),0 2px 4px -1px rgba(0,0,0,0.06)', borderRadius: '1.5rem', maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto', marginTop: '-2rem', position: 'relative', zIndex: 10, border: '1px solid rgba(226,232,240,0.8)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.75rem', color: '#1e293b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Event Type</label>
              <select value={filterType} onChange={(e) => setFilterType(e.target.value)} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '2px solid #e2e8f0', fontSize: '0.9375rem', cursor: 'pointer', backgroundColor: '#f8fafc', transition: 'all 0.2s', fontWeight: '500' }} onFocus={(e) => { e.currentTarget.style.borderColor = '#2563eb'; e.currentTarget.style.backgroundColor = 'white'; }} onBlur={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.backgroundColor = '#f8fafc'; }}>
                {['All', ...new Set(mockEvents.map((e) => e.type))].map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.75rem', color: '#1e293b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Results</label>
              <div style={{ padding: '0.75rem 1rem', background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)', borderRadius: '0.75rem', fontWeight: '700', color: 'white', fontSize: '1.125rem', textAlign: 'center', boxShadow: 'var(--shadow-md)' }}>{filteredEvents.length} events</div>
            </div>
          </div>
        </div>
      </section>

      {ongoingEvents.length > 0 && ongoingEvents.map((event) => (
        <section key={event.id} style={{ padding: '2rem 1rem', marginBottom: '2rem', maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto' }}>
          <div onClick={(e) => { const el = (e.target as HTMLElement).closest('button, a'); if (!el) router.push(`/events/${event.id}`); }} style={{ background: 'linear-gradient(135deg,#111827 0%, #0f172a 100%)', color: 'white', borderRadius: 16, padding: '2.5rem', display: 'flex', alignItems: 'center', gap: '2rem', justifyContent: 'space-between', cursor: 'pointer' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, opacity: 0.9 }}>{event.type}</div>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', margin: '0.25rem 0 0', fontWeight: 900 }}>{event.name}</h2>
              <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ fontSize: '1.125rem', color: '#9ca3af' }}>{event.location}</div>
                <div style={{ background: getStatusColor(event.status || 'Ongoing'), color: 'white', padding: '0.25rem 0.6rem', borderRadius: 6, fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase' }}>{event.status || 'Ongoing'}</div>
              </div>
            </div>
            <div style={{ minWidth: 320, textAlign: 'right' }}>
              <div style={{ fontSize: '3.25rem', fontWeight: 900, lineHeight: 1 }}>{formatDate(event.date)}</div>
              <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button onClick={() => { if (scorePanelEventId === event.id) setScorePanelEventId(null); else setScorePanelEventId(event.id); }} style={{ padding: '0.75rem 1rem', background: scorePanelEventId === event.id ? '#065f46' : '#10b981', color: 'white', border: 'none', borderRadius: 8, fontWeight: 800, cursor: 'pointer' }}>Live Score</button>
                <Link href={`/events/${event.id}`} style={{ padding: '0.75rem 1rem', background: 'transparent', color: 'white', border: '2px solid rgba(255,255,255,0.12)', borderRadius: 8, textDecoration: 'none', fontWeight: 700 }}>Details</Link>
              </div>
              <EventHero event={event} />
            </div>
          </div>
        </section>
      ))}

      {upcomingEvents.length > 0 && (
        <section style={{ padding: '2rem 1rem', marginBottom: '3rem', maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: '#0f172a', letterSpacing: '-0.02em' }}>Upcoming Events</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
            {upcomingEvents.map((event) => (
              <div key={event.id} onClick={(e) => { const el = (e.target as HTMLElement).closest('button, a'); if (!el) router.push(`/events/${event.id}`); }} style={{ cursor: 'pointer', display: 'block', textDecoration: 'none' }}>
                <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)', border: '1px solid rgba(226,232,240,0.8)', transition: 'all 0.3s' }} onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1),0 10px 10px -5px rgba(0,0,0,0.04)'; }} onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1),0 2px 4px -1px rgba(0,0,0,0.06)'; }}>
                  <div style={{ background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)', color: 'white', padding: '1.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>{event.name}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: '0.9375rem', opacity: 0.95 }}>{event.type}</div>
                      <div style={{ background: getStatusColor(event.status || 'Upcoming'), color: 'white', padding: '0.25rem 0.5rem', borderRadius: 4, fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase' }}>{event.status || 'Upcoming'}</div>
                    </div>
                  </div>
                  <div style={{ padding: '1.75rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.25rem' }}>
                      <div>
                        <div style={{ color: '#64748b', fontSize: '0.8125rem', fontWeight: '600', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date</div>
                        <div style={{ fontWeight: '700', color: '#1e293b', fontSize: '1rem' }}>{formatDate(event.date)}</div>
                      </div>
                      <div>
                        <div style={{ color: '#64748b', fontSize: '0.8125rem', fontWeight: '600', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location</div>
                        <div style={{ fontWeight: '700', color: '#1e293b', fontSize: '1rem' }}>{event.location}</div>
                      </div>
                    </div>
                    {event.description && <p style={{ color: '#475569', marginBottom: '1.25rem', lineHeight: '1.7' }}>{event.description}</p>}
                    {event.participants && <div style={{ marginBottom: '1.25rem', padding: '0.75rem', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)', borderRadius: '0.75rem', border: '1px solid #e2e8f0' }}><span style={{ color: '#64748b', fontSize: '0.875rem' }}>Expected Participants: </span><span style={{ fontWeight: '700', color: '#2563eb', fontSize: '1.125rem' }}>{event.participants}</span></div>}
                    <Link href={`/events/register?eventId=${event.id}`} style={{ display: 'inline-block', width: '100%', padding: '0.875rem', background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)', color: 'white', borderRadius: '0.75rem', textDecoration: 'none', fontWeight: '700', fontSize: '0.9375rem', textAlign: 'center', transition: 'all 0.3s', boxShadow: 'var(--shadow-md)' }}>Register Now →</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {completedEvents.length > 0 && (
        <section style={{ padding: '2rem 1rem', marginBottom: '3rem', maxWidth: '1280px', marginLeft: 'auto', marginRight: 'auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: '#0f172a', letterSpacing: '-0.02em' }}>Past & Completed Events</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {completedEvents.map((event) => (
              <div key={event.id} style={{ background: 'white', borderRadius: 12, padding: '1.5rem', border: '1px solid #e6e6e6', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{event.name}</div>
                  <div style={{ background: getStatusColor(event.status || 'Completed'), color: 'white', padding: '0.2rem 0.5rem', borderRadius: 4, fontWeight: 700, fontSize: '0.7rem', textTransform: 'uppercase' }}>{event.status || 'Completed'}</div>
                </div>
                <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: 4 }}>{formatDate(event.date)}</div>
                <div style={{ color: '#4b5563', marginBottom: 16 }}>{event.location}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <button onClick={() => { if (scorePanelEventId === event.id) setScorePanelEventId(null); else setScorePanelEventId(event.id); }} style={{ padding: '0.5rem 1rem', background: scorePanelEventId === event.id ? '#065f46' : '#10b981', color: 'white', border: 'none', borderRadius: 6, fontWeight: 700, cursor: 'pointer', flex: 1 }}>{scorePanelEventId === event.id ? 'Hide Results' : 'View Results'}</button>
                  <Link href={`/events/${event.id}`} style={{ padding: '0.5rem 1rem', background: '#f3f4f6', color: '#111827', border: 'none', borderRadius: 6, fontWeight: 700, textDecoration: 'none', textAlign: 'center', flex: 1 }}>Details</Link>
                </div>
                {scorePanelEventId === event.id && (
                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                    <EventHero event={event} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

