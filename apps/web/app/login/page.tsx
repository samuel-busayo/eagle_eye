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
          Elevated luxury spacing, generous margins, and breathing room
         ═══════════════════════════════════════════════════════════ */}
      <section
        className="relative z-20 flex min-h-screen w-full flex-col justify-between overflow-y-auto bg-[#060B14] p-6 sm:p-10 lg:w-[540px] xl:w-[580px] lg:p-12 xl:p-14 shadow-[28px_0_60px_-10px_rgba(0,0,0,0.85)] border-r border-white/[0.08] custom-scrollbar"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateX(0)' : 'translateX(-24px)',
          transition: 'opacity 0.5s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {/* Top: Official Brand Logo & Identity */}
        <div className="flex items-center justify-between mb-8 sm:mb-10 pb-6 border-b border-white/[0.06]">
          <div className="flex items-center gap-4 group cursor-default">
            <div
              className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#F5B72B]/35 p-1.5 transition-transform duration-300 group-hover:scale-105"
              style={{
                background:
                  'linear-gradient(135deg, rgba(245,183,43,0.18) 0%, rgba(6,11,20,0.85) 100%)',
                boxShadow: '0 0 28px rgba(245,183,43,0.22)',
              }}
            >
              <img src="/logo.png" alt="Eagle Eye Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="text-[15px] font-black tracking-[0.22em] text-white">EAGLE EYE</div>
              <div className="mt-0.5 text-[10px] font-bold tracking-[0.18em] text-[#F5B72B]">
                2027 ELECTION INTELLIGENCE
              </div>
            </div>
          </div>

          <div
            className="hidden sm:flex items-center gap-2 rounded-xl border border-white/[0.12] px-4 py-2 text-[11px] font-bold tracking-[0.12em] text-[#8FA8C8] leading-normal"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00E599]" />
            SECURE NODE
          </div>
        </div>

        {/* Center: Main Elevated Login Card with Generous Margins & Padding */}
        <div
          className="my-auto w-full max-w-[460px] mx-auto rounded-3xl border border-white/[0.1] p-8 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
          style={{
            background: 'linear-gradient(180deg, rgba(14,23,40,0.78) 0%, rgba(8,14,26,0.92) 100%)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Header & Subtitle */}
          <div className="mb-8">
            <div
              className="mb-3.5 inline-flex items-center gap-2 rounded-xl border border-[#00F0FF]/30 px-3.5 py-1.5 text-[11px] font-black tracking-[0.16em] text-[#00F0FF]"
              style={{ background: 'rgba(0,240,255,0.08)' }}
            >
              <ScanLine size={14} className="text-[#00F0FF]" />
              DIRECTOR CONSOLE
            </div>
            <h1 className="text-[2.25rem] font-black leading-[1.1] tracking-[-0.03em] text-white sm:text-[2.5rem]">
              Welcome back.
            </h1>
            <p className="mt-3 text-[14px] leading-relaxed text-[#8FA8C8]">
              Sign in to access the Abia North command centre & live collation telemetry.
            </p>
          </div>

          {/* Form with generous margins */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email field */}
            <div className="space-y-2">
              <label
                htmlFor="director-email"
                className="block text-[11px] font-black tracking-[0.16em] text-[#8FA8C8] uppercase"
              >
                OFFICIAL EMAIL
              </label>
              <div className="relative">
                <Mail
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                />
                <input
                  id="director-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="director@demo.com"
                  className="w-full h-[52px] rounded-xl border border-white/[0.12] bg-[#0A111E] pl-12 pr-4 text-[14px] text-white placeholder-[#4A5A72] outline-none transition-all duration-200 focus:border-[#F5B72B]/60 focus:bg-[#0E1729] focus:shadow-[0_0_0_4px_rgba(245,183,43,0.12)]"
                />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="director-password"
                  className="block text-[11px] font-black tracking-[0.16em] text-[#8FA8C8] uppercase"
                >
                  PASSWORD
                </label>
                <button
                  type="button"
                  className="text-[11px] font-bold tracking-[0.08em] text-[#F5B72B] hover:underline"
                >
                  FORGOT?
                </button>
              </div>
              <div className="relative">
                <Lock
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
                />
                <input
                  id="director-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full h-[52px] rounded-xl border border-white/[0.12] bg-[#0A111E] pl-12 pr-12 text-[14px] text-white outline-none transition-all duration-200 focus:border-[#F5B72B]/60 focus:bg-[#0E1729] focus:shadow-[0_0_0_4px_rgba(245,183,43,0.12)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#64748B] transition-colors hover:text-white hover:bg-white/[0.05]"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div className="flex items-start gap-3 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-4 text-xs leading-relaxed text-[#FCA5A5]">
                <AlertCircle size={16} className="mt-0.5 shrink-0 text-[#EF4444]" />
                <span>{error}</span>
              </div>
            )}

            {/* Sign in button with elevated golden gradient */}
            <button
              type="submit"
              id="login-submit-btn"
              disabled={loading}
              className="mt-6 flex w-full h-[54px] items-center justify-center gap-3 rounded-xl text-[14px] font-black tracking-[0.14em] text-[#050812] transition-all duration-200 active:scale-[0.98] disabled:opacity-70 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #F5B72B 0%, #FFCA4B 60%, #E5A51E 100%)',
                boxShadow: '0 10px 28px rgba(245,183,43,0.32)',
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

          {/* Quick Demo Credentials Autofill Card with generous padding & margins */}
          <div
            className="mt-7 flex items-center justify-between rounded-2xl border border-white/[0.1] p-4.5 sm:p-5 transition-all duration-200 hover:border-white/[0.18]"
            style={{
              background: 'linear-gradient(135deg, rgba(18,29,51,0.85) 0%, rgba(12,20,36,0.95) 100%)',
              boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
            }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F5B72B]/30"
                style={{ background: 'rgba(245,183,43,0.1)' }}
              >
                <Sparkles size={16} className="text-[#F5B72B]" />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-[0.16em] text-[#8FA8C8] uppercase">
                  DEMO CREDENTIALS
                </div>
                <div className="mt-0.5 font-mono text-[12px] font-semibold text-white">
                  director@demo.com
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleAutoFill}
              id="use-demo-btn"
              className="rounded-xl border border-[#F5B72B]/40 bg-[#F5B72B]/12 px-4 py-2 text-[12px] font-black text-[#F5B72B] tracking-[0.05em] transition-all hover:bg-[#F5B72B]/22 hover:scale-[1.02] cursor-pointer"
            >
              Use demo
            </button>
          </div>
        </div>

        {/* Bottom: Node & Compliance Info with top margin and border */}
        <div className="flex items-center justify-between mt-8 sm:mt-10 border-t border-white/[0.08] pt-6 text-[10px] font-bold tracking-[0.14em] text-[#5A6D88]">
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
          Pure imagery with bottom-anchored intelligence stats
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

        {/* Top Right Live Badge with margins */}
        <div className="relative z-10 m-8 xl:m-12 flex justify-end">
          <div
            className="inline-flex items-center gap-2.5 rounded-xl border border-[#00F0FF]/40 px-5 py-2.5 text-[11px] font-black tracking-[0.16em] text-[#00F0FF] leading-normal"
            style={{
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
        <div className="relative z-10 m-8 xl:m-14 pb-4 max-w-3xl">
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
            className="mt-4 text-[15px] leading-relaxed text-[#C8D5E8] max-w-2xl"
            style={{ textShadow: '0 1px 12px rgba(0,0,0,0.7)' }}
          >
            Unified surveillance, real-time collation telemetry, and cryptographic verification for
            the 2027 Abia North Senatorial District election.
          </p>

          {/* Sentinel-styled 3-Metric Bottom Deck with generous luxury margins and padding */}
          <div className="mt-9 grid grid-cols-3 gap-5">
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
                className="rounded-2xl border border-white/[0.12] transition-transform duration-200 hover:-translate-y-1"
                style={{
                  padding: '24px 26px',
                  background: 'rgba(6,11,20,0.85)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.1]"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <span className="text-[10px] font-bold text-[#6D819C] tracking-[0.08em]">{sub}</span>
                </div>
                <div
                  className="font-mono text-3xl font-black text-white"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {value}
                </div>
                <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8FA8C8]">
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
