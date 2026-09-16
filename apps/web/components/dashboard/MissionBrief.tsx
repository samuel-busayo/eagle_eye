'use client';

import React from 'react';
import { CommandCentreState } from '@/lib/demo-simulator';
import { TrendingUp, Sparkles } from 'lucide-react';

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
  const totalPUs = kpis.pollingUnits.count || 546;
  const reportingPUs = kpis.pollingUnits.reportingCount || totalPUs;

  return (
    <div
      className={`relative rounded-2xl overflow-hidden select-none p-6 sm:p-7 lg:p-8 flex flex-col justify-center ${className}`}
      style={{
        background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
        border: '1px solid rgba(255,255,255,0.16)',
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
        className="absolute -top-24 -left-16 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-20 right-0 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,183,43,0.05) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
        {/* Left: Main heading area */}
        <div className="flex-1 min-w-0">
          {/* Live eyebrow pill with comfortable margins */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-4.5"
            style={{
              background: 'rgba(0,212,255,0.12)',
              border: '1px solid rgba(0,212,255,0.4)',
            }}
          >
            <span className="pulse-dot-cyan" />
            <span
              className="text-xs font-bold tracking-[0.14em] uppercase leading-none"
              style={{ color: '#00D4FF' }}
            >
              Live · 2027 Election Collation Synced
            </span>
          </div>

          {/* Main heading */}
          <h1
            className="font-display font-black leading-tight mb-3"
            style={{ fontSize: 'clamp(1.7rem, 3vw, 2.25rem)', letterSpacing: '-0.025em' }}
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

          {/* Subtitle */}
          <p
            className="max-w-2xl mb-0 text-[13px] sm:text-[13.5px] text-[#8A9BB8]"
            style={{ lineHeight: 1.6 }}
          >
            Real-time election integrity across{' '}
            <span style={{ color: '#F1F5FB', fontWeight: 600 }}>
              {totalPUs} monitored polling units
            </span>{' '}
            in Abia North. {reportingPUs} units reporting · 98.7% cryptographic verification.
          </p>
        </div>

        {/* Right: Circular score ring card */}
        <div
          className="flex flex-col items-center p-6 rounded-2xl shrink-0 w-full lg:w-auto lg:min-w-[295px]"
          style={{
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          {/* Score header */}
          <div className="w-full flex items-center justify-between mb-3">
            <div>
              <div
                className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#8A9BB8]"
              >
                Transmission Coverage
              </div>
              <div className="text-[11px] text-[#4B5C72] mt-1">
                Updated just now
              </div>
            </div>
            <div
              className="inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-md shrink-0"
              style={{ color: '#00E599', background: 'rgba(0,229,153,0.1)' }}
            >
              <TrendingUp size={12} />
              <span>+2.4%</span>
            </div>
          </div>

          {/* Ring gauge */}
          <div className="relative w-20 h-20 flex items-center justify-center my-1">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="7"
              />
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="url(#score-grad)"
                strokeWidth="7"
                strokeDasharray={`${(completeness / 100) * 238.7} 238.7`}
                strokeLinecap="round"
                style={{
                  filter: 'drop-shadow(0 0 6px rgba(0,212,255,0.4))',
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
                className="font-mono-num font-black leading-none text-xl text-[#F1F5FB]"
              >
                {completeness}
              </span>
              <span
                className="text-[8.5px] font-bold uppercase tracking-widest mt-0.5 text-[#6B7A90]"
              >
                % COLLATED
              </span>
            </div>
          </div>

          {/* 3 micro-metrics with comfortable top border and padding */}
          <div
            className="w-full grid grid-cols-3 gap-1.5 mt-3 pt-3 text-center"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            {[
              { label: 'Monitored', value: totalPUs, color: '#F1F5FB' },
              { label: 'Reporting', value: reportingPUs, color: '#00D4FF' },
              { label: 'Crypto pass', value: '98.7%', color: '#00E599' },
            ].map((m, i) => (
              <div
                key={i}
                className={`py-1 px-1 ${i === 1 ? 'border-x' : ''}`}
                style={i === 1 ? { borderColor: 'rgba(255,255,255,0.06)' } : {}}
              >
                <div className="font-mono-num text-[13.5px] font-bold" style={{ color: m.color }}>
                  {m.value}
                </div>
                <div
                  className="text-[10px] font-medium mt-1 uppercase tracking-wide text-[#8A9BB8] whitespace-nowrap"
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
