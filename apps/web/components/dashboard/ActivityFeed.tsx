'use client';

import React from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck, UserCheck, AlertCircle } from 'lucide-react';
import { ActivityEvent } from '@/lib/mock-data';

interface ActivityFeedProps {
  events: ActivityEvent[];
  onViewAll?: () => void;
  onEventClick?: (event: ActivityEvent) => void;
}

export function ActivityFeed({ events, onViewAll, onEventClick }: ActivityFeedProps) {
  return (
    <div className="command-card p-4 flex flex-col h-[400px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 pb-1 border-b border-[#1D304A]/60">
        <h3 className="section-title text-[13px] tracking-wider text-[#F3F6FC]">
          LIVE ACTIVITY FEED
        </h3>
        <button
          type="button"
          onClick={onViewAll}
          className="text-[11px] font-semibold text-[#8B9AB5] hover:text-[#F5B72B] transition-colors cursor-pointer"
        >
          View all →
        </button>
      </div>

      {/* Events List */}
      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
        {events.map((evt) => {
          let Icon = CheckCircle2;
          let iconBg = 'bg-[#22C55E]/15 border-[#22C55E]/30 text-[#22C55E]';
          let titleColor = 'text-[#F3F6FC]';

          if (evt.type === 'reconciliation_flag') {
            Icon = AlertTriangle;
            iconBg = 'bg-[#F5B72B]/15 border-[#F5B72B]/30 text-[#F5B72B]';
            titleColor = 'text-[#F5B72B] font-semibold';
          } else if (evt.type === 'result_verified') {
            Icon = ShieldCheck;
            iconBg = 'bg-[#3B82F6]/15 border-[#3B82F6]/30 text-[#3B82F6]';
          } else if (evt.type === 'incident_created') {
            Icon = AlertCircle;
            iconBg = 'bg-[#EF4444]/15 border-[#EF4444]/30 text-[#EF4444]';
            titleColor = 'text-[#EF4444] font-semibold';
          } else if (evt.type === 'agent_online') {
            Icon = UserCheck;
            iconBg = 'bg-[#3B82F6]/15 border-[#3B82F6]/30 text-[#60A5FA]';
          }

          return (
            <div
              key={evt.id}
              onClick={() => onEventClick?.(evt)}
              className="flex items-start gap-2.5 p-2 rounded hover:bg-gradient-to-r hover:from-[#111B2B]/90 hover:to-transparent transition-all cursor-pointer group hover:translate-x-1"
            >
              {/* Icon */}
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_10px_rgba(0,0,0,0.2)] ${iconBg}`}>
                <Icon size={14} />
              </div>

              {/* Text info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-1">
                  <div className={`text-xs ${titleColor} truncate`}>
                    {evt.title}
                  </div>
                  <span className="text-[10px] font-mono-num text-[#53627A] shrink-0">
                    {evt.time}
                  </span>
                </div>
                <div className="text-[11px] text-[#8B9AB5] truncate mt-0.5">
                  {evt.location}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
