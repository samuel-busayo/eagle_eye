'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { login, isAuthenticated } from '@/lib/api';
import {
  ArrowRight,
  Lock,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  Radio,
  ScanLine,
  Activity,
  Zap,
  Globe,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('director@demo.com');
  const [password, setPassword] = useState('Eagle2027!');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (isAuthenticated()) router.replace('/dashboard');
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      window.location.href = '/dashboard';
    } catch {
      setError(
        'Unable to authenticate with the supplied credentials. Please verify your email and password.'
      );
      setLoading(false);
    }
  }

  function handleAutoFill() {
    setEmail('director@demo.com');
    setPassword('Eagle2027!');
    setError('');
  }

  return (
    <main
      className="relative min-h-screen w-full flex flex-col lg:flex-row bg-[#060B14] overflow-hidden"
      style={{ fontFamily: "'Outfit', 'Inter', sans-serif" }}
    >
      {/* ═══════════════════════════════════════════════════════════
          LEFT COLUMN — Solid Dark Sentinel Container
          Explicit inline styles guarantee luxury padding & margins
         ═══════════════════════════════════════════════════════════ */}
      <section
        className="relative z-20 flex min-h-screen w-full flex-col justify-between overflow-y-auto bg-[#060B14] lg:w-[560px] xl:w-[600px] border-r border-white/[0.08] custom-scrollbar"
        style={{
          padding: '36px 44px',
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateX(0)' : 'translateX(-24px)',
          transition: 'opacity 0.5s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)',
          boxShadow: '28px 0 60px -10px rgba(0,0,0,0.85)',
        }}
      >
        {/* Top: Official Brand Logo & Identity */}
        <div
          className="flex items-center justify-between"
          style={{
            marginBottom: '32px',
            paddingBottom: '24px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="flex items-center gap-4 group cursor-default">
            <div
              className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#F5B72B]/35 p-1.5 transition-transform duration-300 group-hover:scale-105"
              style={{
                background:
                  'linear-gradient(135deg, rgba(245,183,43,0.18) 0%, rgba(6,11,20,0.85) 100%)',
                boxShadow: '0 0 28px rgba(245,183,43,0.22)',
              }}
            >
              <img src="/logo.png" alt="Eagle Eye Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div
                style={{
                  fontSize: '15px',
                  fontWeight: 900,
                  letterSpacing: '0.22em',
                  color: '#FFFFFF',
                }}
              >
                EAGLE EYE
              </div>
              <div
                style={{
                  marginTop: '2px',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: '#F5B72B',
                }}
              >
                2027 ELECTION INTELLIGENCE
              </div>
            </div>
          </div>

          <div
            className="hidden sm:flex items-center gap-2 rounded-xl border border-white/[0.12] leading-normal"
            style={{
              background: 'rgba(255,255,255,0.04)',
              padding: '8px 16px',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: '#8FA8C8',
            }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00E599]" />
            SECURE NODE
          </div>
        </div>

        {/* Center: Main Elevated Login Card with Generous Margins & Padding */}
        <div
          className="my-auto w-full"
          style={{
            maxWidth: '480px',
            margin: 'auto',
            padding: '40px 36px',
            borderRadius: '24px',
            background: 'linear-gradient(180deg, rgba(14,23,40,0.85) 0%, rgba(8,14,26,0.95) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
          }}
        >
          {/* Header Badge & Title */}
          <div style={{ marginBottom: '28px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '10px',
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                color: '#00F0FF',
                fontSize: '11px',
                fontWeight: 900,
                letterSpacing: '0.16em',
                marginBottom: '14px',
              }}
            >
              <ScanLine size={14} className="text-[#00F0FF]" />
              DIRECTOR CONSOLE
            </div>
            <h1
              style={{
                fontSize: '2.4rem',
                fontWeight: 900,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: '#FFFFFF',
                margin: '0 0 10px 0',
              }}
            >
              Welcome back.
            </h1>
            <p
              style={{
                fontSize: '14px',
                lineHeight: '1.6',
                color: '#8FA8C8',
                margin: 0,
              }}
            >
              Sign in to access the Abia North command centre & live collation telemetry.
            </p>
          </div>

          {/* Form with explicit padding & margins */}
          <form onSubmit={handleSubmit}>
            {/* Email field */}
            <div style={{ marginBottom: '22px' }}>
              <label
                htmlFor="director-email"
                style={{
                  display: 'block',
                  fontSize: '11px',
                  fontWeight: 900,
                  letterSpacing: '0.16em',
                  color: '#8FA8C8',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                OFFICIAL EMAIL
              </label>
              <div className="relative" style={{ width: '100%' }}>
                <Mail
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '18px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#64748B',
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                />
                <input
                  id="director-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="director@demo.com"
                  style={{
                    width: '100%',
                    height: '54px',
                    paddingLeft: '52px',
                    paddingRight: '20px',
                    paddingTop: '14px',
                    paddingBottom: '14px',
                    borderRadius: '14px',
                    fontSize: '14px',
                    color: '#FFFFFF',
                    background: '#0A111E',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#F5B72B';
                    e.currentTarget.style.boxShadow = '0 0 0 4px rgba(245, 183, 43, 0.14)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            {/* Password field */}
            <div style={{ marginBottom: '24px' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <label
                  htmlFor="director-password"
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    fontWeight: 900,
                    letterSpacing: '0.16em',
                    color: '#8FA8C8',
                    textTransform: 'uppercase',
                    margin: 0,
                  }}
                >
                  PASSWORD
                </label>
                <button
                  type="button"
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#F5B72B',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  FORGOT?
                </button>
              </div>
              <div className="relative" style={{ width: '100%' }}>
                <Lock
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '18px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#64748B',
                    pointerEvents: 'none',
                    zIndex: 2,
                  }}
                />
                <input
                  id="director-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  style={{
                    width: '100%',
                    height: '54px',
                    paddingLeft: '52px',
                    paddingRight: '50px',
                    paddingTop: '14px',
                    paddingBottom: '14px',
                    borderRadius: '14px',
                    fontSize: '14px',
                    color: '#FFFFFF',
                    background: '#0A111E',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#F5B72B';
                    e.currentTarget.style.boxShadow = '0 0 0 4px rgba(245, 183, 43, 0.14)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: '#64748B',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  borderRadius: '14px',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  background: 'rgba(239, 68, 68, 0.1)',
                  padding: '16px',
                  fontSize: '12px',
                  lineHeight: '1.5',
                  color: '#FCA5A5',
                  marginBottom: '20px',
                }}
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0 text-[#EF4444]" />
                <span>{error}</span>
              </div>
            )}

            {/* Sign in button with elevated golden gradient */}
            <button
              type="submit"
              id="login-submit-btn"
              disabled={loading}
              style={{
                width: '100%',
                height: '54px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                borderRadius: '14px',
                fontSize: '14px',
                fontWeight: 900,
                letterSpacing: '0.14em',
                color: '#050812',
                background: 'linear-gradient(135deg, #F5B72B 0%, #FFCA4B 60%, #E5A51E 100%)',
                boxShadow: '0 10px 28px rgba(245,183,43,0.32)',
                border: 'none',
                cursor: 'pointer',
                transition: 'transform 0.15s, opacity 0.15s',
              }}
            >
              {loading ? (
                'AUTHENTICATING…'
              ) : (
                <>
                  <span>ENTER COMMAND CENTRE</span>
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Card with generous padding & side margins */}
          <div
            style={{
              marginTop: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              borderRadius: '18px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              padding: '18px 22px',
              background: 'linear-gradient(135deg, rgba(18,29,51,0.9) 0%, rgba(12,20,36,0.98) 100%)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            }}
          >
            <div className="flex items-center gap-3.5">
              <div
                style={{
                  display: 'flex',
                  height: '42px',
                  width: '42px',
                  flexShrink: 0,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '12px',
                  border: '1px solid rgba(245, 183, 43, 0.3)',
                  background: 'rgba(245, 183, 43, 0.1)',
                }}
              >
                <Sparkles size={18} className="text-[#F5B72B]" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: '10px',
                    fontWeight: 800,
                    letterSpacing: '0.16em',
                    color: '#8FA8C8',
                    textTransform: 'uppercase',
                  }}
                >
                  DEMO CREDENTIALS
                </div>
                <div
                  style={{
                    marginTop: '2px',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#FFFFFF',
                  }}
                >
                  director@demo.com
                </div>
              </div>
            </div>

            {/* Generously padded Use Demo button */}
            <button
              type="button"
              onClick={handleAutoFill}
              id="use-demo-btn"
              style={{
                padding: '9px 20px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.05em',
                color: '#F5B72B',
                background: 'rgba(245, 183, 43, 0.12)',
                border: '1px solid rgba(245, 183, 43, 0.45)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'background 0.2s, transform 0.15s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(245, 183, 43, 0.22)';
                e.currentTarget.style.transform = 'scale(1.02)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(245, 183, 43, 0.12)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Use demo
            </button>
          </div>
        </div>

        {/* Bottom: Node & Compliance Info */}
        <div
          className="flex items-center justify-between"
          style={{
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: '#5A6D88',
          }}
        >
          <span className="flex items-center gap-2">
            <Radio size={12} className="text-[#00E599]" />
            ABIA OPERATIONS NODE 01
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[#00F0FF]" />
            LEVEL 01 DIRECTIVE
          </span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          RIGHT COLUMN — High-Resolution Eagle Hero Image & Sentinel Story
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative hidden flex-1 flex-col justify-between overflow-hidden lg:flex">
        {/* Full-bleed background eagle image with slow-pan */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-slow-pan"
          style={{ backgroundImage: "url('/eagle_hero.jpg')" }}
        />

        {/* Sentinel-grade cinematic gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,11,20,0.4) 0%, rgba(6,11,20,0.2) 40%, rgba(6,11,20,0.88) 85%, #060B14 100%)',
          }}
        />

        {/* Top Right Live Badge */}
        <div
          className="relative z-10 flex justify-end"
          style={{ padding: '36px 48px' }}
        >
          <div
            className="inline-flex items-center gap-2.5 leading-normal"
            style={{
              padding: '10px 20px',
              borderRadius: '12px',
              fontSize: '11px',
              fontWeight: 900,
              letterSpacing: '0.16em',
              color: '#00F0FF',
              border: '1px solid rgba(0,240,255,0.4)',
              background: 'rgba(6,11,20,0.85)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00F0FF]" />
            LIVE COMMAND ENVIRONMENT · 2027
          </div>
        </div>

        {/* Bottom-Anchored Headline & Live Stats with generous margins */}
        <div
          className="relative z-10 max-w-3xl"
          style={{ padding: '48px 56px' }}
        >
          <h2
            className="font-black leading-[1.02] tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.6rem, 4.4vw, 4rem)',
              textShadow: '0 2px 24px rgba(0,0,0,0.8)',
            }}
          >
            See the signal.{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #F5B72B 0%, #FFD56B 50%, #FFF0C2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Lead with certainty.
            </span>
          </h2>
          <p
            className="text-[#C8D5E8] max-w-2xl"
            style={{
              marginTop: '16px',
              fontSize: '15px',
              lineHeight: '1.7',
              textShadow: '0 1px 12px rgba(0,0,0,0.7)',
            }}
          >
            Unified surveillance, real-time collation telemetry, and cryptographic verification for
            the 2027 Abia North Senatorial District election.
          </p>

          {/* Sentinel-styled 3-Metric Bottom Deck with generous luxury margins and padding */}
          <div
            className="grid grid-cols-3 gap-5"
            style={{ marginTop: '36px' }}
          >
            {[
              {
                icon: Globe,
                value: '546',
                label: 'Polling Units',
                color: '#00F0FF',
                sub: 'Abia North',
              },
              {
                icon: Activity,
                value: '98.7%',
                label: 'Audit Integrity',
                color: '#00E599',
                sub: 'Cryptographic',
              },
              {
                icon: Zap,
                value: 'Live',
                label: 'Operations Feed',
                color: '#F5B72B',
                sub: 'Telemetry Sync',
              },
            ].map(({ icon: Icon, value, label, color, sub }) => (
              <div
                key={label}
                className="transition-transform duration-200 hover:-translate-y-1"
                style={{
                  padding: '24px 26px',
                  borderRadius: '18px',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  background: 'rgba(6,11,20,0.85)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
                }}
              >
                <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      height: '38px',
                      width: '38px',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '12px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      background: 'rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      color: '#6D819C',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {sub}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '28px',
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    marginTop: '6px',
                    fontSize: '10px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.16em',
                    color: '#8FA8C8',
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
