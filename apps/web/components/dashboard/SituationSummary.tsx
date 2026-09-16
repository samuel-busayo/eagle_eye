'use client';

import React, { useState } from 'react';
import { CommandCentreState } from '@/lib/demo-simulator';
import { AlertTriangle, CheckCircle, Info, Clock, ExternalLink } from 'lucide-react';

interface SituationSummaryProps {
  state: CommandCentreState;
}

type Filter = 'all' | 'critical' | 'high' | 'medium';

const MOCK_INCIDENTS = [
  {
    id: 'INC-4421',
    title: 'Transmission delay — Ohafia Ward 12',
    src: 'Ohafia LGA · Ward 12',
    time: '12s ago',
    severity: 'critical' as const,
  },
  {
    id: 'INC-4420',
    title: 'Agent offline — Bende South PU',
    src: 'Bende LGA · PU 08',
    time: '47s ago',
    severity: 'high' as const,
  },
  {
    id: 'INC-4419',
    title: 'Reconciliation mismatch flagged',
    src: 'Isuikwuato LGA · Ward 03',
    time: '1m ago',
    severity: 'high' as const,
  },
  {
    id: 'INC-4418',
    title: 'Slow network on Form EC8A upload',
    src: 'Arochukwu LGA · Ward 07',
    time: '2m ago',
    severity: 'medium' as const,
  },
];

const SEVERITY_STYLES = {
  critical: {
    label: 'CRITICAL',
    bg: 'rgba(239,68,68,0.12)',
    color: '#F87171',
    border: 'rgba(239,68,68,0.25)',
  },
  high: {
    label: 'HIGH',
    bg: 'rgba(245,158,11,0.12)',
    color: '#FCD34D',
    border: 'rgba(245,158,11,0.25)',
  },
  medium: {
    label: 'MEDIUM',
    bg: 'rgba(59,130,246,0.12)',
    color: '#93C5FD',
    border: 'rgba(59,130,246,0.25)',
  },
};

export function SituationSummary({ state }: SituationSummaryProps) {
  const { kpis, candidates } = state;
  const [activeFilter, setActiveFilter] = useState<Filter>('all');

  const filtered =
    activeFilter === 'all'
      ? MOCK_INCIDENTS
      : MOCK_INCIDENTS.filter((i) => i.severity === activeFilter);

  return (
    <div className="flex flex-col h-full">
      {/* Card header — Sentinel eyebrow pattern */}
      <div className="pb-4 mb-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="pulse-dot-red" />
              <span
                className="text-[10px] font-bold tracking-[0.12em] uppercase"
                style={{ color: '#4B5C72' }}
              >
                Live
              </span>
            </div>
            <h3
              className="font-display font-bold"
              style={{ fontSize: '1.125rem', color: '#F1F5FB', letterSpacing: '-0.01em' }}
            >
              Incident feed
            </h3>
            <p style={{ fontSize: '12px', color: '#6B7A90', marginTop: '2px' }}>
              Streaming from {kpis.pollingUnits.reportingCount} active units
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {(['all', 'critical', 'high', 'medium'] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActiveFilter(f)}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold capitalize cursor-pointer transition-all"
                style={
                  activeFilter === f
                    ? { background: '#00D4FF', color: '#060B14', fontWeight: 700 }
                    : {
                        background: 'rgba(255,255,255,0.05)',
                        color: '#6B7A90',
                        border: '1px solid rgba(255,255,255,0.07)',
                      }
                }
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Incident rows — Sentinel feed style */}
      <div className="flex flex-col gap-2 flex-1">
        {filtered.map((inc) => {
          const sev = SEVERITY_STYLES[inc.severity];
          return (
            <div
              key={inc.id}
              className="flex items-start gap-3 p-3 rounded-xl transition-all cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.025)';
              }}
            >
              {/* Severity badge */}
              <span
                className="text-[9px] font-black px-2 py-0.5 rounded-md shrink-0 mt-0.5 leading-none"
                style={{ background: sev.bg, color: sev.color, border: `1px solid ${sev.border}` }}
              >
                {sev.label}
              </span>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] font-semibold truncate" style={{ color: '#E2E8F0' }}>
                  {inc.title}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px]" style={{ color: '#4B5C72' }}>
                    {inc.src}
                  </span>
                  <span style={{ color: '#2B3B50' }}>·</span>
                  <span
                    className="flex items-center gap-1 text-[11px]"
                    style={{ color: '#4B5C72' }}
                  >
                    <Clock size={10} />
                    {inc.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <CheckCircle size={24} style={{ color: '#00E599' }} className="mb-2" />
            <div className="text-[13px] font-semibold" style={{ color: '#F1F5FB' }}>
              No {activeFilter} incidents
            </div>
            <div className="text-[11px] mt-1" style={{ color: '#4B5C72' }}>
              All clear at this severity level
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <button
        type="button"
        className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all text-[12.5px] font-semibold cursor-pointer"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#6B7A90',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,183,43,0.3)';
          (e.currentTarget as HTMLElement).style.color = '#F5B72B';
          (e.currentTarget as HTMLElement).style.background = 'rgba(245,183,43,0.05)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
          (e.currentTarget as HTMLElement).style.color = '#6B7A90';
          (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
        }}
      >
        <ExternalLink size={13} />
        View Full Incident Log
      </button>
    </div>
  );
}
