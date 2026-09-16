'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, logout, getUser } from '@/lib/api';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/login');
      return;
    }
    setUser(getUser());
  }, [router]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      {/* Top nav */}
      <header style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        padding: '0 1.5rem',
        height: 60,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 100,
        backdropFilter: 'blur(12px)',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(245,158,11,0.05))',
            border: '1.5px solid rgba(245,158,11,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 36 36" fill="none">
              <path d="M18 3L33 12V24L18 33L3 24V12L18 3Z" stroke="#f59e0b" strokeWidth="2" fill="none" />
              <circle cx="18" cy="18" r="5" fill="#f59e0b" />
            </svg>
          </div>
          <div>
            <span style={{ fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.01em' }} className="text-gradient">
              Eagle Eye
            </span>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.7rem', marginLeft: '0.4rem', fontWeight: 500 }}>
              2027
            </span>
          </div>
        </div>

        {/* Live indicator + user */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="live-dot" />
            <span style={{ fontSize: '0.72rem', color: 'var(--color-success)', fontWeight: 600, letterSpacing: '0.06em' }}>LIVE</span>
          </div>
          {user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{user.name}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--color-gold)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  {user.role}
                </div>
              </div>
              <button className="btn-ghost" onClick={logout} style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem' }}>
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      <main style={{ flex: 1, padding: '1.5rem', maxWidth: 1600, margin: '0 auto', width: '100%' }}>
        {children}
      </main>
    </div>
  );
}
