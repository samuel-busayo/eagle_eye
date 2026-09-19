'use client';

import React from 'react';
import Link from 'next/link';
import { CommandCentreState } from '@/lib/demo-simulator';
import { TrendingUp, Sparkles, Megaphone, Radio } from 'lucide-react';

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
      className={`relative rounded-2xl overflow-hidden select-none flex flex-col justify-center ${className}`}
      style={{
        background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
        border: '1px solid rgba(255,255,255,0.16)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 24px rgba(0, 212, 255, 0.04)',
        padding: 'clamp(28px, 3.5vw, 40px) clamp(24px, 3.8vw, 44px)',
      }}
    >
      {/* Top hairline accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #00D4FF 30%, #F5B72B 70%, transparent 100%)',
          opacity: 0.9,
        }}
      />

      {/* Ambient glows */}
      <div
        className="absolute -top-24 -left-16 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-20 right-0 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,183,43,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12">
        {/* Left: Main heading area */}
        <div className="flex-1 min-w-0">
          {/* Live eyebrow pill + quick action pills */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div
              className="inline-flex items-center gap-2.5"
              style={{
                background: 'rgba(0,212,255,0.1)',
                border: '1px solid rgba(0,212,255,0.35)',
                borderRadius: '8px',
                padding: '7px 16px',
              }}
            >
              <span className="pulse-dot-cyan" />
              <span
                className="text-[12px] font-bold tracking-[0.14em] uppercase"
                style={{ color: '#00D4FF', lineHeight: 1.4 }}
              >
                Live · 2027 Election Collation Synced
              </span>
            </div>

            <Link
              href="/dashboard/campaign"
              className="inline-flex items-center gap-1.5 text-[11.5px] font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-lg bg-[#F5B72B]/10 hover:bg-[#F5B72B]/20 text-[#F5B72B] border border-[#F5B72B]/30 transition-all cursor-pointer shadow-sm"
            >
              <Megaphone size={12} />
              <span>Campaign & Voter Sentiment</span>
            </Link>
          </div>

          {/* Main heading */}
          <h1
            className="font-display font-black mb-3.5"
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
              letterSpacing: '-0.025em',
              lineHeight: 1.22,
            }}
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
            className="max-w-2xl mb-0 text-[13.5px] sm:text-[14px] text-[#94A3B8]"
            style={{ lineHeight: 1.65 }}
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
          className="flex flex-col items-center rounded-2xl shrink-0 w-full lg:w-auto lg:min-w-[310px]"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '24px 28px',
          }}
        >
          {/* Score header */}
          <div className="w-full flex items-center justify-between mb-4">
            <div>
              <div
                className="text-[11.5px] font-bold tracking-[0.1em] uppercase text-[#94A3B8]"
              >
                Transmission Coverage
              </div>
              <div className="text-[11px] text-[#64748B] mt-1">
                Updated just now
              </div>
            </div>
            <div
              className="inline-flex items-center gap-1.5 text-[11.5px] font-bold shrink-0"
              style={{
                color: '#00E599',
                background: 'rgba(0,229,153,0.12)',
                border: '1px solid rgba(0,229,153,0.25)',
                borderRadius: '8px',
                padding: '5px 12px',
              }}
            >
              <TrendingUp size={12} />
              <span>+2.4%</span>
            </div>
          </div>

          {/* Ring gauge */}
          <div
            className="relative flex items-center justify-center my-2.5 select-none shrink-0"
            style={{ width: '112px', height: '112px' }}
          >
            <svg width="112" height="112" viewBox="0 0 100 100" className="-rotate-90">
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="6.5"
              />
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="url(#score-grad)"
                strokeWidth="6.5"
                strokeDasharray={`${(completeness / 100) * 238.76} 238.76`}
                strokeLinecap="round"
                style={{
                  filter: 'drop-shadow(0 0 6px rgba(0,212,255,0.45))',
                  transition: 'stroke-dasharray 1s cubic-bezier(0.4, 0, 0.2, 1)',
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
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="flex items-baseline justify-center">
                <span className="font-mono-num font-black text-2xl sm:text-[26px] leading-none text-[#F1F5FB] tracking-tight">
                  {completeness}
                </span>
                <span className="text-[13px] font-bold text-[#00E599] ml-0.5 leading-none">
                  %
                </span>
              </div>
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#8A9BB8] mt-1.5 leading-none text-center">
                Collated
              </span>
            </div>
          </div>

          {/* 3 micro-metrics with comfortable top border and padding */}
          <div
            className="w-full grid grid-cols-3 gap-2 mt-4 pt-4 text-center"
            style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            {[
              { label: 'Monitored', value: totalPUs, color: '#F1F5FB' },
              { label: 'Reporting', value: reportingPUs, color: '#00D4FF' },
              { label: 'Crypto pass', value: '98.7%', color: '#00E599' },
            ].map((m, i) => (
              <div
                key={i}
                className="py-1 px-2"
                style={
                  i === 1
                    ? {
                        borderLeft: '1px solid rgba(255,255,255,0.08)',
                        borderRight: '1px solid rgba(255,255,255,0.08)',
                      }
                    : {}
                }
              >
                <div className="font-mono-num text-[14px] font-bold" style={{ color: m.color }}>
                  {m.value}
                </div>
                <div
                  className="text-[10px] font-medium mt-1 uppercase tracking-wider text-[#8A9BB8] whitespace-nowrap"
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
