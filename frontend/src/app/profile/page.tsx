'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('pbf_user');
      if (raw) {
        const userData = JSON.parse(raw);
        setProfile(userData);
        setFormData(userData);
      }
    } catch {}
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (!loading && !profile) {
      router.push('/auth/login');
    }
  }, [loading, profile, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setFormData((prev: any) => ({ ...prev, avatar: result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setProfile(formData);
    try {
      localStorage.setItem('pbf_user', JSON.stringify(formData));
    } catch {}
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem('pbf_user');
    window.location.href = '/';
  };

  if (loading) {
    return (
      <main className="section">
        <div className="container-custom">Loading...</div>
      </main>
    );
  }

  if (!profile) return null; // redirect handled in effect

  return (
    <main className="section">
      <div className="container-custom" style={{ maxWidth: 800 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>My Profile</h1>
          <Link href="/" style={{ color: 'var(--pbf-primary)', textDecoration: 'none', fontWeight: 600 }}>← Back to Home</Link>
        </div>

        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ display: 'inline-block', marginBottom: '1rem' }}>
              <img src={formData.avatar || 'https://via.placeholder.com/150x150?text=Avatar'} alt="avatar" style={{ width: 120, height: 120, borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--pbf-primary)' }} />
            </div>
            {isEditing && (
              <div style={{ marginTop: '0.75rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Upload Avatar</label>
                <input type="file" accept="image/*" onChange={handleAvatarChange} />
              </div>
            )}
          </div>

          {!isEditing ? (
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ color: 'var(--pbf-gray)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Full Name</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>{profile.name || 'N/A'}</div>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ color: 'var(--pbf-gray)', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Email</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700 }}>{profile.email || 'N/A'}</div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setIsEditing(true)} className="btn btn-primary">Edit Profile</button>
                <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Full Name</label>
                <input name="name" value={formData.name || ''} onChange={handleInputChange} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>Email</label>
                <input name="email" value={formData.email || ''} onChange={handleInputChange} type="email" style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '6px' }} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={handleSave} className="btn btn-primary">Save Changes</button>
                <button onClick={handleCancel} className="btn">Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
