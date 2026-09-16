'use client';

import React from 'react';
import { Megaphone, Users, Globe, Target } from 'lucide-react';
import { INITIAL_CAMPAIGN_PERFORMANCE } from '@/lib/mock-data';

export default function CampaignPage() {
  const data = INITIAL_CAMPAIGN_PERFORMANCE;

  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex items-center justify-between border-l-4 border-l-[#F5B72B]">
        <div>
          <div className="flex items-center gap-2">
            <Megaphone size={20} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              CAMPAIGN GROUND OPERATIONS & VOLUNTEER METRICS
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Real-time mobilisation tracking, volunteer canvassing, and ward-level rally metrics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#F5B72B] text-xs font-bold uppercase">
            <Users size={16} />
            <span>Volunteers Active</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">
            {data.volunteerActivity.count.toLocaleString()}
          </div>
          <div className="text-xs text-[#10B981] font-semibold">
            {data.volunteerActivity.change} this week
          </div>
        </div>

        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase">
            <Globe size={16} />
            <span>Community Reach</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">
            {data.communityReach.count.toLocaleString()}
          </div>
          <div className="text-xs text-[#10B981] font-semibold">
            {data.communityReach.change} this week
          </div>
        </div>

        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#10B981] text-xs font-bold uppercase">
            <Target size={16} />
            <span>Engagement Rate</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">
            {data.engagementRate.rate}
          </div>
          <div className="text-xs text-[#10B981] font-semibold">
            {data.engagementRate.change} this week
          </div>
        </div>
      </div>
    </div>
  );
}
