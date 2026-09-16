'use client';

import React from 'react';
import { LineChart, BarChart2, TrendingUp, Activity } from 'lucide-react';
import { INITIAL_LGAS, INITIAL_CANDIDATES } from '@/lib/mock-data';

export default function AnalyticsPage() {
  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex items-center justify-between border-l-4 border-l-[#F5B72B]">
        <div>
          <div className="flex items-center gap-2">
            <LineChart size={20} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              STATISTICAL ANALYTICS & TURNOUT FORECASTS
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Comparative historical margins, voter turnout curves, and demographic distribution.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="command-card p-4 space-y-3">
          <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
            LGA TURNOUT COMPARISON
          </h3>
          <div className="space-y-2 text-xs">
            {INITIAL_LGAS.map((lga) => (
              <div
                key={lga.id}
                className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] flex justify-between items-center"
              >
                <span className="font-bold text-[#F3F6FC]">{lga.name}</span>
                <span className="font-mono text-xs font-bold text-[#22C55E]">
                  {lga.reportingPct}% Reporting
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="command-card p-4 space-y-3">
          <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
            CANDIDATE VOTE SHARE BREAKDOWN
          </h3>
          <div className="space-y-2 text-xs">
            {INITIAL_CANDIDATES.map((cand) => (
              <div
                key={cand.id}
                className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] flex justify-between items-center"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: cand.color }}
                  />
                  <span className="font-bold text-[#F3F6FC]">
                    {cand.name} ({cand.partyCode})
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[#F3F6FC]">
                  {cand.votes.toLocaleString()} ({cand.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
