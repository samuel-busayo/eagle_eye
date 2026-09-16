'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { login, isAuthenticated } from '@/lib/api';
import { ShieldCheck, ArrowRight, Lock, Mail, Eye, EyeOff, AlertCircle, Radio, ScanLine } from 'lucide-react';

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
    <main className="min-h-screen bg-[#050812] text-[#F3F6FC] lg:grid lg:grid-cols-[1.15fr_0.85fr]">
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden p-10 lg:flex xl:p-14">
        <div className="absolute inset-0 bg-cover bg-center opacity-70" style={{ backgroundImage: "url('/eagle_hero.jpg')" }} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,7,15,0.4)_0%,rgba(4,7,15,0.18)_42%,#050812_100%),linear-gradient(0deg,rgba(4,7,15,0.92)_0%,transparent_52%)]" />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(rgba(105,135,170,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(105,135,170,0.18) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />
        <div className="relative flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5B72B]/45 bg-[#F5B72B]/10 text-[#F5B72B] shadow-[0_0_30px_rgba(245,183,43,0.2)]"><ShieldCheck size={22} /></div><div><div className="text-sm font-black tracking-[0.2em] text-white">EAGLE EYE</div><div className="mt-1 text-[9px] font-bold tracking-[0.2em] text-[#F5B72B]">ELECTION INTELLIGENCE SYSTEM</div></div></div>
        <div className="relative max-w-xl pb-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-3 py-1.5 text-[10px] font-black tracking-[0.15em] text-[#00F0FF]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00F0FF]" />LIVE COMMAND ENVIRONMENT</div>
          <h1 className="font-display text-5xl font-black leading-[0.98] tracking-tight text-white xl:text-6xl">See the signal.<br /><span className="bg-gradient-to-r from-[#F5B72B] via-[#FFD36B] to-[#FFF0BD] bg-clip-text text-transparent">Lead with certainty.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#B7C3D8]">A single command surface for live results, field intelligence, verification, and campaign decisions.</p>
          <div className="mt-9 grid max-w-lg grid-cols-3 gap-3">{[['512', 'Polling units'], ['98.7%', 'Audit integrity'], ['Live', 'Operations feed']].map(([value, label]) => <div key={label} className="rounded-xl border border-white/10 bg-[#07101e]/60 p-3.5 backdrop-blur-md"><div className="font-mono-num text-xl font-black text-white">{value}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#8B9AB5]">{label}</div></div>)}</div>
        </div>
        <div className="relative flex items-center gap-3 text-[10px] font-bold tracking-[0.14em] text-[#71829E]"><Radio size={13} className="text-[#00E599]" />SECURE SESSION GATEWAY <span className="h-1 w-1 rounded-full bg-[#42516A]" /> ABIA OPERATIONS NODE</div>
      </section>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-12 sm:px-10 lg:px-14 xl:px-18">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(245,183,43,0.1),transparent_30%),radial-gradient(circle_at_0%_90%,rgba(0,240,255,0.07),transparent_34%)]" />
        <div className="absolute inset-0 opacity-[0.045]" style={{ backgroundImage: 'linear-gradient(#F5B72B 1px, transparent 1px), linear-gradient(90deg, #F5B72B 1px, transparent 1px)', backgroundSize: '42px 42px' }} />
        <div className="relative w-full max-w-[460px] py-4 sm:py-6">
          <div className="mb-9 flex items-center justify-between lg:hidden"><div className="flex items-center gap-2.5"><ShieldCheck size={22} className="text-[#F5B72B]" /><span className="text-sm font-black tracking-[0.16em]">EAGLE EYE</span></div><span className="rounded-full border border-[#F5B72B]/30 bg-[#F5B72B]/10 px-2 py-1 text-[9px] font-black tracking-widest text-[#F5B72B]">2027</span></div>
          <div className="mb-9"><div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF] shadow-[0_0_28px_rgba(0,240,255,0.12)]"><ScanLine size={22} /></div><p className="text-[11px] font-black tracking-[0.18em] text-[#F5B72B]">DIRECTOR CONSOLE</p><h2 className="mt-3 font-display text-[2.2rem] font-black leading-[1.05] tracking-[-0.035em] text-white sm:text-[2.55rem]">Welcome back.</h2><p className="mt-4 max-w-md text-[15px] leading-7 text-[#A9B8CF]">Sign in to access the live campaign command centre.</p></div>
          <div className="rounded-2xl border border-[#365473] bg-[#0A1220]/95 shadow-[0_24px_70px_rgba(0,0,0,0.38),inset_0_1px_rgba(255,255,255,0.05)] ring-1 ring-white/[0.035] backdrop-blur-xl" style={{ padding: '2.25rem', marginTop: '2rem' }}>
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5"><span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.11em] text-[#A9B8CF]"><span className="h-2 w-2 rounded-full bg-[#00E599]" /> SYSTEM READY</span><span className="text-[10px] font-bold tracking-[0.08em] text-[#64748F]">ACCESS LEVEL 01</span></div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block space-y-2.5"><span className="text-[11px] font-bold tracking-[0.12em] text-[#A9B8CF]">EMAIL ADDRESS</span><span className="relative block"><Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#61718B]" /><input id="director-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className="command-input h-13 rounded-xl pl-10 text-[15px]" /></span></label>
              <label className="block space-y-2.5"><span className="text-[11px] font-bold tracking-[0.12em] text-[#A9B8CF]">PASSWORD</span><span className="relative block"><Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#61718B]" /><input id="director-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" className="command-input h-13 rounded-xl pl-10 pr-11 text-[15px]" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-[#61718B] transition-colors hover:text-[#F3F6FC]">{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
              {error && <div className="flex items-start gap-2 rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-3 text-xs leading-5 text-[#FCA5A5]"><AlertCircle size={15} className="mt-0.5 shrink-0" />{error}</div>}
              <button type="submit" disabled={loading} className="btn-command-gold h-13 w-full rounded-xl text-[13px] shadow-[0_10px_26px_rgba(245,183,43,0.22)] disabled:pointer-events-none disabled:opacity-70">{loading ? 'AUTHENTICATING…' : <><span>ENTER COMMAND CENTRE</span><ArrowRight size={17} /></>}</button>
            </form>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6"><div><div className="text-[10px] font-bold tracking-[0.12em] text-[#64748F]">DEMO CREDENTIALS</div><div className="mt-1.5 font-mono text-[12px] text-[#C5D0E0]">director@demo.com</div></div><button type="button" onClick={handleAutoFill} className="rounded-lg border border-[#F5B72B]/25 bg-[#F5B72B]/10 px-3 py-2 text-[11px] font-bold text-[#F5B72B] transition-colors hover:bg-[#F5B72B]/20">Use demo</button></div>
          </div>
          <p className="mt-7 text-center text-[10px] font-bold tracking-[0.13em] text-[#52647F]">EAGLE EYE 2027 · AUTHORIZED OPERATIONS PERSONNEL ONLY</p>
        </div>
      </section>
    </main>
  );
}
