'use client';

import React, { useState } from 'react';
import { TrendingUp, ChevronRight, Activity, Users, Radio, Compass } from 'lucide-react';
import { INITIAL_CAMPAIGN_PERFORMANCE } from '@/lib/mock-data';

interface CampaignPerformanceProps {
  data?: typeof INITIAL_CAMPAIGN_PERFORMANCE;
  onViewAll?: () => void;
  className?: string;
}

export function CampaignPerformance({
  data = INITIAL_CAMPAIGN_PERFORMANCE,
  onViewAll,
  className = '',
}: CampaignPerformanceProps) {
  const [filter, setFilter] = useState<'Overall' | 'By LGA' | 'By Ward'>('Overall');

  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Header + Tabs with clean box-model separation */}
      <div className="flex items-center justify-between pb-3 mb-3 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#00E599]/10 border border-[#00E599]/30 shadow-[0_0_12px_rgba(0,229,153,0.15)]">
            <Activity size={14} className="text-[#00E599]" />
          </div>
          <div>
            <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
              Operations Health
            </h3>
            <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
              Mobilization index & outreach
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Filter Pills with overflow protection */}
          <div className="flex items-center p-0.5 rounded-lg bg-[#0A1220] border border-white/10 overflow-x-auto custom-scrollbar">
            {(['Overall', 'By LGA', 'By Ward'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`soc-filter-pill whitespace-nowrap text-[8.5px] px-2 py-0.5 ${
                  filter === tab ? 'soc-filter-pill-active' : 'soc-filter-pill-inactive'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-80 text-[#00F0FF] text-[10px] font-bold tracking-wider uppercase ml-1 shrink-0"
          >
            <span>View All</span>
            <ChevronRight size={11} />
          </button>
        </div>
      </div>

      {/* Main Stats Body with Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3 sm:gap-4 flex-1 my-1">
        {/* Left: Gauge + Growth Score */}
        <div className="sm:col-span-5 flex items-center gap-3.5 p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
          {/* Circular Donut Gauge */}
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-[#1E293B]"
                strokeWidth="3.2"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#00E599] transition-all duration-500"
                strokeDasharray={`${data.overallScore}, 100`}
                strokeWidth="3.2"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                style={{ filter: 'drop-shadow(0 0 6px rgba(0, 229, 153, 0.5))' }}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-black text-[#EEF2FA] font-mono-num">
                {data.overallScore}%
              </span>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-[#EEF2FA] leading-tight">
              Readiness Score
            </div>
            <div className="text-[10.5px] font-semibold text-[#00E599] flex items-center gap-1 mt-1">
              <TrendingUp size={12} />
              <span>{data.weeklyGrowth}</span>
            </div>
          </div>
        </div>

        {/* Right: Breakdown List with generous box-model padding */}
        <div className="sm:col-span-7 space-y-1.5 sm:space-y-2 pt-2 sm:pt-0 sm:pl-3 border-t sm:border-t-0 sm:border-l border-white/10">
          {/* Volunteers */}
          <div className="flex items-center justify-between text-xs p-1.5 rounded-lg hover:bg-white/[0.03] transition-colors">
            <div className="flex items-center gap-2">
              <Users size={12} className="text-[#8A9BB8]" />
              <span className="text-[#8A9BB8] text-[11px] font-medium">Volunteers Active</span>
            </div>
            <div className="flex items-center gap-2 font-mono-num">
              <span className="font-black text-[#EEF2FA] text-xs">
                {data.volunteerActivity.count.toLocaleString()}
              </span>
              <span className="text-[9.5px] font-bold text-[#00E599] px-1 py-0.2 rounded bg-[#00E599]/10">
                {data.volunteerActivity.change}
              </span>
            </div>
          </div>

          {/* Community Reach */}
          <div className="flex items-center justify-between text-xs p-1.5 rounded-lg hover:bg-white/[0.03] transition-colors">
            <div className="flex items-center gap-2">
              <Compass size={12} className="text-[#8A9BB8]" />
              <span className="text-[#8A9BB8] text-[11px] font-medium">Voter Outreach</span>
            </div>
            <div className="flex items-center gap-2 font-mono-num">
              <span className="font-black text-[#EEF2FA] text-xs">
                {data.communityReach.count.toLocaleString()}
              </span>
              <span className="text-[9.5px] font-bold text-[#00E599] px-1 py-0.2 rounded bg-[#00E599]/10">
                {data.communityReach.change}
              </span>
            </div>
          </div>

          {/* Engagement Rate */}
          <div className="flex items-center justify-between text-xs p-1.5 rounded-lg hover:bg-white/[0.03] transition-colors">
            <div className="flex items-center gap-2">
              <Radio size={12} className="text-[#8A9BB8]" />
              <span className="text-[#8A9BB8] text-[11px] font-medium">Field Engagement</span>
            </div>
            <div className="flex items-center gap-2 font-mono-num">
              <span className="font-black text-[#EEF2FA] text-xs">
                {data.engagementRate.rate}
              </span>
              <span className="text-[9.5px] font-bold text-[#00E599] px-1 py-0.2 rounded bg-[#00E599]/10">
                {data.engagementRate.change}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
