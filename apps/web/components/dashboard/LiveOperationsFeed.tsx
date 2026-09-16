'use client';

import React, { useState } from 'react';
import { ActivityEvent } from '@/lib/mock-data';
import {
  Radio,
  ArrowUpRight,
  MapPin,
  Clock,
  FileWarning,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
} from 'lucide-react';

interface LiveOperationsFeedProps {
  events: ActivityEvent[];
  onEventClick?: (event: ActivityEvent) => void;
  onViewAll?: () => void;
  className?: string;
}

export function LiveOperationsFeed({
  events,
  onEventClick,
  onViewAll,
  className = '',
}: LiveOperationsFeedProps) {
  const [filter, setFilter] = useState<'All' | 'Critical' | 'Flagged' | 'Verified'>('All');

  const filteredEvents = events.filter((evt) => {
    if (filter === 'All') return true;
    if (filter === 'Critical')
      return evt.severity === 'critical' || evt.type === 'incident_created';
    if (filter === 'Flagged')
      return evt.type === 'reconciliation_flag' || evt.severity === 'warning';
    if (filter === 'Verified')
      return evt.type === 'result_verified' || evt.type === 'result_submitted';
    return true;
  });

  return (
    <div className={`flex flex-col flex-1 min-h-0 w-full select-none ${className}`}>
      {/* Header with Title + Filter Pills */}
      <div className="shrink-0 mb-4">
        <div className="flex items-center justify-between pb-4 mb-4 shrink-0 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse" />
              <h3 className="text-[13px] font-black tracking-[0.1em] uppercase text-[#EEF2FA] font-display">
                Field Activity Feed
              </h3>
            </div>
            <div className="text-[11px] font-semibold tracking-wide uppercase text-[#8A9BB8]">
              Streaming events from 546 sensors
            </div>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-2 cursor-pointer transition-all hover:bg-[#00F0FF]/15 text-[#00F0FF] text-[12px] font-bold tracking-wide uppercase border border-[#00F0FF]/35 select-none shrink-0"
            style={{
              padding: '6px 14px',
              height: '34px',
              borderRadius: '8px',
              boxShadow: '0 0 10px rgba(0, 240, 255, 0.1)',
            }}
          >
            <span>View Log</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* Filter Pills with generous button padding and margins */}
        <div
          className="flex items-center gap-2 rounded-xl border select-none shrink-0 overflow-x-auto custom-scrollbar"
          style={{
            background: '#070D18',
            borderColor: 'rgba(255, 255, 255, 0.16)',
            boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.6), 0 1px 2px rgba(255, 255, 255, 0.04)',
            padding: '6px',
            borderRadius: '14px',
          }}
        >
          {(['All', 'Critical', 'Flagged', 'Verified'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`inline-flex items-center justify-center min-w-[66px] px-3.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 text-[12.5px] font-bold tracking-wide uppercase transition-all duration-150 cursor-pointer leading-normal select-none ${
                filter === tab
                  ? 'bg-[#00F0FF] text-[#060B14] shadow-[0_0_16px_rgba(0,240,255,0.45)] ring-1 ring-[#00F0FF]'
                  : 'text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/[0.08]'
              }`}
              style={{
                height: '34px',
                borderRadius: '8px',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Events List — Scrollable flex container with comfortable item breathing room */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-3 pr-1.5 custom-scrollbar">
        {filteredEvents.map((evt, idx) => {
          const isCritical = evt.severity === 'critical' || evt.type === 'incident_created';
          const isFlagged = evt.type === 'reconciliation_flag' || evt.severity === 'warning';
          const isVerified = evt.type === 'result_verified' || evt.type === 'result_submitted';

          let badgeText = 'INFO';
          let badgeBg = 'rgba(59, 130, 246, 0.15)';
          let badgeColor = '#60A5FA';
          let badgeBorder = 'rgba(59, 130, 246, 0.3)';

          if (isCritical) {
            badgeText = 'CRITICAL';
            badgeBg = 'rgba(239, 68, 68, 0.15)';
            badgeColor = '#EF4444';
            badgeBorder = 'rgba(239, 68, 68, 0.35)';
          } else if (isFlagged) {
            badgeText = 'FLAGGED';
            badgeBg = 'rgba(245, 183, 43, 0.15)';
            badgeColor = '#F5B72B';
            badgeBorder = 'rgba(245, 183, 43, 0.35)';
          } else if (isVerified) {
            badgeText = 'VERIFIED';
            badgeBg = 'rgba(0, 229, 153, 0.15)';
            badgeColor = '#00E599';
            badgeBorder = 'rgba(0, 229, 153, 0.35)';
          }

          // Generate or extract a technical code (e.g. PU-0234)
          const techCode = evt.location.includes('PU-')
            ? evt.location.split('•')[0].trim()
            : `EVT-${1000 + idx * 7}`;

          return (
            <div
              key={evt.id}
              onClick={() => onEventClick?.(evt)}
              className="rounded-xl cursor-pointer transition-all duration-150 group border border-white/[0.08] hover:border-[#00F0FF]/40 hover:bg-[#121A2A]"
              style={{
                background: 'rgba(10, 16, 28, 0.75)',
                padding: '16px 18px',
                borderRadius: '12px',
              }}
            >
              {/* Top line: Status Badge + Tech ID + Timestamp */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-flex items-center justify-center text-[10px] font-black uppercase tracking-wider shrink-0 select-none"
                    style={{
                      background: badgeBg,
                      color: badgeColor,
                      border: `1px solid ${badgeBorder}`,
                      padding: '4px 10px',
                      borderRadius: '6px',
                      height: '24px',
                      lineHeight: 1,
                    }}
                  >
                    {badgeText}
                  </span>
                  <span className="font-mono-num text-[11px] font-bold text-[#8A9BB8]">
                    {techCode}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-[#6B7A90] font-mono-num">
                  <Clock size={11} />
                  <span>{evt.time}</span>
                </div>
              </div>

              {/* Title */}
              <div className="text-[13.5px] font-bold text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors leading-snug mb-2">
                {evt.title}
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5 text-[12px] text-[#8A9BB8] truncate">
                <MapPin size={11} className="shrink-0 text-[#6B7A90]" />
                <span className="truncate">{evt.location}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Status Ticker */}
      <div
        className="mt-3 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-[#8A9BB8] shrink-0"
        style={{ padding: '8px 4px 0 4px' }}
      >
        <span className="flex items-center gap-2">
          <Radio size={13} className="text-[#00E599]" />
          <span className="font-semibold">Real-time WebSocket active</span>
        </span>
        <span className="font-mono-num font-bold text-[#EEF2FA]">
          {filteredEvents.length} events
        </span>
      </div>
    </div>
  );
}
