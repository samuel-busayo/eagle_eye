'use client';

import React from 'react';
import { LgaPerformanceItem } from '@/lib/mock-data';
import { ChevronRight, TrendingUp, TrendingDown, Network, Activity } from 'lucide-react';
import { AnimatedNumber } from '@/components/shared/AnimatedNumber';

interface LgaPerformanceProps {
  lgas: LgaPerformanceItem[];
  recentlyUpdatedLga?: string | null;
  onSelectLga?: (lgaId: string) => void;
  onViewAll?: () => void;
  className?: string;
}

export function LgaPerformance({
  lgas,
  recentlyUpdatedLga,
  onSelectLga,
  onViewAll,
  className = '',
}: LgaPerformanceProps) {
  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-2 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#00E599]/10 border border-[#00E599]/30 shadow-[0_0_12px_rgba(0,229,153,0.15)]">
            <Network size={14} className="text-[#00E599]" />
          </div>
          <div>
            <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
              LGA Collation Status
            </h3>
            <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
              Transmission velocity & lead
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-80 text-[#00F0FF] text-[10px] font-bold tracking-wider uppercase"
        >
          <span>View Grid</span>
          <ChevronRight size={11} />
        </button>
      </div>

      {/* LGA Tactical Table */}
      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar my-1 min-w-0">
        <table className="tactical-table w-full min-w-[320px]">
          <thead>
            <tr>
              <th className="py-2.5 px-3 text-[9px] whitespace-nowrap">LGA Node</th>
              <th className="py-2.5 px-3 text-[9px] whitespace-nowrap">Transmitted</th>
              <th className="py-2.5 px-3 text-[9px] whitespace-nowrap">Units</th>
              <th className="py-2.5 px-3 text-[9px] text-right whitespace-nowrap">
                Lead Candidate
              </th>
            </tr>
          </thead>
          <tbody>
            {lgas.map((lga) => {
              const isRecentlyActive =
                recentlyUpdatedLga &&
                (recentlyUpdatedLga.toLowerCase().includes(lga.name.toLowerCase()) ||
                  lga.name.toLowerCase().includes(recentlyUpdatedLga.toLowerCase()));

              const isAlert = lga.status === 'critical' && lga.reportingPct > 0;
              const isWarning = lga.status === 'warning';
              const dotColor = isAlert ? '#FF4D6D' : isWarning ? '#F5B72B' : '#00E599';
              const textColor = isAlert ? '#FF4D6D' : isWarning ? '#FBB14B' : '#00E599';

              // Clean candidate name e.g. "Candidate A" -> "Cand. A"
              const match = (lga.leadCandidate || '').match(/^(.*?)(?:\s*\((.*?)\))?$/);
              const rawName = match ? match[1] : lga.leadCandidate;
              const displayCand = (rawName || 'Awaiting Collation').replace('Candidate ', 'Cand. ');
              const partyCode = match && match[2] ? match[2] : lga.leadPartyCode || null;

              const reportedCount = lga.reportingPUs ?? Math.round((lga.reportingPct / 100) * lga.totalPUs);

              return (
                <tr
                  key={lga.id}
                  onClick={() => onSelectLga?.(lga.id)}
                  className={`cursor-pointer group transition-all duration-300 ${
                    isRecentlyActive
                      ? 'bg-[#00F0FF]/10 shadow-[inset_0_0_12px_rgba(0,240,255,0.2)] border-l-2 border-l-[#00F0FF]'
                      : 'hover:bg-[#121A2A]'
                  }`}
                >
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                          isRecentlyActive ? 'animate-ping' : ''
                        }`}
                        style={{ background: dotColor, boxShadow: `0 0 6px ${dotColor}` }}
                      />
                      <span className="font-bold text-xs text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors">
                        {lga.name}
                      </span>
                      {isRecentlyActive && (
                        <span className="inline-flex items-center gap-1 text-[8.5px] font-black uppercase px-1.5 py-0.5 rounded bg-[#00F0FF]/20 text-[#00F0FF] border border-[#00F0FF]/30 animate-pulse shrink-0">
                          <Activity size={8} />
                          <span>LIVE</span>
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-12 sm:w-14 h-1.5 rounded-full overflow-hidden bg-[#1E293B]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, Math.max(0, lga.reportingPct))}%`,
                            background: dotColor,
                            boxShadow: `0 0 6px ${dotColor}80`,
                            transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        />
                      </div>
                      <span
                        className="font-mono-num text-[11px] font-black min-w-[36px]"
                        style={{ color: textColor }}
                      >
                        <AnimatedNumber
                          value={`${lga.reportingPct.toFixed(1)}%`}
                          duration={1000}
                        />
                      </span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 font-mono-num text-xs whitespace-nowrap">
                    <span className="text-[#EEF2FA] font-bold">
                      <AnimatedNumber value={reportedCount} duration={1000} />
                    </span>
                    <span className="text-[#506080]"> / {lga.totalPUs}</span>
                  </td>
                  <td className="py-2.5 px-3 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      {lga.trendAlert ? (
                        <TrendingDown size={11} className="text-[#FF4D6D] shrink-0" />
                      ) : (
                        <TrendingUp size={11} className="text-[#00E599] shrink-0" />
                      )}
                      <span
                        className="text-xs font-bold text-[#EEF2FA] whitespace-nowrap truncate max-w-[85px] sm:max-w-none"
                        title={lga.leadCandidate}
                      >
                        {displayCand}
                      </span>
                      {partyCode && (
                        <span
                          className="inline-flex items-center justify-center text-[8.5px] font-black uppercase px-1.5 py-0.5 rounded shrink-0 border"
                          style={{
                            background: `${lga.leadPartyColor || '#3B82F6'}20`,
                            color: lga.leadPartyColor || '#3B82F6',
                            borderColor: `${lga.leadPartyColor || '#3B82F6'}40`,
                          }}
                        >
                          {partyCode}
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
