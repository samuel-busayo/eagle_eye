'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp, ChevronRight, PieChart as PieIcon } from 'lucide-react';
import { CandidateResult } from '@/lib/mock-data';

interface ResultsOverviewProps {
  candidates: CandidateResult[];
  totalVotes?: number;
  onViewResults?: () => void;
  className?: string;
}

export function ResultsOverview({
  candidates,
  totalVotes,
  onViewResults,
  className = '',
}: ResultsOverviewProps) {
  const computedTotal =
    totalVotes || candidates.reduce((acc, c) => acc + c.votes, 0) || 206587;

  // Enhance colors with electric SOC palette
  const candidateColors: Record<string, string> = {
    'Candidate A': '#00F0FF', // Neon Cyan
    'Candidate B': '#F5B72B', // Electric Gold
    'Candidate C': '#A855F7', // Violet
    'Others': '#00E599',      // Mint
  };

  const chartData = candidates.map((c) => ({
    name: c.name,
    value: c.votes,
    color: candidateColors[c.name] || c.color || '#3B82F6',
  }));

  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-2 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#00F0FF]/10 border border-[#00F0FF]/30 shadow-[0_0_12px_rgba(0,240,255,0.15)]">
            <PieIcon size={14} className="text-[#00F0FF]" />
          </div>
          <div>
            <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
              Vote Distribution
            </h3>
            <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
              Candidate share · {computedTotal.toLocaleString()} ballots
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewResults}
          className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-80 text-[#00F0FF] text-[10px] font-bold tracking-wider uppercase"
        >
          <span>View Grid</span>
          <ChevronRight size={11} />
        </button>
      </div>

      {/* Donut Chart + Candidate Breakdown */}
      <div className="grid grid-cols-12 items-center gap-2 flex-1 my-1">
        {/* Donut Chart */}
        <div className="col-span-5 relative h-[175px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={54}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                stroke="#0A1220"
                strokeWidth={2}
                animationDuration={600}
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    style={{ filter: `drop-shadow(0 0 6px ${entry.color}60)` }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Centered Total Votes Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[7.5px] uppercase font-bold tracking-widest text-[#8A9BB8]">
              Total Ballots
            </span>
            <span className="text-sm font-black text-[#EEF2FA] font-mono-num leading-tight">
              {computedTotal.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Legend / Candidates List */}
        <div className="col-span-7 space-y-1.5 pl-2">
          {candidates.map((cand) => {
            const color = candidateColors[cand.name] || cand.color;
            return (
              <div
                key={cand.id}
                className="flex items-center justify-between text-xs p-1.5 rounded-lg border border-transparent hover:border-white/5 hover:bg-[#101828] transition-all"
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: color,
                      boxShadow: `0 0 8px ${color}`,
                    }}
                  />
                  <span className="font-bold text-[#EEF2FA] truncate text-[11px]">
                    {cand.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0 font-mono-num">
                  <span className="text-[#8A9BB8] font-medium text-[10.5px]">
                    {cand.votes.toLocaleString()}
                  </span>
                  <span
                    className="font-black text-xs w-11 text-right"
                    style={{ color: color }}
                  >
                    {cand.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom: Sparkline & Trend */}
      <div className="pt-2.5 mt-2 border-t border-white/5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <svg className="w-24 h-4 text-[#00E599]" viewBox="0 0 100 20" fill="none">
            <path
              d="M0 16 Q25 4, 50 11 T75 6 T100 2"
              stroke="#00E599"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 4px rgba(0, 229, 153, 0.5))' }}
            />
          </svg>
        </div>
        <div className="flex items-center gap-1 text-[10px] font-bold text-[#00E599]">
          <TrendingUp size={12} />
          <span>+2.4%</span>
          <span className="text-[#8A9BB8] font-normal">vs. prior update</span>
        </div>
      </div>
    </div>
  );
}
