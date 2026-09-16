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
          LEFT COLUMN — Solid Dark Container (NO GRID LINES)
          Mirroring MyPortal architecture with Sentinel dark styling
         ═══════════════════════════════════════════════════════════ */}
      <section
        className="relative z-20 flex min-h-screen w-full flex-col justify-between overflow-y-auto bg-[#060B14] px-6 py-6 sm:px-10 lg:w-[460px] xl:w-[500px] lg:px-12 xl:px-14 shadow-[28px_0_60px_-10px_rgba(0,0,0,0.85)] border-r border-white/[0.06] custom-scrollbar"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateX(0)' : 'translateX(-24px)',
          transition: 'opacity 0.5s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {/* Top: Official Brand Logo & Identity */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5 group cursor-default">
            <div
              className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F5B72B]/35 p-1 transition-transform duration-300 group-hover:scale-105"
              style={{
                background:
                  'linear-gradient(135deg, rgba(245,183,43,0.15) 0%, rgba(6,11,20,0.8) 100%)',
                boxShadow: '0 0 24px rgba(245,183,43,0.18)',
              }}
            >
              <img src="/logo.png" alt="Eagle Eye Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-[14px] font-black tracking-[0.2em] text-white">EAGLE EYE</div>
              <div className="mt-0.5 text-[9px] font-bold tracking-[0.16em] text-[#F5B72B]">
                2027 ELECTION INTELLIGENCE
              </div>
            </div>
          </div>

          <div
            className="hidden sm:flex items-center gap-2 rounded-lg border border-white/[0.1] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.1em] text-[#8FA8C8] leading-normal"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00E599]" />
            SECURE NODE
          </div>
        </div>

        {/* Center: Main Login Content Box */}
        <div className="my-auto w-full max-w-sm mx-auto py-8">
          {/* Header & Subtitle */}
          <div className="mb-8">
            <div
              className="mb-3 inline-flex items-center gap-2 rounded-xl border border-[#00F0FF]/30 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-[#00F0FF]"
              style={{ background: 'rgba(0,240,255,0.08)' }}
            >
              <ScanLine size={13} className="text-[#00F0FF]" />
              DIRECTOR CONSOLE
            </div>
            <h1 className="text-[2rem] font-black leading-[1.1] tracking-[-0.03em] text-white sm:text-[2.25rem]">
              Welcome back.
            </h1>
            <p className="mt-2.5 text-[13.5px] leading-6 text-[#8FA8C8]">
              Sign in to access the Abia North command centre & live collation telemetry.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email field */}
            <div className="space-y-1.5">
              <label
                htmlFor="director-email"
                className="block text-[10px] font-black tracking-[0.16em] text-[#8FA8C8]"
              >
                OFFICIAL EMAIL
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5A6D88]"
                />
                <input
                  id="director-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="director@demo.com"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0A111E] py-3.5 pl-10 pr-4 text-[13.5px] text-white placeholder-[#4A5A72] outline-none transition-all duration-200 focus:border-[#F5B72B]/60 focus:bg-[#0E1729] focus:shadow-[0_0_0_3px_rgba(245,183,43,0.12)]"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="director-password"
                  className="block text-[10px] font-black tracking-[0.16em] text-[#8FA8C8]"
                >
                  PASSWORD
                </label>
                <button
                  type="button"
                  className="text-[10px] font-bold tracking-[0.08em] text-[#F5B72B] hover:underline"
                >
                  FORGOT?
                </button>
              </div>
              <div className="relative">
                <Lock
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5A6D88]"
                />
                <input
                  id="director-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0A111E] py-3.5 pl-10 pr-11 text-[13.5px] text-white outline-none transition-all duration-200 focus:border-[#F5B72B]/60 focus:bg-[#0E1729] focus:shadow-[0_0_0_3px_rgba(245,183,43,0.12)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#5A6D88] transition-colors hover:text-white"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-3 text-xs leading-5 text-[#FCA5A5]">
                <AlertCircle size={15} className="mt-0.5 shrink-0 text-[#EF4444]" />
                <span>{error}</span>
              </div>
            )}

            {/* Sign in button */}
            <button
              type="submit"
              id="login-submit-btn"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2.5 rounded-xl py-3.5 text-[13px] font-black tracking-[0.12em] text-[#050812] transition-all duration-200 active:scale-[0.98] disabled:opacity-70 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #F5B72B 0%, #FFCA4B 60%, #E5A51E 100%)',
                boxShadow: '0 8px 24px rgba(245,183,43,0.30)',
              }}
            >
              {loading ? (
                'AUTHENTICATING…'
              ) : (
                <>
                  <span>ENTER COMMAND CENTRE</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Autofill Pill */}
          <div className="mt-6 flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0A1220] p-3.5">
            <div>
              <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-[0.14em] text-[#64748F]">
                <Sparkles size={11} className="text-[#F5B72B]" />
                DEMO CREDENTIALS
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#C5D0E0]">director@demo.com</div>
            </div>
            <button
              type="button"
              onClick={handleAutoFill}
              id="use-demo-btn"
              className="rounded-lg border border-[#F5B72B]/35 bg-[#F5B72B]/10 px-3 py-1.5 text-[11px] font-bold text-[#F5B72B] transition-colors hover:bg-[#F5B72B]/20 cursor-pointer"
            >
              Use demo
            </button>
          </div>
        </div>

        {/* Bottom: Node & Compliance Info */}
        <div className="flex items-center justify-between border-t border-white/[0.06] pt-4 text-[9px] font-bold tracking-[0.14em] text-[#4A5D77]">
          <span className="flex items-center gap-1.5">
            <Radio size={10} className="text-[#00E599]" />
            ABIA OPERATIONS NODE 01
          </span>
          <span>LEVEL 01 DIRECTIVE</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          RIGHT COLUMN — High-Resolution Eagle Hero Image & Sentinel Story
          Pure imagery with bottom-anchored intelligence stats
         ═══════════════════════════════════════════════════════════ */}
      <section className="relative hidden flex-1 flex-col justify-between overflow-hidden lg:flex">
        {/* Full-bleed background eagle image with slow-pan */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-slow-pan"
          style={{ backgroundImage: "url('/eagle_hero.jpg')" }}
        />

        {/* Sentinel-grade cinematic gradient overlay (no grid lines) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,11,20,0.4) 0%, rgba(6,11,20,0.2) 40%, rgba(6,11,20,0.88) 85%, #060B14 100%)',
          }}
        />

        {/* Top Right Live Badge */}
        <div className="relative z-10 p-10 flex justify-end">
          <div
            className="inline-flex items-center gap-2 rounded-lg border border-[#00F0FF]/40 px-4 py-2 text-[11px] font-bold tracking-[0.14em] text-[#00F0FF] leading-normal"
            style={{
              background: 'rgba(6,11,20,0.85)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00F0FF]" />
            LIVE COMMAND ENVIRONMENT · 2027
          </div>
        </div>

        {/* Bottom-Anchored Headline & Live Stats */}
        <div className="relative z-10 p-10 xl:p-14 max-w-2xl">
          <h2
            className="font-black leading-[1.02] tracking-tight text-white"
            style={{
              fontSize: 'clamp(2.5rem, 4.2vw, 3.8rem)',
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
            className="mt-4 text-[14.5px] leading-7 text-[#C8D5E8]"
            style={{ textShadow: '0 1px 12px rgba(0,0,0,0.7)' }}
          >
            Unified surveillance, real-time collation telemetry, and cryptographic verification for
            the 2027 Abia North Senatorial District election.
          </p>

          {/* Sentinel-styled 3-Metric Bottom Deck */}
          <div className="mt-8 grid grid-cols-3 gap-3.5">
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
                className="rounded-2xl border border-white/[0.12] p-4 transition-transform duration-200 hover:-translate-y-1"
                style={{
                  background: 'rgba(6,11,20,0.82)',
                  backdropFilter: 'blur(16px)',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon size={16} style={{ color }} />
                  <span className="text-[9px] font-bold text-[#6D819C]">{sub}</span>
                </div>
                <div
                  className="font-mono text-2xl font-black text-white"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {value}
                </div>
                <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#8FA8C8]">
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
