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

        <div className="flex items-center gap-2">
          {/* Filter Pills with overflow protection */}
          <div
            className="flex items-center rounded-xl bg-[#0A1220] border border-white/10 overflow-x-auto custom-scrollbar"
            style={{ padding: '3px 4px', gap: '3px' }}
          >
            {(['Overall', 'By LGA', 'By Ward'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`soc-filter-pill whitespace-nowrap text-[11px] font-bold ${
                  filter === tab ? 'soc-filter-pill-active' : 'soc-filter-pill-inactive'
                }`}
                style={{ padding: '4px 10px', minHeight: '26px', borderRadius: '6px' }}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-80 text-[#00F0FF] text-[11px] font-bold tracking-wider uppercase ml-1 shrink-0"
            style={{ padding: '4px 8px' }}
          >
            <span>View All</span>
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* Main Stats Body with Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-4 sm:gap-5 flex-1 my-2">
        {/* Left: Gauge + Growth Score */}
        <div
          className="sm:col-span-5 flex items-center gap-4 rounded-xl bg-white/[0.025] border border-white/10 shadow-sm"
          style={{ padding: '16px 18px', borderRadius: '14px' }}
        >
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
              <span className="text-xl font-black text-[#EEF2FA] font-mono-num">
                {data.overallScore}%
              </span>
            </div>
          </div>

          <div>
            <div className="text-xs sm:text-[13px] font-bold text-[#EEF2FA] leading-tight">Readiness Score</div>
            <div className="text-xs font-semibold text-[#00E599] flex items-center gap-1.5 mt-1.5">
              <TrendingUp size={13} />
              <span>{data.weeklyGrowth}</span>
            </div>
          </div>
        </div>

        {/* Right: Breakdown List with generous box-model padding */}
        <div className="sm:col-span-7 space-y-2.5 pt-2 sm:pt-0 sm:pl-4 border-t sm:border-t-0 sm:border-l border-white/10">
          {/* Volunteers */}
          <div
            className="flex items-center justify-between text-xs rounded-lg hover:bg-white/[0.04] transition-colors"
            style={{ padding: '8px 12px', borderRadius: '8px' }}
          >
            <div className="flex items-center gap-2.5">
              <Users size={14} className="text-[#8A9BB8]" />
              <span className="text-[#8A9BB8] text-xs font-medium">Volunteers Active</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono-num">
              <span className="font-black text-[#EEF2FA] text-xs sm:text-[13px]">
                {data.volunteerActivity.count.toLocaleString()}
              </span>
              <span
                className="inline-flex items-center justify-center text-[10px] font-bold text-[#00E599] bg-[#00E599]/15 border border-[#00E599]/30 leading-normal"
                style={{ padding: '2px 8px', borderRadius: '5px' }}
              >
                {data.volunteerActivity.change}
              </span>
            </div>
          </div>

          {/* Community Reach */}
          <div
            className="flex items-center justify-between text-xs rounded-lg hover:bg-white/[0.04] transition-colors"
            style={{ padding: '8px 12px', borderRadius: '8px' }}
          >
            <div className="flex items-center gap-2.5">
              <Compass size={14} className="text-[#8A9BB8]" />
              <span className="text-[#8A9BB8] text-xs font-medium">Voter Outreach</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono-num">
              <span className="font-black text-[#EEF2FA] text-xs sm:text-[13px]">
                {data.communityReach.count.toLocaleString()}
              </span>
              <span
                className="inline-flex items-center justify-center text-[10px] font-bold text-[#00E599] bg-[#00E599]/15 border border-[#00E599]/30 leading-normal"
                style={{ padding: '2px 8px', borderRadius: '5px' }}
              >
                {data.communityReach.change}
              </span>
            </div>
          </div>

          {/* Engagement Rate */}
          <div
            className="flex items-center justify-between text-xs rounded-lg hover:bg-white/[0.04] transition-colors"
            style={{ padding: '8px 12px', borderRadius: '8px' }}
          >
            <div className="flex items-center gap-2.5">
              <Radio size={14} className="text-[#8A9BB8]" />
              <span className="text-[#8A9BB8] text-xs font-medium">Field Engagement</span>
            </div>
            <div className="flex items-center gap-2.5 font-mono-num">
              <span className="font-black text-[#EEF2FA] text-xs sm:text-[13px]">{data.engagementRate.rate}</span>
              <span
                className="inline-flex items-center justify-center text-[10px] font-bold text-[#00E599] bg-[#00E599]/15 border border-[#00E599]/30 leading-normal"
                style={{ padding: '2px 8px', borderRadius: '5px' }}
              >
                {data.engagementRate.change}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
