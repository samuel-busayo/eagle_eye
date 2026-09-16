'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { login, isAuthenticated } from '@/lib/api';
import { ShieldCheck, ArrowRight, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('director@demo.com');
  const [password, setPassword] = useState('Eagle2027!');
  const [showPassword, setShowPassword] = useState(false);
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
      setError('Unable to authenticate with the supplied credentials. Please verify your email and password.');
    } finally {
      setLoading(false);
    }
  }

  function handleAutoFill() {
    setEmail('director@demo.com');
    setPassword('Eagle2027!');
    setError('');
  }

  return (
    <main className="min-h-screen w-screen relative overflow-hidden bg-[#070B12] text-[#F3F6FC] flex flex-col justify-between items-center px-4 py-8 select-none">
      {/* ── LAYER 1: Background Atmosphere ── */}
      {/* Upper/Central Warm Gold Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 18%, rgba(245, 183, 43, 0.07) 0%, transparent 65%), radial-gradient(ellipse 45% 35% at 85% 85%, rgba(59, 130, 246, 0.035) 0%, transparent 65%)',
        }}
      />

      {/* Subtle Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 40%, rgba(7, 11, 18, 0.85) 100%)',
        }}
      />

      {/* ── LAYER 2: Environmental Technical Grid (60px x 60px) ── */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(#F5B72B 1px, transparent 1px), linear-gradient(90deg, #F5B72B 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Top Spacer for vertical balance */}
      <div className="w-full h-2 shrink-0" />

      {/* ── LAYER 3: Centered Authentication Interface ── */}
      <div className="w-full max-w-[440px] relative z-10 animate-command-fade space-y-6 my-auto">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          {/* Eagle Logo Icon */}
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#111B2B] border border-[#F5B72B]/40 text-[#F5B72B] shadow-[0_0_24px_rgba(245,183,43,0.18)] transition-transform hover:scale-105 duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#F5B72B" />
            </svg>
          </div>

          <div>
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-black tracking-wider text-[#F3F6FC] leading-none">
                EAGLE EYE
              </h1>
              <span className="text-xs font-bold text-[#F5B72B] px-1.5 py-0.5 rounded bg-[#F5B72B]/10 border border-[#F5B72B]/30 leading-none">
                2027
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8B9AB5] mt-2">
              CAMPAIGN INTELLIGENCE & COMMAND CENTRE
            </p>
          </div>
        </div>

        {/* Authentication Card */}
        <div className="command-card-auth p-6 sm:p-7 space-y-5">
          {/* Card Header */}
          <div className="flex items-start justify-between pb-3 border-b border-[#1D304A]/70">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-[#F5B72B]" />
                <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#F3F6FC]">
                  DIRECTOR ACCESS
                </h2>
              </div>
              <p className="text-[11.5px] text-[#8B9AB5] mt-1">
                Secure access to the Eagle Eye Command Centre
              </p>
            </div>
            <span className="status-pill status-pill-gold text-[9.5px]">
              AUTH REQUIRED
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="director-email"
                className="block text-[11px] font-bold tracking-wider text-[#8B9AB5] uppercase"
              >
                EMAIL ADDRESS
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#53627A] pointer-events-none" />
                <input
                  id="director-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="command-input pl-9.5 pr-3 text-xs"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="director-password"
                  className="block text-[11px] font-bold tracking-wider text-[#8B9AB5] uppercase"
                >
                  PASSWORD
                </label>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#53627A] pointer-events-none" />
                <input
                  id="director-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="command-input pl-9.5 pr-10 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-[#53627A] hover:text-[#F3F6FC] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded bg-[#EF4444]/15 border border-[#EF4444]/35 text-xs text-[#F87171] flex items-start gap-2 animate-command-fade">
                <AlertCircle size={15} className="text-[#EF4444] shrink-0 mt-0.5" />
                <span className="leading-snug">{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn-command-gold w-full h-[44px] flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-extrabold cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(245,183,43,0.35)] active:translate-y-0 active:scale-[0.99] disabled:opacity-70 disabled:pointer-events-none"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-[#070B12] border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating…</span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span>ACCESS COMMAND CENTRE</span>
                  <ArrowRight size={14} />
                </div>
              )}
            </button>
          </form>

          {/* Demo Credentials Hint */}
          <div className="pt-3 border-t border-[#1D304A]/60 flex items-center justify-between text-[11px] text-[#53627A]">
            <div>
              <span className="font-semibold text-[#8B9AB5]">DEMO ACCESS:</span>{' '}
              <span className="font-mono text-[#8B9AB5]">director@demo.com</span>
            </div>
            <button
              type="button"
              onClick={handleAutoFill}
              className="text-[10.5px] font-semibold text-[#F5B72B] hover:underline cursor-pointer"
            >
              Fill Credentials
            </button>
          </div>
        </div>

        {/* Security Language Footer */}
        <div className="text-center space-y-1">
          <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#53627A]">
            SECURE COMMAND CENTRE ACCESS • AUTHORISED PERSONNEL ONLY
          </p>
        </div>
      </div>

      {/* ── Viewport Product Identity Footer ── */}
      <footer className="w-full text-center py-2 relative z-10 shrink-0">
        <p className="text-[9.5px] font-mono tracking-widest text-[#323D52] uppercase">
          EAGLE EYE 2027 • REAL-TIME INTELLIGENCE • OPERATIONS • RESULTS
        </p>
      </footer>
    </main>
  );
}
