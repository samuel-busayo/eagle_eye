'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, ChevronRight } from 'lucide-react';
import { CandidateResult } from '@/lib/mock-data';

interface ResultsOverviewProps {
  candidates: CandidateResult[];
  totalVotes?: number;
  onViewResults?: () => void;
  className?: string;
}

const PARTY_COLORS: Record<string, string> = {
  APC: '#00D4FF',
  PDP: '#F5B72B',
  LP: '#00E599',
  NNPP: '#A855F7',
  'Candidate A': '#00D4FF',
  'Candidate B': '#F5B72B',
  'Candidate C': '#A855F7',
  Others: '#00E599',
};

export function ResultsOverview({
  candidates,
  totalVotes,
  onViewResults,
  className = '',
}: ResultsOverviewProps) {
  const computedTotal = totalVotes || candidates.reduce((acc, c) => acc + c.votes, 0) || 206587;

  const chartData = candidates.map((c) => ({
    name: c.name,
    value: c.votes,
    color: PARTY_COLORS[c.name] || c.color || '#3B82F6',
  }));

  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Header — Sentinel card header pattern */}
      <div
        className="pb-4 mb-2 shrink-0"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-center justify-between">
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-4 h-4 rounded flex items-center justify-center"
                style={{ background: 'rgba(0,212,255,0.12)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#00D4FF' }} />
              </div>
              <span
                className="text-[10px] font-bold tracking-[0.1em] uppercase"
                style={{ color: '#4B5C72' }}
              >
                Results
              </span>
            </div>
            {/* Title */}
            <h3
              className="font-display font-bold"
              style={{ fontSize: '1.125rem', color: '#F1F5FB', letterSpacing: '-0.01em' }}
            >
              Vote distribution
            </h3>
            <p style={{ fontSize: '12px', color: '#6B7A90', marginTop: '2px' }}>
              Candidate share · {computedTotal.toLocaleString()} ballots
            </p>
          </div>

          <button
            type="button"
            onClick={onViewResults}
            className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-70 text-[12px] font-semibold"
            style={{ color: '#00D4FF' }}
          >
            <span>View grid</span>
            <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* Donut + legend */}
      <div className="grid grid-cols-12 items-center gap-2 flex-1 my-1">
        {/* Donut */}
        <div className="col-span-5 relative h-[175px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={52}
                outerRadius={76}
                paddingAngle={3}
                dataKey="value"
                stroke="transparent"
                animationDuration={600}
              >
                {chartData.map((entry, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={entry.color}
                    style={{ filter: `drop-shadow(0 0 5px ${entry.color}50)` }}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#0C1525',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#F1F5FB',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span
              className="text-[9px] font-bold uppercase tracking-widest"
              style={{ color: '#4B5C72' }}
            >
              Total
            </span>
            <span
              className="font-mono-num font-black leading-tight"
              style={{ fontSize: '0.9rem', color: '#F1F5FB' }}
            >
              {computedTotal.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="col-span-7 space-y-2 pl-2">
          {candidates.map((cand) => {
            const color = PARTY_COLORS[cand.name] || cand.color;
            return (
              <div
                key={cand.id}
                className="flex items-center justify-between p-2 rounded-lg transition-all"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.04)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.045)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.025)';
                }}
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}70` }}
                  />
                  <span className="text-[12px] font-semibold truncate" style={{ color: '#E2E8F0' }}>
                    {cand.name}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 shrink-0 font-mono-num">
                  <span className="text-[11px]" style={{ color: '#6B7A90' }}>
                    {cand.votes.toLocaleString()}
                  </span>
                  <span className="text-[12px] font-black w-10 text-right" style={{ color }}>
                    {cand.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trend footer */}
      <div
        className="pt-3 mt-1 shrink-0 flex items-center justify-between"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex items-center gap-2">
          <svg className="w-20 h-4" viewBox="0 0 100 20" fill="none">
            <path
              d="M0 16 Q25 4, 50 11 T75 6 T100 2"
              stroke="#00E599"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 3px rgba(0,229,153,0.5))' }}
            />
          </svg>
        </div>
        <div
          className="flex items-center gap-1.5 text-[11px] font-bold"
          style={{ color: '#00E599' }}
        >
          <TrendingUp size={12} />
          <span>+2.4%</span>
          <span className="font-normal" style={{ color: '#4B5C72' }}>
            vs. prior update
          </span>
        </div>
      </div>
    </div>
  );
}
