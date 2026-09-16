'use client';

import React from 'react';
import { CommandCentreState } from '@/lib/demo-simulator';
import { Radio, FileText, Zap, TrendingUp, Sparkles } from 'lucide-react';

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
      className={`relative rounded-2xl overflow-hidden select-none p-6 sm:p-8 flex flex-col justify-center min-h-[280px] ${className}`}
      style={{
        background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Top hairline accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #00D4FF 35%, #F5B72B 65%, transparent 100%)',
        }}
      />

      {/* Ambient glows */}
      <div
        className="absolute -top-32 -left-16 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-24 right-0 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,183,43,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        {/* Left: Main heading area */}
        <div className="flex-1 min-w-0">
          {/* Live eyebrow pill */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4"
            style={{
              background: 'rgba(0,212,255,0.08)',
              border: '1px solid rgba(0,212,255,0.2)',
            }}
          >
            <span className="pulse-dot-cyan" />
            <span
              className="text-[10px] font-bold tracking-[0.14em] uppercase"
              style={{ color: '#00D4FF' }}
            >
              Live · 2027 Election Collation Synced
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="font-display font-black leading-tight mb-3"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.02em' }}
          >
            <span style={{ color: '#F1F5FB' }}>Campaign operations </span>
            <span
              style={{
                background: 'linear-gradient(90deg, #00D4FF, #60A5FA)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              command center
            </span>
          </h1>

          {/* Subtitle — Sentinel style: 13px, readable, muted */}
          <p
            className="mb-6 max-w-xl"
            style={{ fontSize: '13px', color: '#6B7A90', lineHeight: 1.65 }}
          >
            Real-time election integrity across{' '}
            <span style={{ color: '#F1F5FB', fontWeight: 600 }}>
              {totalPUs} monitored polling units
            </span>{' '}
            in Abia North. {reportingPUs} units reporting · 98.7% cryptographic verification.
          </p>

          {/* Action buttons — Sentinel style */}
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={onSituationRoom} className="btn-soc-cyan cursor-pointer">
              <Radio size={14} />
              <span>Situation Room</span>
            </button>

            <button
              type="button"
              onClick={onGenerateReport}
              className="btn-soc-ghost cursor-pointer"
            >
              <FileText size={14} />
              <span>Generate report</span>
            </button>

            <button
              type="button"
              onClick={onRunSimulator}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-semibold transition-all cursor-pointer"
              style={{
                color: '#F5B72B',
                background: 'rgba(245,183,43,0.08)',
                border: '1px solid rgba(245,183,43,0.2)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(245,183,43,0.14)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(245,183,43,0.08)';
              }}
            >
              <Zap size={14} className="text-[#F5B72B]" />
              <span>Run Simulator</span>
            </button>
          </div>
        </div>

        {/* Right: Circular score ring — Sentinel style */}
        <div
          className="flex flex-col items-center p-5 rounded-2xl shrink-0 w-full lg:w-auto lg:min-w-[240px]"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Score header */}
          <div className="w-full flex items-center justify-between mb-4">
            <div>
              <div
                className="text-[10px] font-bold tracking-[0.1em] uppercase"
                style={{ color: '#4B5C72' }}
              >
                Collation Score
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: '#4B5C72' }}>
                Updated just now
              </div>
            </div>
            <div
              className="flex items-center gap-1 text-[12px] font-bold"
              style={{ color: '#00E599' }}
            >
              <TrendingUp size={13} />
              <span>+2.4%</span>
            </div>
          </div>

          {/* Ring gauge */}
          <div className="relative w-28 h-28 flex items-center justify-center my-1">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="7"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="url(#score-grad)"
                strokeWidth="7"
                strokeDasharray={`${(completeness / 100) * 251.2} 251.2`}
                strokeLinecap="round"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(0,212,255,0.5))',
                  transition: 'stroke-dasharray 1s ease',
                }}
              />
              <defs>
                <linearGradient id="score-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00D4FF" />
                  <stop offset="60%" stopColor="#00E599" />
                  <stop offset="100%" stopColor="#F5B72B" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="font-mono-num font-black leading-none"
                style={{ fontSize: '1.75rem', color: '#F1F5FB' }}
              >
                {completeness}
              </span>
              <span
                className="text-[9px] font-bold uppercase tracking-widest mt-1"
                style={{ color: '#4B5C72' }}
              >
                OF 100
              </span>
            </div>
          </div>

          {/* 3 micro-metrics */}
          <div
            className="w-full grid grid-cols-3 gap-1 mt-4 pt-4 text-center"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            {[
              { label: 'Monitored', value: totalPUs, color: '#F1F5FB' },
              { label: 'Reporting', value: reportingPUs, color: '#00D4FF' },
              { label: 'Audit pass', value: '98.7%', color: '#00E599' },
            ].map((m, i) => (
              <div
                key={i}
                className={i === 1 ? 'border-x' : ''}
                style={i === 1 ? { borderColor: 'rgba(255,255,255,0.06)' } : {}}
              >
                <div className="font-mono-num text-[13px] font-bold" style={{ color: m.color }}>
                  {m.value}
                </div>
                <div
                  className="text-[9.5px] font-medium mt-0.5 uppercase tracking-wide"
                  style={{ color: '#4B5C72' }}
                >
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
