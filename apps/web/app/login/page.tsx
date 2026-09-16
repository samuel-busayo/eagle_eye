'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { login, isAuthenticated } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) router.replace('/dashboard');
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch {
      setError('Invalid credentials. Try director@demo.com / Eagle2027!');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      {/* Background atmospheric glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 70%), radial-gradient(ellipse 40% 30% at 80% 80%, rgba(13,148,136,0.04) 0%, transparent 60%)'
      }} />

      {/* Subtle grid pattern */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.03,
        backgroundImage: 'linear-gradient(var(--color-gold) 1px, transparent 1px), linear-gradient(90deg, var(--color-gold) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="animate-fade-in" style={{ width: '100%', maxWidth: 420, padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
        {/* Logo mark */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 72, height: 72, borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05))',
            border: '2px solid rgba(245,158,11,0.4)',
            marginBottom: '1.25rem',
            boxShadow: '0 0 40px rgba(245,158,11,0.15)',
          }}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M18 3L33 12V24L18 33L3 24V12L18 3Z" stroke="#f59e0b" strokeWidth="1.5" fill="none" />
              <circle cx="18" cy="18" r="5" fill="#f59e0b" opacity="0.9" />
              <path d="M18 8L18 11M18 25L18 28M8 18L11 18M25 18L28 18" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            <span className="text-gradient">Eagle Eye</span>
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.4rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500 }}>
            2027 Campaign Intelligence
          </p>
        </div>

        {/* Login card */}
        <div className="card card-glow" style={{ padding: '2rem' }}>
          <p className="section-label" style={{ marginBottom: '1.5rem' }}>Director Access</p>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.4rem', fontWeight: 500 }}>
                Email
              </label>
              <input
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="director@demo.com"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.4rem', fontWeight: 500 }}>
                Password
              </label>
              <input
                type="password"
                className="input-field"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                borderRadius: 'var(--radius-sm)', padding: '0.625rem 0.875rem',
                fontSize: '0.8rem', color: '#fca5a5',
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ marginTop: '0.5rem', width: '100%', opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Authenticating…' : 'Access Dashboard →'}
            </button>
          </form>
        </div>

        {/* Demo hint */}
        <p style={{ textAlign: 'center', marginTop: '1.25rem', color: 'var(--color-text-dim)', fontSize: '0.72rem', letterSpacing: '0.02em' }}>
          Demo credentials: <span style={{ color: 'var(--color-text-muted)' }}>director@demo.com</span> · <span style={{ color: 'var(--color-text-muted)' }}>Eagle2027!</span>
        </p>
      </div>
    </main>
  );
}
