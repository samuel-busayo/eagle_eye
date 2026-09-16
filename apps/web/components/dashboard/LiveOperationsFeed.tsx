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
    <div className={`flex flex-col h-full select-none ${className}`}>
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
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg cursor-pointer transition-all hover:bg-[#00F0FF]/15 text-[#00F0FF] text-xs font-bold tracking-wider uppercase border border-[#00F0FF]/30 leading-none"
          >
            <span>View Log</span>
            <ArrowUpRight size={13} />
          </button>
        </div>

        {/* Filter Pills with proper button padding and margins */}
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1 shrink-0">
          {(['All', 'Critical', 'Flagged', 'Verified'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 text-xs font-semibold transition-all cursor-pointer leading-none ${
                filter === tab
                  ? 'bg-[#00F0FF] text-[#060B14] font-bold shadow-[0_0_12px_rgba(0,240,255,0.35)]'
                  : 'bg-white/[0.04] text-[#8A9BB8] border border-white/[0.08] hover:text-[#F1F5FB] hover:bg-white/[0.08]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Events List — Scrollable flex container with comfortable item breathing room */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar space-y-2.5 pr-1">
        {filteredEvents.map((evt, idx) => {
          const isCritical = evt.severity === 'critical' || evt.type === 'incident_created';
          const isFlagged = evt.type === 'reconciliation_flag';
          const isVerified = evt.type === 'result_verified' || evt.type === 'result_submitted';

          let badgeText = 'INFO';
          let badgeBg = 'rgba(59, 130, 246, 0.15)';
          let badgeColor = '#60A5FA';
          let badgeBorder = 'rgba(59, 130, 246, 0.3)';

          if (isCritical) {
            badgeText = 'CRITICAL';
            badgeBg = 'rgba(255, 77, 109, 0.15)';
            badgeColor = '#FF4D6D';
            badgeBorder = 'rgba(255, 77, 109, 0.35)';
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
              className="px-5 py-4 rounded-xl cursor-pointer transition-all duration-150 group border border-white/[0.06] hover:border-[#00F0FF]/30 hover:bg-[#121A2A]"
              style={{
                background: 'rgba(10, 16, 28, 0.65)',
              }}
            >
              {/* Top line: Status Badge + Tech ID + Timestamp */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-flex items-center justify-center text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md leading-none"
                    style={{
                      background: badgeBg,
                      color: badgeColor,
                      border: `1px solid ${badgeBorder}`,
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
      <div className="pt-3 mt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-[#8A9BB8] shrink-0">
        <span className="flex items-center gap-2">
          <Radio size={12} className="text-[#00E599]" />
          <span>Real-time WebSocket active</span>
        </span>
        <span className="font-mono-num font-bold text-[#EEF2FA]">
          {filteredEvents.length} events
        </span>
      </div>
    </div>
  );
}
