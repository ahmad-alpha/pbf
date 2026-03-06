"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

export default function Header() {
  const { user, isAuthenticated } = useAuth();

  const defaultBrand = { title: 'PBF', subtitle: 'Pakistan Badminton Federation', logo: '', logoName: '' };
  const [brand, setBrand] = useState<{ logo?: string; title?: string; subtitle?: string; logoName?: string }>(defaultBrand);

  // Load brand from localStorage on client mount to keep server/client markup identical
  useEffect(() => {
    try {
      const raw = localStorage.getItem('pbf_brand');
      if (raw) setBrand(JSON.parse(raw));
    } catch {}

    const onStorage = () => {
      try {
        const raw2 = localStorage.getItem('pbf_brand');
        if (raw2) setBrand(JSON.parse(raw2));
        else setBrand(defaultBrand);
      } catch {}
    };

    const onCustom = (e: any) => {
      try {
        if (e && e.detail) {
          console.log('pbf_brand_updated event received in Header', e.detail);
          setBrand(e.detail);
        }
      } catch {}
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('pbf_brand_updated', onCustom as EventListener);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pbf_brand_updated', onCustom as EventListener);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container-custom inner">
        <Link href="/" className="brand" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
          {brand.logo ? (
            <img src={brand.logo} alt={brand.title || 'PBF'} style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: 8 }} />
          ) : (
            <div className="logo" style={{ width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.125rem' }}>{brand.title || 'PBF'}</div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <div style={{ fontWeight: 800, fontSize: '1rem' }}>{brand.title || 'PBF'}</div>
            <div style={{ fontSize: '0.85rem', color: '#666' }}>{brand.subtitle}</div>
            {brand.logoName && <div style={{ fontSize: '0.75rem', color: '#666', marginTop: 2 }}>{brand.logoName}</div>}
          </div>
        </Link>

        <nav className="nav" role="navigation" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/players">Players</Link>
          <Link href="/coaches">Coaches</Link>
          <Link href="/events">Events</Link>
          <Link href="/rankings">Rankings</Link>
        </nav>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexShrink: 0 }}>
          <Link href="/profile" style={{ textDecoration: 'none', color: 'var(--pbf-dark-light)', fontWeight: 500, fontSize: '0.8125rem', padding: '0.5rem', borderRadius: '0.5rem' }}>Profile</Link>

          {!isAuthenticated ? (
            <Link href="/auth/login" className="cta" style={{ fontSize: '0.8125rem', padding: '0.625rem 1rem', whiteSpace: 'nowrap' }}>Join / Login</Link>
          ) : (
            user?.role === 'admin' ? (
              <Link href="/admin" className="cta" style={{ fontSize: '0.8125rem', padding: '0.625rem 1rem', whiteSpace: 'nowrap' }}>Admin</Link>
            ) : (
              <Link href="/auth/login" className="cta" style={{ fontSize: '0.8125rem', padding: '0.625rem 1rem', whiteSpace: 'nowrap' }}>Account</Link>
            )
          )}
        </div>
      </div>
    </header>
  );
}
