'use client';

import React from 'react';
import { CandidateResult } from '@/lib/mock-data';
import { TrendingUp, Award, ChevronRight } from 'lucide-react';

interface ResultsSnapshotProps {
  candidates: CandidateResult[];
  totalVotes?: number;
  onViewResults?: () => void;
}

export function ResultsSnapshot({
  candidates,
  totalVotes = 87421,
  onViewResults,
}: ResultsSnapshotProps) {
  const sorted = [...candidates].sort((a, b) => b.votes - a.votes);
  const leader = sorted[0];
  const secondPlace = sorted[1];
  const margin = leader && secondPlace ? leader.votes - secondPlace.votes : 0;
  const marginPct = totalVotes > 0 ? ((margin / totalVotes) * 100).toFixed(1) : '0.0';

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center justify-between pb-3 mb-4 shrink-0"
        style={{ borderBottom: '1px solid rgba(30,51,82,0.5)' }}
      >
        <div>
          <div
            className="text-[10px] font-black tracking-[0.14em] uppercase mb-0.5"
            style={{ color: '#EEF2FA' }}
          >
            Results Snapshot
          </div>
          <div
            className="text-[8.5px] font-semibold tracking-widest uppercase"
            style={{ color: '#364E6E' }}
          >
            Abia North Senatorial
          </div>
        </div>
        <button
          type="button"
          onClick={onViewResults}
          className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-70"
          style={{
            color: '#F5B72B',
            fontSize: '0.625rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          Full Analytics
          <ChevronRight size={10} />
        </button>
      </div>

      {/* Leader highlight */}
      {leader && (
        <div
          className="mb-4 rounded-md p-3 relative overflow-hidden shrink-0"
          style={{
            background: `linear-gradient(135deg, ${leader.color}14 0%, rgba(10,18,32,0.8) 100%)`,
            border: `1px solid ${leader.color}30`,
          }}
        >
          <div
            className="absolute top-0 left-0 bottom-0 w-0.5"
            style={{ background: leader.color }}
          />
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <Award size={12} style={{ color: leader.color }} />
              <span
                className="text-[9px] font-bold tracking-[0.1em] uppercase"
                style={{ color: leader.color }}
              >
                Leading
              </span>
            </div>
            <div
              className="text-[10px] font-bold leading-normal inline-flex items-center justify-center"
              style={{
                background: `${leader.color}18`,
                color: leader.color,
                border: `1px solid ${leader.color}30`,
                padding: '5px 12px',
                borderRadius: '8px',
              }}
            >
              +{marginPct}%
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span
              className="font-mono-num font-black"
              style={{ fontSize: '1.5rem', color: '#EEF2FA', letterSpacing: '-0.03em' }}
            >
              {leader.votes.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold" style={{ color: leader.color }}>
              {leader.percentage}%
            </span>
          </div>
          <div className="text-[10px] font-semibold mt-0.5 truncate" style={{ color: '#8A9BB8' }}>
            {leader.name}
          </div>
        </div>
      )}

      {/* Candidates */}
      <div className="flex-1 space-y-3 overflow-hidden">
        {sorted.map((cand, idx) => (
          <div key={cand.id}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: cand.color }} />
                <span
                  className="text-[10px] font-semibold truncate"
                  style={{ color: idx === 0 ? '#EEF2FA' : '#8A9BB8' }}
                >
                  {cand.name}
                </span>
              </div>
              <div className="flex items-baseline gap-2 shrink-0">
                <span
                  className="font-mono-num text-[11px] font-bold"
                  style={{ color: idx === 0 ? '#EEF2FA' : '#8A9BB8' }}
                >
                  {cand.votes.toLocaleString()}
                </span>
                <span
                  className="font-mono-num text-[10px] font-black w-9 text-right"
                  style={{ color: idx === 0 ? cand.color : '#506080' }}
                >
                  {cand.percentage}%
                </span>
              </div>
            </div>
            <div
              className="h-1.5 w-full rounded-full overflow-hidden"
              style={{ background: 'rgba(30,51,82,0.5)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${cand.percentage}%`,
                  background:
                    idx === 0
                      ? `linear-gradient(90deg, ${cand.color}CC, ${cand.color})`
                      : `${cand.color}80`,
                  boxShadow: idx === 0 ? `0 0 8px ${cand.color}60` : 'none',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        className="pt-3 mt-3 flex items-center justify-between shrink-0"
        style={{ borderTop: '1px solid rgba(30,51,82,0.4)' }}
      >
        <div>
          <div
            className="text-[8px] font-bold uppercase tracking-widest"
            style={{ color: '#364E6E' }}
          >
            Total Valid Votes
          </div>
          <div className="font-mono-num text-[13px] font-black mt-0.5" style={{ color: '#EEF2FA' }}>
            {totalVotes.toLocaleString()}
          </div>
        </div>
        <div
          className="flex items-center gap-1.5 px-2 py-1 rounded"
          style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)' }}
        >
          <TrendingUp size={11} style={{ color: '#22C55E' }} />
          <span className="text-[9px] font-bold" style={{ color: '#22C55E' }}>
            +2.4% since last hour
          </span>
        </div>
      </div>
    </div>
  );
}
