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
    <div className={`flex flex-col h-full justify-between select-none ${className}`}>
      {/* Header with Title + Filter Pills */}
      <div>
        <div className="flex items-center justify-between pb-3 mb-3 shrink-0 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
              <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
                Field Activity Feed
              </h3>
            </div>
            <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
              Streaming events from 512 sensors
            </div>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-80 text-[#00F0FF] text-[10px] font-bold tracking-wider uppercase"
          >
            <span>View Log</span>
            <ArrowUpRight size={11} />
          </button>
        </div>

        {/* Filter Pills with horizontal scroll/flex to prevent clipping */}
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1 mb-2">
          {(['All', 'Critical', 'Flagged', 'Verified'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`soc-filter-pill whitespace-nowrap shrink-0 text-[8.5px] px-2 py-0.5 ${
                filter === tab ? 'soc-filter-pill-active' : 'soc-filter-pill-inactive'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1 my-1">
        {filteredEvents.slice(0, 6).map((evt, idx) => {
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
              className="p-2.5 rounded-lg cursor-pointer transition-all duration-150 group border border-white/5 hover:border-[#00F0FF]/30 hover:bg-[#121A2A]"
              style={{
                background: 'rgba(10, 16, 28, 0.65)',
              }}
            >
              {/* Top line: Status Badge + Tech ID + Timestamp */}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded"
                    style={{
                      background: badgeBg,
                      color: badgeColor,
                      border: `1px solid ${badgeBorder}`,
                    }}
                  >
                    {badgeText}
                  </span>
                  <span className="font-mono-num text-[10px] font-bold text-[#8A9BB8]">
                    {techCode}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[9px] text-[#506080] font-mono-num">
                  <Clock size={10} />
                  <span>{evt.time || '12s ago'}</span>
                </div>
              </div>

              {/* Title */}
              <div className="text-xs font-bold text-[#EEF2FA] leading-tight group-hover:text-[#00F0FF] transition-colors mb-1">
                {evt.title}
              </div>

              {/* Metadata */}
              <div className="flex items-center gap-1.5 text-[10px] text-[#8A9BB8] truncate">
                <MapPin size={10} className="text-[#506080] shrink-0" />
                <span className="truncate">{evt.location}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Status Ticker */}
      <div className="pt-2.5 mt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-[#8A9BB8]">
        <span className="flex items-center gap-1.5">
          <Radio size={11} className="text-[#00E599]" />
          <span>Real-time WebSocket active</span>
        </span>
        <span className="font-mono-num font-bold text-[#EEF2FA]">
          {filteredEvents.length} events
        </span>
      </div>
    </div>
  );
}
