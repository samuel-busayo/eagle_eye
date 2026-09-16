'use client';

import React from 'react';
import { CommandCentreState } from '@/lib/demo-simulator';
import { Shield, Radio, FileText, Zap, TrendingUp, Sparkles } from 'lucide-react';

interface MissionBriefProps {
  state: CommandCentreState;
  onSituationRoom?: () => void;
  onGenerateReport?: () => void;
  onRunSimulator?: () => void;
  className?: string;
}

export function MissionBrief({
  state,
  onSituationRoom,
  onGenerateReport,
  onRunSimulator,
  className = '',
}: MissionBriefProps) {
  const { kpis } = state;
  const completeness = kpis.completeness.pct;
  const reportingPUs = kpis.pollingUnits.reportingCount;
  const totalPUs = kpis.pollingUnits.count;

  return (
    <div
      className={`relative rounded-xl overflow-hidden select-none p-6 sm:p-7 lg:p-8 min-h-[290px] lg:min-h-[310px] flex flex-col justify-center m-2 sm:m-3 lg:m-4 ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(14, 23, 40, 0.98) 0%, rgba(9, 15, 27, 0.99) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 24px rgba(0, 240, 255, 0.04)',
      }}
    >
      {/* Hairline gradient accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px]"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #00F0FF 25%, #F5B72B 65%, transparent 100%)',
          opacity: 0.85,
        }}
      />

      {/* Ambient background glow */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.06) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245, 183, 43, 0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left: Main Command Directive */}
        <div className="flex-1 min-w-0">
          {/* Status Sync Pill */}
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full mb-3 bg-[#0A1220] border border-[#00F0FF]/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
            <span className="text-[9.5px] font-black tracking-[0.16em] uppercase text-[#00F0FF]">
              LIVE · 2027 ELECTION COLLATION SYNCED
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl md:text-3xl font-black text-[#EEF2FA] tracking-tight leading-tight mb-2 font-display">
            Campaign operations{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#60A5FA]">
              command center
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xs md:text-[13px] text-[#8A9BB8] leading-relaxed max-w-2xl font-normal">
            Real-time election integrity across <span className="text-[#EEF2FA] font-bold">{totalPUs} monitored polling units</span> in Abia North.
            {' '}14 active field exceptions · {reportingPUs} units reporting · 98.7% cryptographic verification.
          </p>

          {/* Action Button Strip */}
          <div className="flex flex-wrap items-center gap-3 mt-6 mb-3 sm:mb-4">
            <button
              type="button"
              onClick={onSituationRoom}
              className="btn-soc-cyan cursor-pointer"
            >
              <Radio size={13} />
              <span>Situation Room</span>
            </button>

            <button
              type="button"
              onClick={onGenerateReport}
              className="btn-soc-ghost cursor-pointer"
            >
              <FileText size={13} />
              <span>Generate Report</span>
            </button>

            <button
              type="button"
              onClick={onRunSimulator}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold tracking-wider uppercase text-[#F5B72B] bg-[#F5B72B]/10 hover:bg-[#F5B72B]/20 border border-[#F5B72B]/30 transition-all cursor-pointer shadow-[0_0_12px_rgba(245,183,43,0.15)]"
            >
              <Zap size={13} className="text-[#F5B72B]" />
              <span>Run Simulator</span>
            </button>
          </div>
        </div>

        {/* Right: Signature SOC Circular Score Ring Gauge */}
        <div
          className="flex flex-col items-center justify-center p-5 sm:p-6 rounded-xl border border-white/10 shrink-0 w-full lg:w-auto min-w-0 sm:min-w-[280px] min-h-[220px]"
          style={{
            background: 'linear-gradient(145deg, rgba(10, 16, 28, 0.95) 0%, rgba(6, 10, 18, 0.98) 100%)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Top meta line */}
          <div className="w-full flex items-center justify-between text-[10px] font-semibold text-[#8A9BB8] mb-3 pb-2 border-b border-white/5">
            <span className="flex items-center gap-1 text-[#00F0FF]">
              <Sparkles size={11} />
              <span>Collation Score</span>
            </span>
            <span className="flex items-center gap-1 text-[#00E599] font-bold">
              <TrendingUp size={11} />
              <span>+2.4%</span>
            </span>
          </div>

          {/* Glowing Circular Ring Gauge */}
          <div className="relative w-28 h-28 my-1 flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
              {/* Background Track */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="7"
              />
              {/* Glowing Gradient Foreground Ring */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="url(#soc-score-gradient)"
                strokeWidth="7"
                strokeDasharray={`${(completeness / 100) * 251.2} 251.2`}
                strokeLinecap="round"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.5))',
                  transition: 'stroke-dasharray 1s ease',
                }}
              />
              <defs>
                <linearGradient id="soc-score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00F0FF" />
                  <stop offset="60%" stopColor="#00E599" />
                  <stop offset="100%" stopColor="#F5B72B" />
                </linearGradient>
              </defs>
            </svg>

            {/* Inner Ring Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-black text-[#EEF2FA] font-mono-num leading-none tracking-tight">
                {completeness}%
              </span>
              <span className="text-[8px] font-bold uppercase tracking-widest text-[#8A9BB8] mt-1">
                OF 100 · COLLATED
              </span>
            </div>
          </div>

          {/* Bottom 3 Micro-Metrics */}
          <div className="w-full grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/5 text-center">
            <div>
              <div className="font-mono-num text-xs font-black text-[#EEF2FA]">
                {totalPUs}
              </div>
              <div className="text-[7.5px] font-bold tracking-wider uppercase text-[#8A9BB8] mt-0.5">
                Monitored
              </div>
            </div>
            <div className="border-x border-white/5">
              <div className="font-mono-num text-xs font-black text-[#00F0FF]">
                {reportingPUs}
              </div>
              <div className="text-[7.5px] font-bold tracking-wider uppercase text-[#8A9BB8] mt-0.5">
                Reporting
              </div>
            </div>
            <div>
              <div className="font-mono-num text-xs font-black text-[#00E599]">
                98.7%
              </div>
              <div className="text-[7.5px] font-bold tracking-wider uppercase text-[#8A9BB8] mt-0.5">
                Audit Pass
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
