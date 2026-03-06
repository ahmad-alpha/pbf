"use client";

import React, { useState, useEffect } from 'react';
import { mockProducts, mockEvents, mockPlayers, mockCoaches } from '@/lib/mockData';
import { formatCurrency, formatDate } from '@/lib/format';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { isAdminEmail } from '@/lib/adminWhitelist';

export default function AdminPage() {
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState('events');
  const [products, setProducts] = useState(mockProducts);
  const [events, setEvents] = useState(mockEvents);
  const [rankings, setRankings] = useState(mockPlayers);
  const [players, setPlayers] = useState(mockPlayers);
  const [coaches, setCoaches] = useState(mockCoaches);
  // sponsors admin control
  const [sponsors, setSponsors] = useState(() => [
    { id: 's1', name: 'Sponsor A', image: 'https://via.placeholder.com/300x120?text=Sponsor+1', url: '#' },
    { id: 's2', name: 'Sponsor B', image: 'https://via.placeholder.com/300x120?text=Sponsor+2', url: '#' },
    { id: 's3', name: 'Sponsor C', image: 'https://via.placeholder.com/300x120?text=Sponsor+3', url: '#' },
  ]);
  // registrations admin control
  const [registrations, setRegistrations] = useState<any[]>([]);
  // orders admin control
  const [orders, setOrders] = useState<any[]>([]);
  // draws admin control
  const [draws, setDraws] = useState<any[]>([]);
  // Brand / site settings (stored in localStorage)
  const { user, isAuthenticated, loaded } = useAuth();
  const router = useRouter();

  /*useEffect(() => {
    // Wait until auth has loaded from localStorage to avoid redirect race
    if (loaded) {
      if (!isAuthenticated) {
        router.push('/auth/login');
        return;
      }
      // Check if user email is in admin whitelist
      if (user?.email && !isAdminEmail(user.email)) {
        router.push('/auth/login?error=access_denied');
        return;
      }
    }
  }, [isAuthenticated, user, loaded, router]);*/

  const [brand, setBrand] = useState({ title: 'PBF', subtitle: 'Pakistan Badminton Federation', logo: '' });
  const [carouselImages, setCarouselImages] = useState<string[]>([
    "https://via.placeholder.com/1200x500?text=PBF+Championship+2025",
    "https://via.placeholder.com/1200x500?text=National+Tournament",
    "https://via.placeholder.com/1200x500?text=Elite+Players+Showcase",
  ]);

  const handleBrandFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setBrand((prev) => ({ ...prev, logo: result, logoName: file.name }));
    };
    reader.readAsDataURL(file);
  };

  const saveBrand = () => {
    try {
      const toSave = {
        title: brand.title || 'PBF',
        subtitle: brand.subtitle || 'Pakistan Badminton Federation',
        logo: brand.logo || '',
        logoName: brand.logoName || '',
      };
      localStorage.setItem('pbf_brand', JSON.stringify(toSave));
      localStorage.setItem('pbf_carousel_images', JSON.stringify(carouselImages));

      // notify other components in same window to update immediately
      try { window.dispatchEvent(new CustomEvent('pbf_brand_updated', { detail: toSave })); } catch { }
      setSaved(true);
    } catch { }
  };

  const [saved, setSaved] = useState(false);
  const [showMerchandiseForm, setShowMerchandiseForm] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'product' | 'event' | 'player' | 'coach' | 'sponsor';
    id: string;
    name: string;
  } | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  // Edit modal state
  const [editTarget, setEditTarget] = useState<{
    type: 'product' | 'event' | 'player' | 'coach' | 'sponsor' | null;
    id: string;
  } | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);

  // Persist lists to localStorage when changed
  useEffect(() => {
    if (!isLoaded) return;
    try { localStorage.setItem('pbf_products', JSON.stringify(products)); } catch { }
    try {
      localStorage.setItem('pbf_events', JSON.stringify(events));
      try { window.dispatchEvent(new CustomEvent('pbf_events_updated', { detail: events })); } catch { }
    } catch { }
    try { localStorage.setItem('pbf_players', JSON.stringify(players)); } catch { }
    try { localStorage.setItem('pbf_coaches', JSON.stringify(coaches)); } catch { }
    try { localStorage.setItem('pbf_rankings', JSON.stringify(rankings)); } catch { }
    try { localStorage.setItem('pbf_sponsors', JSON.stringify(sponsors)); } catch { }
    try { localStorage.setItem('pbf_registrations', JSON.stringify(registrations)); } catch { }
    try { localStorage.setItem('pbf_orders', JSON.stringify(orders)); } catch { }
    try { localStorage.setItem('pbf_draws', JSON.stringify(draws)); } catch { }
    try { localStorage.setItem('pbf_carousel_images', JSON.stringify(carouselImages)); } catch { }
  }, [products, events, players, coaches, rankings, sponsors, registrations, orders, draws, carouselImages, isLoaded]);

  // Load data from localStorage after hydration
  useEffect(() => {
    setHydrated(true);
    try {
      const rawProducts = localStorage.getItem('pbf_products');
      if (rawProducts) setProducts(JSON.parse(rawProducts));
    } catch { }
    try {
      const rawEvents = localStorage.getItem('pbf_events');
      if (rawEvents) setEvents(JSON.parse(rawEvents));
    } catch { }
    try {
      const rawPlayers = localStorage.getItem('pbf_players');
      if (rawPlayers) setPlayers(JSON.parse(rawPlayers));
    } catch { }
    try {
      const rawCoaches = localStorage.getItem('pbf_coaches');
      if (rawCoaches) setCoaches(JSON.parse(rawCoaches));
    } catch { }
    try {
      const rawRankings = localStorage.getItem('pbf_rankings');
      if (rawRankings) setRankings(JSON.parse(rawRankings));
    } catch { }
    try {
      const rawSponsors = localStorage.getItem('pbf_sponsors');
      if (rawSponsors) setSponsors(JSON.parse(rawSponsors));
    } catch { }
    try {
      const rawRegistrations = localStorage.getItem('pbf_registrations');
      if (rawRegistrations) setRegistrations(JSON.parse(rawRegistrations));
    } catch { }
    try {
      const rawOrders = localStorage.getItem('pbf_orders');
      if (rawOrders) setOrders(JSON.parse(rawOrders));
    } catch { }
    try {
      const rawBrand = localStorage.getItem('pbf_brand');
      if (rawBrand) setBrand(JSON.parse(rawBrand));
    } catch { }
    try {
      const rawCarousel = localStorage.getItem('pbf_carousel_images');
      if (rawCarousel) setCarouselImages(JSON.parse(rawCarousel));
    } catch { }
    try {
      const rawDraws = localStorage.getItem('pbf_draws');
      if (rawDraws) setDraws(JSON.parse(rawDraws));
    } catch { }
    setIsLoaded(true);
  }, []);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState<any>({});
  const [scorePanelEventId, setScorePanelEventId] = useState<string | null>(null);
  const [scores, setScores] = useState<any[]>([]);
  const [scoreForm, setScoreForm] = useState({ aName: '', bName: '', aScore: '', bScore: '' });
  // include court and match status in admin score form
  const [scoreMeta, setScoreMeta] = useState({ court: '1', status: 'Ongoing', category: 'Men Single' });
  const [editingScoreId, setEditingScoreId] = useState<string | null>(null);
  const [editingForm, setEditingForm] = useState({ aName: '', bName: '', aScore: '', bScore: '', court: '1', status: 'Ongoing', category: 'Men Single' });

  // Draws Panel state
  const [drawEventId, setDrawEventId] = useState('');
  const [drawCategory, setDrawCategory] = useState('');
  const [drawSize, setDrawSize] = useState<number>(8);
  const [drawPlayers, setDrawPlayers] = useState<string[]>(Array(8).fill(''));

  const [loadedDrawKey, setLoadedDrawKey] = useState('');

  // Handler to load an existing draw when event or category changes
  useEffect(() => {
    const currentKey = `${drawEventId}-${drawCategory}`;
    if (drawEventId && drawCategory && loadedDrawKey !== currentKey) {
      const existing = draws.find(d => d.eventId === drawEventId && d.category === drawCategory);
      if (existing) {
        setDrawSize(existing.drawSize);
        // Migrate old flat arrays if necessary
        const fullTreeSize = Math.pow(2, Math.ceil(Math.log2(existing.drawSize)));
        const treeSize = existing.drawSize * 2 - 1;
        const p = [...existing.players];
        while (p.length < treeSize) p.push('');
        setDrawPlayers(p);
      } else {
        // default empty
        setDrawSize(8);
        setDrawPlayers(Array(8 * 2 - 1).fill(''));
      }
      setLoadedDrawKey(currentKey);
    }
  }, [drawEventId, drawCategory, draws, drawSize, loadedDrawKey]);

  const handleSaveDraw = () => {
    if (!drawEventId || !drawCategory) return;
    const existingIndex = draws.findIndex(d => d.eventId === drawEventId && d.category === drawCategory);
    const newDraw = { id: Math.random().toString(36).substr(2, 9), eventId: drawEventId, category: drawCategory, drawSize, players: drawPlayers };
    setDraws(prev => {
      let next = [...prev];
      if (existingIndex >= 0) {
        next[existingIndex] = newDraw;
      } else {
        next.push(newDraw);
      }
      try { localStorage.setItem('pbf_draws', JSON.stringify(next)); } catch { }
      return next;
    });
    alert('Draw saved successfully!');
  };

  const downloadDrawAsPdf = async () => {
    if (!drawEventId) return;
    try {
      const { jsPDF } = await import('jspdf');

      const evName = events.find(e => e.id === drawEventId)?.name || 'Event';
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      // Find all saved draws for this event
      const eventDraws = draws.filter(d => d.eventId === drawEventId);
      if (eventDraws.length === 0) {
        alert("No saved draws found for this event.");
        return;
      }

      let drawScores: any[] = [];
      try {
        const raw = localStorage.getItem(`pbf_event_scores_${drawEventId}`) || '[]';
        drawScores = JSON.parse(raw);
      } catch { }

      let cursorY = 20;
      const marginX = 15;
      const lineHeight = 7;
      const maxY = 280;

      eventDraws.forEach((drawData, categoryIdx) => {
        if (categoryIdx > 0) {
          pdf.addPage();
          cursorY = 20;
        }

        pdf.setFontSize(16);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${evName} - ${drawData.category} Draws`, marginX, cursorY);
        cursorY += 15;

        const catSize = drawData.drawSize;
        const catPlayers = drawData.players;
        const columnsCount = Math.log2(catSize);

        for (let roundIndex = 0; roundIndex < columnsCount; roundIndex++) {
          const matchCount = catSize / Math.pow(2, roundIndex + 1);
          const isFinal = matchCount === 1;
          const isSemi = matchCount === 2;
          const roundName = isFinal ? 'Finals' : isSemi ? 'Semifinals' : `Round of ${matchCount * 2}`;

          if (cursorY + lineHeight * 3 > maxY) {
            pdf.addPage();
            cursorY = 20;
          }

          pdf.setFontSize(14);
          pdf.setFont('helvetica', 'bold');
          pdf.text(roundName, marginX, cursorY);
          cursorY += lineHeight;

          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'normal');

          for (let matchIndex = 0; matchIndex < matchCount; matchIndex++) {
            let currentRoundStart = 0;
            for (let r = 0; r < roundIndex; r++) {
              currentRoundStart += catSize / Math.pow(2, r);
            }
            const nodeIdx1 = currentRoundStart + matchIndex * 2;
            const nodeIdx2 = currentRoundStart + matchIndex * 2 + 1;

            const p1 = catPlayers[nodeIdx1] || 'TBD';
            const p2 = catPlayers[nodeIdx2] || 'BYE';

            let scoreText = '';
            let knownWinner = '';
            // Only attempt to find score if both are known
            if (p1 !== 'TBD' && p2 !== 'BYE' && p2 !== 'TBD') {
              const foundScore = drawScores.find(s =>
                (s.category === drawData.category || !s.category) && // match category if provided
                ((s.aName === p1 && s.bName === p2) || (s.aName === p2 && s.bName === p1))
              );
              if (foundScore) {
                scoreText = `${foundScore.aScore} - ${foundScore.bScore}`;

                const hasNextRound = roundIndex < columnsCount - 1;
                const nextRoundStart = currentRoundStart + (catSize / Math.pow(2, roundIndex));
                const winnerNodeIdx = nextRoundStart + matchIndex;
                const winnerVal = hasNextRound ? catPlayers[winnerNodeIdx] : catPlayers[catSize * 2 - 2];

                if (winnerVal === p1 || winnerVal === p2) knownWinner = winnerVal;
              }
            }

            const matchLine = `Match ${matchIndex + 1}: ${p1} vs ${p2}`;
            const fillScore = scoreText ? scoreText : '__________________';
            const fillWinner = knownWinner ? knownWinner : '__________________';

            pdf.setFont('helvetica', 'bold');
            pdf.text(matchLine, marginX + 5, cursorY);
            cursorY += lineHeight;

            pdf.setFont('helvetica', 'normal');
            pdf.text(`Score:  ${fillScore}        Winner:  ${fillWinner}`, marginX + 15, cursorY);
            cursorY += lineHeight + 3;

            if (cursorY > maxY) {
              pdf.addPage();
              cursorY = 20;
            }
          }
          cursorY += lineHeight; // Extra space between rounds
        }

        // Check Winner box for this category
        const winnerIdx = catSize * 2 - 2;
        const winner = catPlayers[winnerIdx];
        if (winner && winner !== '') {
          if (cursorY + lineHeight * 2 > maxY) { pdf.addPage(); cursorY = 20; }
          pdf.setFontSize(14);
          pdf.setFont('helvetica', 'bold');
          pdf.text(`Winner: ${winner}`, marginX, cursorY);
        }
      });

      pdf.save(`PBF_Draws_All_Categories_${evName.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('Failed to generate PDF', err);
      alert('Failed to generate PDF');
    }
  };

  useEffect(() => {
    if (!scorePanelEventId) {
      setScores([]);
      return;
    }
    try {
      const raw = localStorage.getItem(`pbf_event_scores_${scorePanelEventId}`) || '[]';
      setScores(JSON.parse(raw));
    } catch {
      setScores([]);
    }
  }, [scorePanelEventId]);

  const saveScores = (eventId: string, nextScores: any[]) => {
    try {
      localStorage.setItem(`pbf_event_scores_${eventId}`, JSON.stringify(nextScores));
      try { window.dispatchEvent(new CustomEvent('pbf_scores_updated', { detail: { eventId, scores: nextScores } })); } catch { }
    } catch { }
  };

  const downloadScoresAsPdf = async (eventId: string) => {
    try {
      const { jsPDF } = await import('jspdf');

      const evName = events.find(e => e.id === eventId)?.name || 'Event';
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      let cursorY = 20;
      const marginX = 15;
      const lineHeight = 7;
      const maxY = 280;

      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${evName} - All Scores`, marginX, cursorY);
      cursorY += 15;

      let printScores: any[] = [];
      try {
        const raw = localStorage.getItem(`pbf_event_scores_${eventId}`) || '[]';
        printScores = JSON.parse(raw);
      } catch { }

      if (printScores.length === 0) {
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'normal');
        pdf.text("No scores recorded yet.", marginX, cursorY);
      } else {
        printScores.forEach((s, idx) => {
          if (cursorY + (lineHeight * 2) > maxY) {
            pdf.addPage();
            cursorY = 20;
          }

          const catStr = s.category ? `[${s.category}] ` : '';
          const courtStr = s.court ? `Court ${s.court}: ` : '';
          const statusStr = s.status ? ` (${s.status})` : '';

          const matchLine = `${idx + 1}. ${catStr}${courtStr}${s.aName} vs ${s.bName}`;
          let scoreLine = `    Score: ${s.aScore} - ${s.bScore}`;

          // Format so the score shows match status cleanly
          if (s.status === 'Ongoing' || s.status === 'Postponed') {
            scoreLine += statusStr;
          }

          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text(matchLine, marginX, cursorY);
          cursorY += lineHeight;

          pdf.setFont('helvetica', 'normal');
          pdf.text(scoreLine, marginX, cursorY);
          cursorY += lineHeight + 3; // Extra space after match
        });
      }

      pdf.save(`PBF_Scores_${evName.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error('Failed to generate PDF', err);
      alert('Failed to generate PDF');
    }
  };

  const addScore = (eventId: string) => {
    const entry = {
      id: Date.now().toString(),
      aName: scoreForm.aName || 'A',
      bName: scoreForm.bName || 'B',
      aScore: parseInt(scoreForm.aScore || '0', 10),
      bScore: parseInt(scoreForm.bScore || '0', 10),
      court: scoreMeta.court || '1',
      status: scoreMeta.status || 'Ongoing',
      category: (scoreMeta as any).category || 'Men Single',
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...scores];
    setScores(next);
    saveScores(eventId, next);
    setScoreForm({ aName: '', bName: '', aScore: '', bScore: '' });
  };

  const startEditScore = (s: any) => {
    setEditingScoreId(s.id);
    setEditingForm({ aName: s.aName || '', bName: s.bName || '', aScore: String(s.aScore || 0), bScore: String(s.bScore || 0), court: s.court || '1', status: s.status || 'Ongoing', category: s.category || 'Men Single' });
  };

  const saveEditedScore = (eventId: string) => {
    if (!editingScoreId) return;
    const updated = scores.map((s) => s.id === editingScoreId ? ({ ...s, aName: editingForm.aName, bName: editingForm.bName, aScore: parseInt(editingForm.aScore || '0', 10), bScore: parseInt(editingForm.bScore || '0', 10), court: editingForm.court, status: editingForm.status, category: (editingForm as any).category }) : s);
    setScores(updated);
    saveScores(eventId, updated);
    setEditingScoreId(null);
  };

  const cancelScoreEdit = () => {
    setEditingScoreId(null);
  };

  const deleteScore = (eventId: string, id: string) => {
    const updated = scores.filter((s) => s.id !== id);
    setScores(updated);
    saveScores(eventId, updated);
  };

  const clearScores = (eventId: string) => {
    setScores([]);
    saveScores(eventId, []);
  };
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Rackets',
    description: '',
    image: '',
  });

  // Validation errors for product form
  const [productErrors, setProductErrors] = useState<{ [key: string]: string }>({});

  const [eventForm, setEventForm] = useState({
    name: '',
    date: '',
    location: '',
    category: 'National',
    status: 'Upcoming',
    background: '',
    description: '',
    participants: '',
  });

  // Validation errors for event form
  const [eventErrors, setEventErrors] = useState<{ [key: string]: string }>({});

  const [editingPlayer, setEditingPlayer] = useState<any>(null);
  const [rankingForm, setRankingForm] = useState({
    nationalRanking: '',
    localRanking: '',
    matchesWon: '',
    matchesLost: '',
  });

  // Handle product input
  const handleProductChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle product image file -> base64
  const handleProductFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setFormData((prev) => ({ ...prev, image: result }));
    };
    reader.readAsDataURL(file);
  };

  // Handle event input
  const handleEventChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEventForm((prev) => ({ ...prev, [name]: value }));
  };

  /*// Add product
  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    // clear previous errors
    setProductErrors({});
    const errors: { [key: string]: string } = {};
    if (!formData.name) errors.name = 'Product name is required';
    if (!formData.price) errors.price = 'Price is required';
    if (Object.keys(errors).length > 0) {
      setProductErrors(errors);
      return;
    }
    const newProduct: any = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      price: parseInt(formData.price),
      category: formData.category as "Racquets" | "Shuttlecocks" | "Apparel" | "Accessories",
      description: formData.description,
      image: formData.image || 'https://via.placeholder.com/200',
      inStock: true,
    };
    setProducts([...products, newProduct]);
    setFormData({ name: '', price: '', category: 'Rackets', description: '', image: '' });
    setShowMerchandiseForm(false);
    // saved silently (no blocking alert)
  };*/

  // Add event
  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    // clear previous errors
    setEventErrors({});
    const errors: { [key: string]: string } = {};
    if (!eventForm.name) errors.name = 'Event name is required';
    if (!eventForm.date) errors.date = 'Event date is required';
    if (Object.keys(errors).length > 0) {
      setEventErrors(errors);
      return;
    }
    const newEvent: any = {
      id: Math.random().toString(36).substr(2, 9),
      name: eventForm.name,
      date: eventForm.date,
      location: eventForm.location,
      type: eventForm.category === 'National' ? 'Tournament' : (eventForm.category === 'Regional' ? 'Training' : 'Exhibition') as "Tournament" | "Training" | "Exhibition",
      participants: parseInt(eventForm.participants) || 0,
      description: eventForm.description || '',
      status: eventForm.status || 'Upcoming',
      background: eventForm.background || '',
    };
    setEvents([...events, newEvent]);
    setEventForm({ name: '', date: '', location: '', category: 'National', status: 'Upcoming', background: '', description: '', participants: '' });
    setShowEventForm(false);
    // saved silently (no blocking alert)
  };

  const updateEventStatus = (id: string, newStatus: string) => {
    setEvents((prev) => {
      const next = prev.map(e => e.id === id ? { ...e, status: newStatus } : e);
      try { localStorage.setItem('pbf_events', JSON.stringify(next)); } catch { }
      return next;
    });
  };

  // Add player
  const addPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    // minimal validation
    if (!editForm.name || !editForm.image) {
      // use editForm as temporary holder here
      return;
    }
    const newPlayer = {
      id: Math.random().toString(36).substr(2, 9),
      name: editForm.name,
      age: Number(editForm.age) || 18,
      gender: editForm.gender || 'Male',
      region: editForm.region || '',
      club: editForm.club || '',
      nationalRanking: Number(editForm.nationalRanking) || 999,
      localRanking: Number(editForm.localRanking) || 999,
      matchesWon: Number(editForm.matchesWon) || 0,
      matchesLost: Number(editForm.matchesLost) || 0,
      achievements: editForm.achievements ? String(editForm.achievements).split(',').map((s: string) => s.trim()) : [],
      image: editForm.image,
    } as any;
    setPlayers((prev) => {
      const next = [...prev, newPlayer];
      try { localStorage.setItem('pbf_players', JSON.stringify(next)); } catch { }
      return next;
    });
    setEditForm({});
    setShowEditModal(false);
  };

  // Add coach
  const addCoach = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.name || !editForm.image) return;
    const newCoach = {
      id: Math.random().toString(36).substr(2, 9),
      name: editForm.name,
      certification: editForm.certification || '',
      certificationLevel: editForm.certificationLevel || '',
      region: editForm.region || '',
      clubs: editForm.clubs ? String(editForm.clubs).split(',').map((s: string) => s.trim()) : [],
      experience: Number(editForm.experience) || 0,
      contactInfo: {
        email: editForm.email || '',
        phone: editForm.phone || '',
      },
      bookingAvailable: !!editForm.bookingAvailable,
      hourlyRate: Number(editForm.hourlyRate) || 0,
      image: editForm.image,
    } as any;
    setCoaches((prev) => {
      const next = [...prev, newCoach];
      try { localStorage.setItem('pbf_coaches', JSON.stringify(next)); } catch { }
      return next;
    });
    setEditForm({});
    setShowEditModal(false);
  };

  // Delete modal flow
  const openDeleteModal = (type: 'product' | 'event' | 'player' | 'coach', id: string, name: string) => {
    setDeleteTarget({ type, id, name });
    setShowDeleteModal(true);
  };

  const cancelDelete = () => {
    setDeleteTarget(null);
    setShowDeleteModal(false);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'product') {
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== deleteTarget.id);
        try { localStorage.setItem('pbf_products', JSON.stringify(next)); } catch { }
        return next;
      });
    } else if (deleteTarget.type === 'event') {
      setEvents((prev) => {
        const next = prev.filter((e) => e.id !== deleteTarget.id);
        try { localStorage.setItem('pbf_events', JSON.stringify(next)); } catch { }
        return next;
      });
    } else if (deleteTarget.type === 'player') {
      setPlayers((prev) => {
        const next = prev.filter((p) => p.id !== deleteTarget.id);
        try { localStorage.setItem('pbf_players', JSON.stringify(next)); } catch { }
        return next;
      });
    } else if (deleteTarget.type === 'coach') {
      setCoaches((prev) => {
        const next = prev.filter((c) => c.id !== deleteTarget.id);
        try { localStorage.setItem('pbf_coaches', JSON.stringify(next)); } catch { }
        return next;
      });
    } else if (deleteTarget.type === 'sponsor') {
      setSponsors((prev) => {
        const next = prev.filter((s) => s.id !== deleteTarget.id);
        try { localStorage.setItem('pbf_sponsors', JSON.stringify(next)); } catch { }
        return next;
      });
    }
    setShowDeleteModal(false);
    setDeleteTarget(null);
  };

  // Edit modal handlers
  /* const openEditModalForProduct = (product: any) => {
     setEditTarget({ type: 'product', id: product.id });
     setEditForm({ ...product });
     setShowEditModal(true);
   };
 */
  const openEditModalForEvent = (event: any) => {
    setEditTarget({ type: 'event', id: event.id });
    setEditForm({ ...event });
    setShowEditModal(true);
  };

  const openEditModalForPlayer = (player: any) => {
    setEditTarget({ type: 'player', id: player.id });
    setEditForm({ ...player });
    setShowEditModal(true);
  };

  const openEditModalForCoach = (coach: any) => {
    setEditTarget({ type: 'coach', id: coach.id });
    setEditForm({ ...coach });
    setShowEditModal(true);
  };

  const openAddPlayer = () => {
    setEditTarget({ type: 'player', id: 'new' });
    setEditForm({ name: '', image: '', age: '', gender: 'Male', region: '', club: '', nationalRanking: '', localRanking: '', matchesWon: '', matchesLost: '', achievements: '' });
    setShowEditModal(true);
  };

  const openAddCoach = () => {
    setEditTarget({ type: 'coach', id: 'new' });
    setEditForm({ name: '', image: '', certification: '', region: '', clubs: '', experience: '', email: '', phone: '', hourlyRate: '' });
    setShowEditModal(true);
  };

  const openEditModalForSponsor = (sponsor: any) => {
    setEditTarget({ type: 'sponsor', id: sponsor.id });
    setEditForm({ ...sponsor });
    setShowEditModal(true);
  };

  const openAddSponsor = () => {
    setEditTarget({ type: 'sponsor', id: 'new' });
    setEditForm({ name: '', image: '', url: '' });
    setShowEditModal(true);
  };

  const cancelEdit = () => {
    setEditTarget(null);
    setShowEditModal(false);
    setEditForm({});
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const saveEdit = () => {
    if (!editTarget) return;
    // product
    /*if (editTarget.type === 'product') {
      if (editTarget.id === 'new') {
        const newProduct: any = { id: Math.random().toString(36).substr(2, 9), ...editForm, price: Number(editForm.price || 0), image: editForm.image || 'https://via.placeholder.com/200', inStock: true };
        setProducts((prev) => {
          const next = [...prev, newProduct];
          try { localStorage.setItem('pbf_products', JSON.stringify(next)); } catch {}
          return next;
        });
      } else {
        setProducts((prev) => {
          const next = prev.map((p) => (p.id === editTarget.id ? { ...p, ...editForm, price: Number(editForm.price) } : p));
          try { localStorage.setItem('pbf_products', JSON.stringify(next)); } catch {}
          return next;
        });
      }
    }*/
    // event
    if (editTarget.type === 'event') {
      if (editTarget.id === 'new') {
        const newEv: any = { id: Math.random().toString(36).substr(2, 9), ...editForm, participants: Number(editForm.participants) || 0, categories: editForm.categories ? String(editForm.categories).split(',').map((s: string) => s.trim()) : [] };
        setEvents((prev) => {
          const next = [...prev, newEv];
          try { localStorage.setItem('pbf_events', JSON.stringify(next)); } catch { }
          return next;
        });
      } else {
        setEvents((prev) => {
          const next = prev.map((ev) => (ev.id === editTarget.id ? { ...ev, ...editForm, participants: Number(editForm.participants || ev.participants), categories: editForm.categories ? String(editForm.categories).split(',').map((s: string) => s.trim()) : ev.categories } : ev));
          try { localStorage.setItem('pbf_events', JSON.stringify(next)); } catch { }
          return next;
        });
      }
    }
    // player
    else if (editTarget.type === 'player') {
      if (editTarget.id === 'new') {
        const newPlayer: any = {
          id: Math.random().toString(36).substr(2, 9),
          name: editForm.name || '',
          image: editForm.image || '',
          age: Number(editForm.age) || 18,
          gender: editForm.gender || 'Male',
          region: editForm.region || '',
          club: editForm.club || '',
          nationalRanking: Number(editForm.nationalRanking) || 999,
          localRanking: Number(editForm.localRanking) || 999,
          matchesWon: Number(editForm.matchesWon) || 0,
          matchesLost: Number(editForm.matchesLost) || 0,
          achievements: editForm.achievements ? String(editForm.achievements).split(',').map((s: string) => s.trim()) : [],
        };
        setPlayers((prev) => {
          const next = [...prev, newPlayer];
          try { localStorage.setItem('pbf_players', JSON.stringify(next)); } catch { }
          return next;
        });
        setRankings((prev) => {
          const next = [...prev, newPlayer];
          try { localStorage.setItem('pbf_rankings', JSON.stringify(next)); } catch { }
          return next;
        });
      } else {
        setPlayers((prev) => {
          const next = prev.map((p) => (p.id === editTarget.id ? { ...p, ...editForm, age: Number(editForm.age || p.age), nationalRanking: Number(editForm.nationalRanking || p.nationalRanking), localRanking: Number(editForm.localRanking || p.localRanking), matchesWon: Number(editForm.matchesWon || p.matchesWon), matchesLost: Number(editForm.matchesLost || p.matchesLost), achievements: editForm.achievements ? String(editForm.achievements).split(',').map((s: string) => s.trim()) : p.achievements } : p));
          try { localStorage.setItem('pbf_players', JSON.stringify(next)); } catch { }
          return next;
        });
        setRankings((prev) => {
          const next = prev.map((p) => (p.id === editTarget.id ? { ...p, ...editForm, age: Number(editForm.age || p.age), nationalRanking: Number(editForm.nationalRanking || p.nationalRanking), localRanking: Number(editForm.localRanking || p.localRanking), matchesWon: Number(editForm.matchesWon || p.matchesWon), matchesLost: Number(editForm.matchesLost || p.matchesLost), achievements: editForm.achievements ? String(editForm.achievements).split(',').map((s: string) => s.trim()) : p.achievements } : p));
          try { localStorage.setItem('pbf_rankings', JSON.stringify(next)); } catch { }
          return next;
        });
      }
    }
    // coach
    else if (editTarget.type === 'coach') {
      if (editTarget.id === 'new') {
        const newCoach: any = {
          id: Math.random().toString(36).substr(2, 9),
          name: editForm.name || '',
          image: editForm.image || '',
          certification: editForm.certification || '',
          certificationLevel: editForm.certificationLevel || '',
          region: editForm.region || '',
          clubs: editForm.clubs ? String(editForm.clubs).split(',').map((s: string) => s.trim()) : [],
          experience: Number(editForm.experience) || 0,
          contactInfo: { email: editForm.email || '', phone: editForm.phone || '' },
          bookingAvailable: !!editForm.bookingAvailable,
          hourlyRate: Number(editForm.hourlyRate) || 0,
        };
        setCoaches((prev) => {
          const next = [...prev, newCoach];
          try { localStorage.setItem('pbf_coaches', JSON.stringify(next)); } catch { }
          return next;
        });
      } else {
        setCoaches((prev) => {
          const next = prev.map((c) => (c.id === editTarget.id ? { ...c, ...editForm, experience: Number(editForm.experience || c.experience), hourlyRate: Number(editForm.hourlyRate || c.hourlyRate), clubs: editForm.clubs ? String(editForm.clubs).split(',').map((s: string) => s.trim()) : c.clubs, contactInfo: { email: editForm.email || c.contactInfo?.email || '', phone: editForm.phone || c.contactInfo?.phone || '' } } : c));
          try { localStorage.setItem('pbf_coaches', JSON.stringify(next)); } catch { }
          return next;
        });
      }
    }
    // sponsor
    else if (editTarget.type === 'sponsor') {
      if (editTarget.id === 'new') {
        const newSponsor: any = { id: Math.random().toString(36).substr(2, 9), name: editForm.name || '', image: editForm.image || 'https://via.placeholder.com/300x120?text=Sponsor', url: editForm.url || '' };
        setSponsors((prev) => {
          const next = [...prev, newSponsor];
          try { localStorage.setItem('pbf_sponsors', JSON.stringify(next)); } catch { }
          return next;
        });
      } else {
        setSponsors((prev) => {
          const next = prev.map((s) => s.id === editTarget.id ? { ...s, ...editForm } : s);
          try { localStorage.setItem('pbf_sponsors', JSON.stringify(next)); } catch { }
          return next;
        });
      }
    }

    setShowEditModal(false);
    setEditTarget(null);
    setEditForm({});
    // saved silently
  };

  // Edit player ranking
  const startEditingPlayer = (player: any) => {
    setEditingPlayer(player);
    setRankingForm({
      nationalRanking: player.nationalRanking.toString(),
      localRanking: player.localRanking.toString(),
      matchesWon: player.matchesWon.toString(),
      matchesLost: player.matchesLost.toString(),
    });
  };

  // Handle ranking form input
  const handleRankingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRankingForm((prev) => ({ ...prev, [name]: value }));
  };

  // Save ranking update
  const saveRankingUpdate = () => {
    if (!editingPlayer) return;

    const updatedRankings = rankings.map((player) =>
      player.id === editingPlayer.id
        ? {
          ...player,
          nationalRanking: parseInt(rankingForm.nationalRanking) || player.nationalRanking,
          localRanking: parseInt(rankingForm.localRanking) || player.localRanking,
          matchesWon: parseInt(rankingForm.matchesWon) || player.matchesWon,
          matchesLost: parseInt(rankingForm.matchesLost) || player.matchesLost,
        }
        : player
    );

    setRankings(updatedRankings);
    try { localStorage.setItem('pbf_rankings', JSON.stringify(updatedRankings)); } catch { }
    setPlayers((prev) => {
      const next = prev.map((p) => p.id === editingPlayer.id ? { ...p, ...updatedRankings.find(r => r.id === p.id) } : p);
      try { localStorage.setItem('pbf_players', JSON.stringify(next)); } catch { }
      return next;
    });
    setEditingPlayer(null);
    // saved silently
  };

  // Update registration status
  const updateRegistrationStatus = (regId: string, newStatus: string) => {
    const updatedRegs = registrations.map((reg) =>
      reg.id === regId ? { ...reg, status: newStatus } : reg
    );
    setRegistrations(updatedRegs);
  };

  // Delete registration
  const deleteRegistration = (regId: string) => {
    const updatedRegs = registrations.filter((reg) => reg.id !== regId);
    setRegistrations(updatedRegs);
  };

  // Update order status
  const updateOrderStatus = (orderId: string, newStatus: string) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
  };

  // Delete order
  const deleteOrder = (orderId: string) => {
    const updatedOrders = orders.filter((order) => order.id !== orderId);
    setOrders(updatedOrders);
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f9f7f4', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, var(--pbf-primary) 0%, var(--pbf-primary-dark) 100%)', padding: '1.5rem 2rem', borderRadius: '1rem', color: 'white', boxShadow: 'var(--shadow-lg)' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: 'white' }}>Admin Portal</h1>
          <Link href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 600, padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.2)', borderRadius: '0.5rem', transition: 'all 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
          >
            ← Back to Home
          </Link>
        </div>

        {/* Brand / Site Settings */}
        <div style={{ marginBottom: '1.25rem' }}>
          <div className="card">
            <h3 style={{ margin: 0, marginBottom: 8, fontSize: '1.125rem' }}>Site Brand</h3>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 8 }}>
              {brand.logo && <img src={brand.logo} alt={brand.title} style={{ width: 96, height: 56, objectFit: 'contain', borderRadius: 6, border: '1px solid #eee' }} />}
              <div style={{ flex: 1, display: 'grid', gap: 8 }}>
                <input value={brand.title || ''} onChange={(e) => setBrand(prev => ({ ...prev, title: e.target.value }))} placeholder="Site title" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                <input value={brand.subtitle || ''} onChange={(e) => setBrand(prev => ({ ...prev, subtitle: e.target.value }))} placeholder="Site subtitle" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                <div>
                  <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Logo (upload .png/.jpeg)</label>
                  <input type="file" accept="image/png,image/jpeg" onChange={handleBrandFileChange} />
                  {brand.logoName && <div style={{ marginTop: 6, fontSize: '0.85rem', color: '#555' }}>Selected file: {brand.logoName}</div>}
                </div>
              </div>
              <div>
                <button onClick={saveBrand} className="btn btn-primary">Save</button>
                {saved && <div style={{ marginTop: 8, color: '#0b7f3b', fontWeight: 600 }}>Brand saved</div>}
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: '1.25rem' }}>
            <h3 style={{ margin: 0, marginBottom: 8, fontSize: '1.125rem' }}>Home Carousel Images</h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1rem', marginTop: 0 }}>
              Provide URLs for the sliding banner on the home page.
            </p>

            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {carouselImages.map((imgUrl, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600, color: '#475569', minWidth: '40px' }}>#{i + 1}</span>
                  <input
                    value={imgUrl}
                    onChange={(e) => {
                      setCarouselImages(prev => {
                        const next = [...prev];
                        next[i] = e.target.value;
                        return next;
                      });
                    }}
                    placeholder="https://example.com/image.jpg"
                    style={{ flex: 1, padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: '6px' }}
                  />
                  <button
                    onClick={() => {
                      setCarouselImages(prev => prev.filter((_, idx) => idx !== i));
                    }}
                    style={{ padding: '8px 12px', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button
                onClick={() => setCarouselImages(prev => [...prev, ''])}
                style={{ padding: '0.5rem 1rem', backgroundColor: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
              >
                + Add Slide
              </button>
              <button onClick={saveBrand} className="btn btn-primary" style={{ flex: 1 }}>Save Changes (Brand & Carousel)</button>
            </div>
            {saved && <div style={{ marginTop: 8, color: '#0b7f3b', fontWeight: 600, textAlign: 'right' }}>Settings saved successfully!</div>}
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && deleteTarget && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1200 }}>
            <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: 10, width: 'min(560px, 92%)', boxShadow: '0 10px 40px rgba(0,0,0,0.25)' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>
                Delete {deleteTarget.type === 'product' ? 'Product' : deleteTarget.type === 'event' ? 'Event' : deleteTarget.type === 'player' ? 'Player' : deleteTarget.type === 'coach' ? 'Coach' : 'Sponsor'}
              </h3>
              <p style={{ color: '#444', marginTop: '0.5rem' }}>
                Are you sure you want to delete "{deleteTarget.name}"? This action cannot be undone.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                <button onClick={cancelDelete} style={{ padding: '0.6rem 1rem', backgroundColor: '#f0f0f0', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Cancel</button>
                <button onClick={confirmDelete} style={{ padding: '0.6rem 1rem', backgroundColor: '#d85b4f', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Delete</button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {showEditModal && editTarget && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1200 }}>
            <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: 10, width: 'min(720px, 96%)', boxShadow: '0 10px 40px rgba(0,0,0,0.25)' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>
                {editTarget.type === 'product' && 'Edit Product'}
                {editTarget.type === 'event' && 'Edit Event'}
                {editTarget.type === 'player' && (editTarget.id === 'new' ? 'Add Player' : 'Edit Player')}
                {editTarget.type === 'coach' && (editTarget.id === 'new' ? 'Add Coach' : 'Edit Coach')}
                {editTarget.type === 'sponsor' && (editTarget.id === 'new' ? 'Add Sponsor' : 'Edit Sponsor')}
              </h3>
              <div style={{ marginTop: 12 }}>
                {editTarget.type === 'product' ? (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <input name="name" value={editForm.name || ''} onChange={handleEditChange} placeholder="Product name" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="price" value={editForm.price || ''} onChange={handleEditChange} type="number" placeholder="Price" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <select name="category" value={editForm.category || 'Rackets'} onChange={handleEditChange} style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }}>
                      <option>Rackets</option>
                      <option>Shuttlecocks</option>
                      <option>Shoes</option>
                      <option>Apparel</option>
                      <option>Accessories</option>
                    </select>
                    <textarea name="description" value={editForm.description || ''} onChange={handleEditChange} placeholder="Description" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6, minHeight: 80 }} />
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Image (upload or URL)</label>
                      <input type="file" accept="image/*" onChange={(e) => {
                        const file = e.target.files && e.target.files[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => setEditForm((prev: any) => ({ ...prev, image: reader.result }));
                        reader.readAsDataURL(file);
                      }} />
                      <input name="image" value={editForm.image || ''} onChange={handleEditChange} placeholder="or paste image URL" style={{ marginTop: 8, padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                      {editForm.image && <div style={{ marginTop: 8 }}><img src={editForm.image} alt="preview" style={{ width: 140, height: 90, objectFit: 'cover', borderRadius: 6 }} /></div>}
                    </div>
                  </div>
                ) : editTarget.type === 'event' ? (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <input name="name" value={editForm.name || ''} onChange={handleEditChange} placeholder="Event name" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="date" value={editForm.date || ''} onChange={handleEditChange} type="date" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="location" value={editForm.location || ''} onChange={handleEditChange} placeholder="Location" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <select name="type" value={editForm.type || 'Tournament'} onChange={handleEditChange} style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }}>
                      <option value="Tournament">Tournament</option>
                      <option value="Training">Training</option>
                      <option value="Exhibition">Exhibition</option>
                    </select>
                    <input name="participants" value={editForm.participants || ''} onChange={handleEditChange} type="number" placeholder="Expected participants" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="categories" value={editForm.categories || ''} onChange={handleEditChange} placeholder="Categories (comma separated, e.g. Men Single, Women Double)" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <textarea name="description" value={editForm.description || ''} onChange={handleEditChange} placeholder="Description" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6, minHeight: 80 }} />
                    <label style={{ display: 'block', fontWeight: 600, marginTop: 8 }}>Status</label>
                    <select name="status" value={editForm.status || 'Upcoming'} onChange={handleEditChange} style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }}>
                      <option>Upcoming</option>
                      <option>Ongoing</option>
                      <option>Completed</option>
                      <option>Postponed</option>
                      <option>Delayed</option>
                    </select>
                    <label style={{ display: 'block', fontWeight: 600, marginTop: 8 }}>Background (image URL)</label>
                    <input name="background" value={editForm.background || ''} onChange={handleEditChange} placeholder="https://..." style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    {editForm.background && <div style={{ marginTop: 8 }}><img src={editForm.background} alt="bg" style={{ width: 180, height: 90, objectFit: 'cover', borderRadius: 6 }} /></div>}
                  </div>
                ) : editTarget.type === 'player' ? (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <input name="name" value={editForm.name || ''} onChange={handleEditChange} placeholder="Player name" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="image" value={editForm.image || ''} onChange={handleEditChange} placeholder="Image URL" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="age" value={editForm.age || ''} onChange={handleEditChange} type="number" placeholder="Age" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <select name="gender" value={editForm.gender || 'Male'} onChange={handleEditChange} style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }}>
                      <option>Male</option>
                      <option>Female</option>
                    </select>
                    <input name="region" value={editForm.region || ''} onChange={handleEditChange} placeholder="Region" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="club" value={editForm.club || ''} onChange={handleEditChange} placeholder="Club" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="nationalRanking" value={editForm.nationalRanking || ''} onChange={handleEditChange} type="number" placeholder="National Ranking" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="localRanking" value={editForm.localRanking || ''} onChange={handleEditChange} type="number" placeholder="Local Ranking" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="matchesWon" value={editForm.matchesWon || ''} onChange={handleEditChange} type="number" placeholder="Matches Won" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="matchesLost" value={editForm.matchesLost || ''} onChange={handleEditChange} type="number" placeholder="Matches Lost" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <textarea name="achievements" value={editForm.achievements || ''} onChange={handleEditChange} placeholder="Achievements (comma separated)" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6, minHeight: 80 }} />
                  </div>
                ) : editTarget.type === 'coach' ? (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <input name="name" value={editForm.name || ''} onChange={handleEditChange} placeholder="Coach name" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="image" value={editForm.image || ''} onChange={handleEditChange} placeholder="Image URL" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="certification" value={editForm.certification || ''} onChange={handleEditChange} placeholder="Certification" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="region" value={editForm.region || ''} onChange={handleEditChange} placeholder="Region" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="clubs" value={editForm.clubs || ''} onChange={handleEditChange} placeholder="Clubs (comma separated)" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="experience" value={editForm.experience || ''} onChange={handleEditChange} type="number" placeholder="Experience (years)" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="email" value={editForm.email || ''} onChange={handleEditChange} placeholder="Email" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="phone" value={editForm.phone || ''} onChange={handleEditChange} placeholder="Phone" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <input name="hourlyRate" value={editForm.hourlyRate || ''} onChange={handleEditChange} type="number" placeholder="Hourly Rate" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                  </div>
                ) : editTarget.type === 'sponsor' ? (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <input name="name" value={editForm.name || ''} onChange={handleEditChange} placeholder="Sponsor name" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Logo (upload or URL)</label>
                      <input type="file" accept="image/*" onChange={(e) => {
                        const file = e.target.files && e.target.files[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => setEditForm((prev: any) => ({ ...prev, image: reader.result }));
                        reader.readAsDataURL(file);
                      }} />
                      <input name="image" value={editForm.image || ''} onChange={handleEditChange} placeholder="or paste image URL" style={{ marginTop: 8, padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                      {editForm.image && <div style={{ marginTop: 8 }}><img src={editForm.image} alt="preview" style={{ width: 180, height: 80, objectFit: 'contain', borderRadius: 6 }} /></div>}
                    </div>
                    <input name="url" value={editForm.url || ''} onChange={handleEditChange} placeholder="Sponsor website URL" style={{ padding: 8, border: '1px solid #ddd', borderRadius: 6 }} />
                  </div>
                ) : null}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
                <button onClick={cancelEdit} style={{ padding: '0.6rem 1rem', backgroundColor: '#f0f0f0', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Cancel</button>
                <button onClick={saveEdit} style={{ padding: '0.6rem 1rem', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Save</button>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '2px solid #ddd' }}>
          <button
            onClick={() => setActiveTab('events')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'events' ? '#d85b4f' : 'white',
              color: activeTab === 'events' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Events
          </button>
          <button
            onClick={() => setActiveTab('players')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'players' ? '#d85b4f' : 'white',
              color: activeTab === 'players' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Players
          </button>
          <button
            onClick={() => setActiveTab('coaches')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'coaches' ? '#d85b4f' : 'white',
              color: activeTab === 'coaches' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Coaches
          </button>
          <button
            onClick={() => setActiveTab('sponsors')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'sponsors' ? '#d85b4f' : 'white',
              color: activeTab === 'sponsors' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Sponsors
          </button>
          <button
            onClick={() => setActiveTab('registrations')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'registrations' ? '#d85b4f' : 'white',
              color: activeTab === 'registrations' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Registrations
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'orders' ? '#d85b4f' : 'white',
              color: activeTab === 'orders' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab('rankings')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'rankings' ? '#d85b4f' : 'white',
              color: activeTab === 'rankings' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Rankings
          </button>
          <button
            onClick={() => setActiveTab('draws')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: activeTab === 'draws' ? '#d85b4f' : 'white',
              color: activeTab === 'draws' ? 'white' : '#1a1a1a',
              border: 'none',
              borderRadius: '6px 6px 0 0',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '1rem',
            }}
          >
            Draws
          </button>
        </div>

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Events ({events?.length || 0})</h2>
              <button
                onClick={() => {
                  setEventErrors({});
                  setShowEventForm(!showEventForm);
                  setEventForm({ name: '', date: '', location: '', category: 'National', status: 'Upcoming', background: '', description: '', participants: '' });
                }}
                style={{
                  padding: '0.6rem 1rem',
                  backgroundColor: '#d85b4f',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                {showEventForm ? '✕ Cancel' : '+ Add Event'}
              </button>
            </div>

            {/* Add Event Form */}
            {showEventForm && (
              <form onSubmit={addEvent} style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f9f7f4', borderRadius: '8px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Event Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={eventForm.name}
                      onChange={handleEventChange}
                      style={{ width: '100%', padding: '0.75rem', border: eventErrors.name ? '1px solid #e11' : '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                      placeholder="e.g., National Badminton Championship"
                    />
                    {eventErrors.name && <div style={{ color: '#b91c1c', marginTop: 6, fontSize: '0.85rem' }}>{eventErrors.name}</div>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={eventForm.date}
                      onChange={handleEventChange}
                      style={{ width: '100%', padding: '0.75rem', border: eventErrors.date ? '1px solid #e11' : '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                    />
                    {eventErrors.date && <div style={{ color: '#b91c1c', marginTop: 6, fontSize: '0.85rem' }}>{eventErrors.date}</div>}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Location</label>
                    <input
                      type="text"
                      name="location"
                      value={eventForm.location}
                      onChange={handleEventChange}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                      placeholder="e.g., Karachi Sports Complex"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Expected Participants</label>
                    <input
                      type="text"
                      name="participants"
                      value={eventForm.participants}
                      onChange={handleEventChange}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                      placeholder="e.g., 200 players"
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Category</label>
                    <select
                      name="category"
                      value={eventForm.category}
                      onChange={handleEventChange}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                    >
                      <option>National</option>
                      <option>Regional</option>
                      <option>Local</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Status</label>
                    <select
                      name="status"
                      value={eventForm.status}
                      onChange={handleEventChange}
                      style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                    >
                      <option>Upcoming</option>
                      <option>Ongoing</option>
                      <option>Completed</option>
                      <option>Delayed</option>
                      <option>Postponed</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Background (image URL)</label>
                    <input name="background" value={eventForm.background} onChange={handleEventChange} placeholder="https://..." style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }} />
                  </div>
                </div>
                <button
                  type="submit"
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: '#d85b4f',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  Add Event
                </button>
              </form>
            )}

            {/* Events List */}
            <div style={{ display: 'grid', gap: '1rem' }}>
              {events && events.length > 0 ? (
                events.map((event) => (
                  <div key={event.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', backgroundColor: '#f9f7f4' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: '0 0 0.5rem', fontWeight: 700 }}>{event.name}</h4>
                        <div style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{event.date} • {event.location}</div>
                        <div style={{ color: '#666', fontSize: '0.85rem' }}>
                          {event.type} • {event.participants} participants • <span style={{ fontWeight: 700, color: event.status === 'Ongoing' ? '#047857' : event.status === 'Completed' ? '#065f46' : event.status === 'Postponed' ? '#b45309' : '#1d4ed8' }}>{event.status || 'Upcoming'}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            openEditModalForEvent(event);
                          }}
                          type="button"
                          style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: '#f3f4f6',
                            color: '#111',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            openDeleteModal('event', event.id, event.name);
                          }}
                          type="button"
                          style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: '#fee',
                            color: '#c33',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Delete
                        </button>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            if (scorePanelEventId === event.id) setScorePanelEventId(null);
                            else setScorePanelEventId(event.id);
                          }}
                          type="button"
                          style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: scorePanelEventId === event.id ? '#065f46' : '#10b981',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '0.9rem',
                          }}
                        >
                          Live Score
                        </button>
                      </div>
                    </div>
                    {scorePanelEventId === event.id && (
                      <div style={{ marginTop: 12, background: 'white', padding: 12, borderRadius: 8, border: '1px solid #eee' }}>
                        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr 90px 1fr 90px 140px 160px', alignItems: 'center' }}>
                          <input placeholder="Team / Player A" value={scoreForm.aName} onChange={(e) => setScoreForm((s) => ({ ...s, aName: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ddd', width: '100%' }} />
                          <input placeholder="Score A" value={scoreForm.aScore} onChange={(e) => setScoreForm((s) => ({ ...s, aScore: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ddd', width: '100%' }} />
                          <input placeholder="Team / Player B" value={scoreForm.bName} onChange={(e) => setScoreForm((s) => ({ ...s, bName: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ddd', width: '100%' }} />
                          <input placeholder="Score B" value={scoreForm.bScore} onChange={(e) => setScoreForm((s) => ({ ...s, bScore: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ddd', width: '100%' }} />
                          <select value={(scoreMeta && scoreMeta.category) || 'Men Single'} onChange={(e) => setScoreMeta((s) => ({ ...s, category: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ddd', width: '100%' }}>
                            {event.categories && event.categories.length > 0 ? (
                              event.categories.map((c: string) => <option key={c} value={c}>{c}</option>)
                            ) : (
                              <>
                                <option>Men Single</option>
                                <option>Women Single</option>
                                <option>Men Double</option>
                                <option>Women Double</option>
                                <option>Mixed Double</option>
                              </>
                            )}
                          </select>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <input placeholder="Court #" value={(scoreMeta && scoreMeta.court) || ''} onChange={(e) => setScoreMeta((s) => ({ ...s, court: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ddd', width: 60 }} />
                            <select value={(scoreMeta && scoreMeta.status) || 'Ongoing'} onChange={(e) => setScoreMeta((s) => ({ ...s, status: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 8, border: '1px solid #ddd' }}>
                              <option>Ongoing</option>
                              <option>Finished</option>
                              <option>Postponed</option>
                            </select>
                          </div>
                          <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8 }}>
                            <button onClick={() => addScore(event.id)} style={{ padding: '0.5rem 0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: 8, fontWeight: 700 }}>Add</button>
                            <button onClick={() => clearScores(event.id)} style={{ padding: '0.5rem 0.75rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: 8, fontWeight: 700 }}>Clear</button>
                          </div>
                        </div>
                        <div id={`scores-container-${event.id}`} style={{ marginTop: 12, padding: '10px', background: 'white' }}>
                          {scores.length === 0 ? (
                            <div style={{ color: '#6b7280' }}>No scores yet.</div>
                          ) : (
                            <div style={{ display: 'grid', gap: 8 }}>
                              <h3 style={{ margin: '0 0 10px 0', display: 'none' }} className="pdf-title">{event.name} Scores</h3>
                              {scores.map((s) => (
                                <div key={s.id} style={{ padding: '0.5rem', borderRadius: 8, background: '#f8fafc', border: '1px solid #e6e6e6' }}>
                                  {editingScoreId === s.id ? (
                                    <div style={{ display: 'grid', gap: 8, gridTemplateColumns: '1fr 90px 1fr 90px 120px 100px', alignItems: 'center' }}>
                                      <input value={editingForm.aName} onChange={(e) => setEditingForm((f) => ({ ...f, aName: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 6, border: '1px solid #ddd' }} />
                                      <input value={editingForm.aScore} onChange={(e) => setEditingForm((f) => ({ ...f, aScore: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 6, border: '1px solid #ddd' }} />
                                      <input value={editingForm.bName} onChange={(e) => setEditingForm((f) => ({ ...f, bName: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 6, border: '1px solid #ddd' }} />
                                      <input value={editingForm.bScore} onChange={(e) => setEditingForm((f) => ({ ...f, bScore: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 6, border: '1px solid #ddd' }} />
                                      <select value={editingForm.category || 'Men Single'} onChange={(e) => setEditingForm((f) => ({ ...f, category: e.target.value }))} style={{ padding: '0.5rem', borderRadius: 6, border: '1px solid #ddd' }}>
                                        {event.categories && event.categories.length > 0 ? (
                                          event.categories.map((c: string) => <option key={c} value={c}>{c}</option>)
                                        ) : (
                                          <>
                                            <option>Men Single</option>
                                            <option>Women Single</option>
                                            <option>Men Double</option>
                                            <option>Women Double</option>
                                            <option>Mixed Double</option>
                                          </>
                                        )}
                                      </select>
                                      <div style={{ display: 'flex', gap: 8 }}>
                                        <input value={editingForm.court} onChange={(e) => setEditingForm((f) => ({ ...f, court: e.target.value }))} style={{ padding: '0.45rem', borderRadius: 6, border: '1px solid #ddd', width: 40 }} />
                                        <select value={editingForm.status} onChange={(e) => setEditingForm((f) => ({ ...f, status: e.target.value }))} style={{ padding: '0.45rem', borderRadius: 6, border: '1px solid #ddd' }}>
                                          <option>Ongoing</option>
                                          <option>Finished</option>
                                          <option>Postponed</option>
                                        </select>
                                      </div>
                                      <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8, marginTop: 6 }}>
                                        <button onClick={() => saveEditedScore(event.id)} style={{ padding: '0.45rem 0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: 6 }}>Save</button>
                                        <button onClick={cancelScoreEdit} style={{ padding: '0.45rem 0.75rem', background: '#e5e7eb', color: '#111', border: 'none', borderRadius: 6 }}>Cancel</button>
                                        <button onClick={() => deleteScore(event.id, s.id)} style={{ padding: '0.45rem 0.75rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: 6 }}>Delete</button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                      <div style={{ fontWeight: 700 }}>
                                        <span style={{ color: 'var(--pbf-primary)', marginRight: 8 }}>[{s.category || 'Men Single'}]</span>
                                        {s.court ? `Court ${s.court} — ` : ''}{s.aName} vs {s.bName} <span style={{ fontWeight: 600, color: '#374151', marginLeft: 8 }}>[{s.status}]</span>
                                      </div>
                                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                                        <div style={{ fontWeight: 800 }}>{s.aScore} — {s.bScore}</div>
                                        <button onClick={() => startEditScore(s)} style={{ padding: '0.35rem 0.6rem', background: '#f3f4f6', border: 'none', borderRadius: 6 }}>Edit</button>
                                        <button onClick={() => deleteScore(event.id, s.id)} style={{ padding: '0.35rem 0.6rem', background: '#fee', border: 'none', borderRadius: 6 }}>Delete</button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>
                  No events yet. Add your first event!
                </div>
              )}
            </div>
          </div>
        )}

        {/* Players Tab */}
        {activeTab === 'players' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Players ({players?.length || 0})</h2>
              <div>
                <button onClick={openAddPlayer} style={{ padding: '0.6rem 1rem', backgroundColor: '#d85b4f', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>+ Add Player</button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {players && players.length > 0 ? (
                players.map((player) => (
                  <div key={player.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: '#f9f7f4', borderRadius: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={player.image} alt={player.name} style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>{player.name}</div>
                        <div style={{ color: '#666', fontSize: '0.9rem' }}>{player.region} • {player.club}</div>
                        <div style={{ color: '#666', fontSize: '0.85rem' }}>National: {player.nationalRanking} • Local: {player.localRanking}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => openEditModalForPlayer(player)} style={{ padding: '0.5rem 1rem', backgroundColor: '#f3f4f6', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>Edit</button>
                      <button onClick={() => openDeleteModal('player', player.id, player.name)} style={{ padding: '0.5rem 1rem', backgroundColor: '#fee', color: '#c33', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>Delete</button>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>No players yet.</div>
              )}
            </div>
          </div>
        )}

        {/* Coaches Tab */}
        {activeTab === 'coaches' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Coaches ({coaches?.length || 0})</h2>
              <div>
                <button onClick={openAddCoach} style={{ padding: '0.6rem 1rem', backgroundColor: '#d85b4f', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>+ Add Coach</button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {coaches && coaches.length > 0 ? (
                coaches.map((coach) => (
                  <div key={coach.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: '#f9f7f4', borderRadius: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={coach.image} alt={coach.name} style={{ width: 64, height: 64, borderRadius: 8, objectFit: 'cover' }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>{coach.name}</div>
                        <div style={{ color: '#666', fontSize: '0.9rem' }}>{coach.region} • {coach.certification}</div>
                        <div style={{ color: '#666', fontSize: '0.85rem' }}>Experience: {coach.experience} yrs • Rate: {coach.hourlyRate || 'N/A'}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => openEditModalForCoach(coach)} style={{ padding: '0.5rem 1rem', backgroundColor: '#f3f4f6', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>Edit</button>
                      <button onClick={() => openDeleteModal('coach', coach.id, coach.name)} style={{ padding: '0.5rem 1rem', backgroundColor: '#fee', color: '#c33', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>Delete</button>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>No coaches yet.</div>
              )}
            </div>
          </div>
        )}

        {/* Rankings Tab */}
        {activeTab === 'rankings' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Player Rankings ({rankings.length})</h2>
            </div>

            {/* Edit Modal */}
            {editingPlayer && (
              <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
              }}>
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '12px',
                  maxWidth: '500px',
                  width: '90%',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                }}>
                  <h3 style={{ margin: '0 0 1.5rem', fontSize: '1.3rem', fontWeight: 700 }}>
                    Edit Ranking - {editingPlayer.name}
                  </h3>

                  <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>National Ranking</label>
                      <input
                        type="number"
                        name="nationalRanking"
                        value={rankingForm.nationalRanking}
                        onChange={handleRankingChange}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Local Ranking</label>
                      <input
                        type="number"
                        name="localRanking"
                        value={rankingForm.localRanking}
                        onChange={handleRankingChange}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Matches Won</label>
                      <input
                        type="number"
                        name="matchesWon"
                        value={rankingForm.matchesWon}
                        onChange={handleRankingChange}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Matches Lost</label>
                      <input
                        type="number"
                        name="matchesLost"
                        value={rankingForm.matchesLost}
                        onChange={handleRankingChange}
                        style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px', boxSizing: 'border-box' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => setEditingPlayer(null)}
                      style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: '#f0f0f0',
                        color: '#666',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 600,
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveRankingUpdate}
                      style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: '#d85b4f',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: 600,
                      }}
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Rankings List */}
            <div style={{ display: 'grid', gap: '1rem' }}>
              {[...rankings].sort((a, b) => a.nationalRanking - b.nationalRanking).map((player, index) => (
                <div
                  key={player.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    padding: '1rem',
                    backgroundColor: '#f9f7f4',
                    borderRadius: '8px',
                    border: index < 3 ? '2px solid #d85b4f' : '1px solid #ddd',
                  }}
                >
                  {/* Rank Badge */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '50px',
                      height: '50px',
                      backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : '#e0e0e0',
                      borderRadius: '50%',
                      fontWeight: 700,
                      fontSize: '1.2rem',
                      color: '#1a1a1a',
                    }}
                  >
                    {index + 1}
                  </div>

                  {/* Player Image */}
                  <img
                    src={player.image}
                    alt={player.name}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '6px',
                      objectFit: 'cover',
                    }}
                  />

                  {/* Player Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: '#1a1a1a' }}>{player.name}</div>
                    <div style={{ color: '#666', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                      {player.region} • {player.club}
                    </div>
                  </div>

                  {/* Stats */}
                  <div style={{ textAlign: 'right', color: '#666', fontSize: '0.9rem' }}>
                    <div>{player.matchesWon}W - {player.matchesLost}L</div>
                    <div style={{ fontWeight: 700, color: '#d85b4f', marginTop: '0.25rem' }}>
                      Rank #{player.nationalRanking}
                    </div>
                  </div>

                  {/* Edit Button */}
                  <button
                    onClick={() => startEditingPlayer(player)}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: '#d85b4f',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sponsors Tab */}
        {activeTab === 'sponsors' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Sponsors ({sponsors?.length || 0})</h2>
              <div>
                <button onClick={openAddSponsor} style={{ padding: '0.6rem 1rem', backgroundColor: '#d85b4f', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>+ Add Sponsor</button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
              {sponsors && sponsors.length > 0 ? (
                sponsors.map((s) => (
                  <div key={s.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', backgroundColor: '#f9f7f4', textAlign: 'center' }}>
                    <img src={s.image} alt={s.name} style={{ width: '100%', height: 80, objectFit: 'contain', marginBottom: 8 }} />
                    <div style={{ fontWeight: 700 }}>{s.name}</div>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8 }}>
                      <button onClick={() => openEditModalForSponsor(s)} style={{ padding: '0.5rem 1rem', backgroundColor: '#f3f4f6', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>Edit</button>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem', color: '#999' }}>No sponsors yet.</div>
              )}
            </div>
          </div>
        )}

        {/* Registrations Tab */}
        {activeTab === 'registrations' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Event Registrations ({registrations?.length || 0})</h2>
            </div>

            {registrations && registrations.length > 0 ? (
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                {events.map((event) => {
                  const eventRegs = registrations.filter((r) => r.eventId === event.id);
                  if (eventRegs.length === 0) return null;

                  return (
                    <div key={event.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9f7f4' }}>
                      <div style={{ marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#d85b4f', marginBottom: '0.25rem' }}>{event.name}</h3>
                        <div style={{ fontSize: '0.9rem', color: '#666' }}>{event.date} • {event.location}</div>
                        <div style={{ fontSize: '0.85rem', color: '#999', marginTop: '0.25rem' }}>{eventRegs.length} registration{eventRegs.length !== 1 ? 's' : ''}</div>
                      </div>

                      <div style={{ display: 'grid', gap: '0.75rem' }}>
                        {eventRegs.map((reg) => (
                          <div key={reg.id} style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '6px', border: '1px solid #eee', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'center' }}>
                            <div>
                              <div style={{ fontSize: '0.85rem', color: '#999' }}>Name</div>
                              <div style={{ fontWeight: 600 }}>{reg.participantName}</div>
                            </div>
                            <div>
                              <div style={{ fontSize: '0.85rem', color: '#999' }}>Email</div>
                              <div style={{ fontSize: '0.9rem' }}>{reg.email}</div>
                            </div>
                            <div>
                              <div style={{ fontSize: '0.85rem', color: '#999' }}>Status</div>
                              <select
                                value={reg.status || 'Registered'}
                                onChange={(e) => updateRegistrationStatus(reg.id, e.target.value)}
                                style={{
                                  padding: '0.5rem',
                                  borderRadius: '4px',
                                  border: '1px solid #ddd',
                                  fontWeight: 600,
                                  backgroundColor:
                                    (reg.status === 'Confirmed' || (reg.status === 'Registered' && !reg.status)) ? '#e6ffef' :
                                      reg.status === 'Cancelled' ? '#fee' :
                                        '#fff',
                                  color:
                                    (reg.status === 'Confirmed' || (reg.status === 'Registered' && !reg.status)) ? '#0b7f3b' :
                                      reg.status === 'Cancelled' ? '#c33' :
                                        '#333',
                                }}
                              >
                                <option value="Registered">Registered</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </div>
                            <button
                              onClick={() => deleteRegistration(reg.id)}
                              style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: '#fee',
                                color: '#c33',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontWeight: 600,
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>No registrations yet.</div>
            )}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Orders ({orders?.length || 0})</h2>
            </div>

            {orders && orders.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #ddd', backgroundColor: '#f9f7f4' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700 }}>Order #</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700 }}>Customer</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700 }}>Items</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700 }}>Total</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700 }}>Date</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700 }}>Status</th>
                      <th style={{ padding: '1rem', textAlign: 'center', fontWeight: 700 }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: '1rem', fontSize: '0.9rem', fontWeight: 600 }}>{order.orderNumber}</td>
                        <td style={{ padding: '1rem', fontSize: '0.9rem' }}>
                          <div style={{ fontWeight: 600 }}>{order.userName}</div>
                          <div style={{ color: '#999', fontSize: '0.85rem' }}>{order.email}</div>
                        </td>
                        <td style={{ padding: '1rem', fontSize: '0.9rem' }}>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</td>
                        <td style={{ padding: '1rem', fontSize: '0.9rem', fontWeight: 600, color: '#d85b4f' }}>PKR {formatCurrency(order.total)}</td>
                        <td style={{ padding: '1rem', fontSize: '0.9rem', color: '#666' }}>{formatDate(order.createdAt)}</td>
                        <td style={{ padding: '1rem' }}>
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            style={{
                              padding: '0.4rem 0.6rem',
                              borderRadius: '4px',
                              border: '1px solid #ddd',
                              fontWeight: 600,
                              fontSize: '0.85rem',
                              backgroundColor:
                                order.status === 'Delivered' ? '#e6ffef' :
                                  order.status === 'Cancelled' ? '#fee' :
                                    order.status === 'Shipped' ? '#dbeafe' :
                                      '#fef3e2',
                              color:
                                order.status === 'Delivered' ? '#0b7f3b' :
                                  order.status === 'Cancelled' ? '#c33' :
                                    order.status === 'Shipped' ? '#0369a1' :
                                      '#b45309',
                            }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                          <button
                            onClick={() => deleteOrder(order.id)}
                            style={{
                              padding: '0.4rem 0.8rem',
                              backgroundColor: '#fee',
                              color: '#c33',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontWeight: 600,
                              fontSize: '0.85rem',
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#999' }}>No orders yet.</div>
            )}
          </div>
        )}

        {/* Draws Tab */}
        {activeTab === 'draws' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Tournament Draws Setup</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) minmax(200px, 1fr) minmax(100px, 1fr)', gap: '1.5rem', marginBottom: '2rem', backgroundColor: '#f9f7f4', padding: '1.5rem', borderRadius: 8 }}>
              <div>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Select Event</label>
                <select value={drawEventId} onChange={e => { setDrawEventId(e.target.value); setDrawCategory(''); }} style={{ width: '100%', padding: '0.75rem', borderRadius: 6, border: '1px solid #ddd' }}>
                  <option value="">-- Choose Event --</option>
                  {events.map((ev: any) => <option key={ev.id} value={ev.id}>{ev.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Select Category</label>
                <select value={drawCategory} onChange={e => setDrawCategory(e.target.value)} disabled={!drawEventId} style={{ width: '100%', padding: '0.75rem', borderRadius: 6, border: '1px solid #ddd' }}>
                  <option value="">-- Choose Category --</option>
                  {drawEventId && (events.find(ev => ev.id === drawEventId)?.categories || ['Men Single']).map((cat: string) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Draw Size (Players)</label>
                <select value={drawSize} onChange={e => {
                  const newSize = parseInt(e.target.value);
                  setDrawSize(newSize);
                  setDrawPlayers(prev => {
                    const treeSize = newSize * 2 - 1;
                    const next = Array(treeSize).fill('');
                    for (let i = 0; i < Math.min(prev.length, treeSize); i++) {
                      if (prev[i] !== undefined) next[i] = prev[i];
                    }
                    return next;
                  });
                }} disabled={!drawEventId || !drawCategory} style={{ width: '100%', padding: '0.75rem', borderRadius: 6, border: '1px solid #ddd' }}>
                  <option value={4}>4</option>
                  <option value={8}>8</option>
                  <option value={16}>16</option>
                  <option value={32}>32</option>
                  <option value={64}>64</option>
                  <option value={128}>128</option>
                </select>
              </div>
            </div>

            {drawEventId && drawCategory && (
              <div style={{ border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>Configure Round 1 (Seeds & Participants)</h3>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={downloadDrawAsPdf} style={{ padding: '0.7rem 1.5rem', backgroundColor: '#f59e0b', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Download All categories PDF</button>
                    <button onClick={handleSaveDraw} style={{ padding: '0.7rem 1.5rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>Save Draw</button>
                  </div>
                </div>

                <div id="draw-container" style={{ display: 'flex', overflowX: 'auto', paddingBottom: '2rem', paddingRight: '2rem', paddingTop: '1.5rem', backgroundColor: 'white' }}>
                  {Array.from({ length: Math.log2(drawSize) }).map((_, roundIndex) => {
                    const matchCount = drawSize / Math.pow(2, roundIndex + 1);
                    const isFinal = matchCount === 1;
                    const isSemi = matchCount === 2;
                    const roundName = isFinal ? 'Finals' : isSemi ? 'Semifinals' : `Round of ${matchCount * 2}`;

                    return (
                      <div key={roundIndex} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: '260px', position: 'relative' }}>
                        <div style={{ fontWeight: 700, color: isFinal ? 'var(--pbf-accent)' : '#64748b', marginBottom: '1.5rem', textAlign: 'center', position: 'absolute', top: -30, width: '100%' }}>{roundName}</div>

                        {Array.from({ length: matchCount }).map((_, matchIndex) => {
                          const isTop = matchIndex % 2 === 0;
                          const hasNextRound = !isFinal;

                          let currentRoundStart = 0;
                          for (let r = 0; r < roundIndex; r++) {
                            currentRoundStart += drawSize / Math.pow(2, r);
                          }
                          const nodeIdx1 = currentRoundStart + matchIndex * 2;
                          const nodeIdx2 = currentRoundStart + matchIndex * 2 + 1;

                          // Lookahead logic for color coding
                          const nextRoundStart = currentRoundStart + (drawSize / Math.pow(2, roundIndex));
                          const winnerNodeIdx = nextRoundStart + matchIndex;

                          const val1 = drawPlayers[nodeIdx1];
                          const val2 = drawPlayers[nodeIdx2];
                          const winnerVal = hasNextRound ? drawPlayers[winnerNodeIdx] : (isFinal ? drawPlayers[drawSize * 2 - 2] : null);

                          // Determine winner/loser statuses based on identity in the next round slot (or final winner box)
                          const hasAdvancedSlot = hasNextRound || isFinal;
                          const isP1Winner = hasAdvancedSlot && val1 && val1.trim() !== '' && winnerVal === val1;
                          const isP2Winner = hasAdvancedSlot && val2 && val2.trim() !== '' && winnerVal === val2;

                          // If one won, the other lost (assuming they have a name)
                          const isP1Loser = isP2Winner && val1 && val1.trim() !== '';
                          const isP2Loser = isP1Winner && val2 && val2.trim() !== '';

                          const bg1 = isP1Winner ? '#dcfce7' : isP1Loser ? '#fee2e2' : '#fff';
                          const bg2 = isP2Winner ? '#dcfce7' : isP2Loser ? '#fee2e2' : '#fff';

                          return (
                            <div key={matchIndex} style={{ position: 'relative', padding: isFinal ? '1rem 0' : '0.75rem 0', paddingRight: hasNextRound ? '2rem' : 0, display: 'flex', alignItems: 'center', flex: 1, minHeight: `${100 * Math.pow(1.5, roundIndex)}px` }}>
                              <div style={{ width: '100%', border: isFinal ? '2px solid var(--pbf-accent)' : '1px solid #cbd5e1', borderRadius: 8, background: isFinal ? '#fff' : '#f8fafc', boxShadow: isFinal ? '0 4px 12px rgba(0,0,0,0.1)' : '0 1px 3px rgba(0,0,0,0.05)', position: 'relative', zIndex: 2 }}>

                                <div style={{ padding: '0.4rem', borderBottom: '1px solid #e2e8f0', backgroundColor: bg1, borderTopLeftRadius: 8, borderTopRightRadius: 8, transition: 'background-color 0.2s ease' }}>
                                  <input
                                    placeholder={roundIndex === 0 ? "Player / Seed 1" : "Winner"}
                                    value={drawPlayers[nodeIdx1] || ''}
                                    onChange={e => {
                                      const v = e.target.value.toUpperCase();
                                      setDrawPlayers(prev => {
                                        const next = [...prev];
                                        next[nodeIdx1] = v;
                                        return next;
                                      });
                                    }}
                                    style={{ padding: '0.4rem', border: '1px solid #cbd5e1', borderRadius: 4, width: '100%', boxSizing: 'border-box', fontSize: '0.85rem', backgroundColor: bg1 === '#fff' ? '#fff' : 'rgba(255,255,255,0.5)', transition: 'background-color 0.2s ease', textTransform: 'uppercase' }}
                                  />
                                </div>
                                <div style={{ padding: '0.4rem', backgroundColor: bg2, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, transition: 'background-color 0.2s ease' }}>
                                  <input
                                    placeholder={roundIndex === 0 ? "Player / BYE" : "Winner"}
                                    value={drawPlayers[nodeIdx2] || ''}
                                    onChange={e => {
                                      const v = e.target.value.toUpperCase();
                                      setDrawPlayers(prev => {
                                        const next = [...prev];
                                        next[nodeIdx2] = v;
                                        return next;
                                      });
                                    }}
                                    style={{ padding: '0.4rem', border: '1px solid #cbd5e1', borderRadius: 4, width: '100%', boxSizing: 'border-box', fontSize: '0.85rem', backgroundColor: bg2 === '#fff' ? '#fff' : 'rgba(255,255,255,0.5)', transition: 'background-color 0.2s ease', textTransform: 'uppercase' }}
                                  />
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

                  {/* Final Winner Box */}
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: '220px', position: 'relative' }}>
                    <div style={{ fontWeight: 800, color: 'var(--pbf-secondary)', marginBottom: '1.5rem', textAlign: 'center', position: 'absolute', top: -30, width: '100%' }}>Winner</div>

                    <div style={{ position: 'relative', padding: '1rem 0', display: 'flex', alignItems: 'center' }}>
                      <div style={{ width: '100%', border: '2px solid var(--pbf-secondary)', borderRadius: 8, background: '#fff', boxShadow: '0 8px 16px rgba(0,0,0,0.15)', position: 'relative', zIndex: 2, overflow: 'hidden' }}>

                        <div style={{ padding: '0.8rem', backgroundColor: 'var(--pbf-secondary)', color: 'white', textAlign: 'center', fontWeight: 700, fontSize: '0.9rem' }}>
                          Champion
                        </div>
                        <div style={{ padding: '0.6rem', backgroundColor: '#fff' }}>
                          <input
                            placeholder="Final Winner"
                            value={drawPlayers[drawSize * 2 - 2] || ''}
                            onChange={e => {
                              const v = e.target.value.toUpperCase();
                              setDrawPlayers(prev => {
                                const next = [...prev];
                                next[drawSize * 2 - 2] = v;
                                return next;
                              });
                            }}
                            style={{ padding: '0.6rem', border: '1px solid #cbd5e1', borderRadius: 4, width: '100%', boxSizing: 'border-box', fontSize: '1rem', fontWeight: 700, textAlign: 'center', color: '#111', textTransform: 'uppercase' }}
                          />
                        </div>

                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
