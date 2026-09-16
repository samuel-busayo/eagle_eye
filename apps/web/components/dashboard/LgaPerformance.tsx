'use client';

import React from 'react';
import { LgaPerformanceItem } from '@/lib/mock-data';
import { ChevronRight, TrendingUp, TrendingDown, Network } from 'lucide-react';

interface LgaPerformanceProps {
  lgas: LgaPerformanceItem[];
  onSelectLga?: (lgaId: string) => void;
  onViewAll?: () => void;
  className?: string;
}

export function LgaPerformance({
  lgas,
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
              <th className="py-2 px-2 text-[8.5px] whitespace-nowrap">LGA Node</th>
              <th className="py-2 px-2 text-[8.5px] whitespace-nowrap">Transmitted</th>
              <th className="py-2 px-2 text-[8.5px] whitespace-nowrap">Units</th>
              <th className="py-2 px-2 text-[8.5px] text-right whitespace-nowrap">
                Lead Candidate
              </th>
            </tr>
          </thead>
          <tbody>
            {lgas.map((lga) => {
              const isAlert = lga.status === 'critical';
              const isWarning = lga.status === 'warning';
              const dotColor = isAlert ? '#FF4D6D' : isWarning ? '#F5B72B' : '#00E599';
              const textColor = isAlert ? '#FF4D6D' : isWarning ? '#FBB14B' : '#00E599';

              // Clean candidate name e.g. "Candidate A" -> "Cand. A"
              const match = lga.leadCandidate.match(/^(.*?)(?:\s*\((.*?)\))?$/);
              const rawName = match ? match[1] : lga.leadCandidate;
              const displayCand = rawName.replace('Candidate ', 'Cand. ');
              const partyCode = match && match[2] ? match[2] : null;

              return (
                <tr
                  key={lga.id}
                  onClick={() => onSelectLga?.(lga.id)}
                  className="cursor-pointer group hover:bg-[#121A2A] transition-colors"
                >
                  <td className="py-2 px-2 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ background: dotColor, boxShadow: `0 0 6px ${dotColor}` }}
                      />
                      <span className="font-bold text-xs text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors">
                        {lga.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-2 px-2 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-12 sm:w-14 h-1.5 rounded-full overflow-hidden bg-[#1E293B]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${lga.reportingPct}%`,
                            background: dotColor,
                            boxShadow: `0 0 6px ${dotColor}80`,
                          }}
                        />
                      </div>
                      <span
                        className="font-mono-num text-[11px] font-black"
                        style={{ color: textColor }}
                      >
                        {lga.reportingPct}%
                      </span>
                    </div>
                  </td>
                  <td className="py-2 px-2 font-mono-num text-xs text-[#8A9BB8] whitespace-nowrap">
                    {lga.totalPUs}
                  </td>
                  <td className="py-2 px-2 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1.5">
                      {lga.trendAlert ? (
                        <TrendingDown size={11} className="text-[#FF4D6D] shrink-0" />
                      ) : (
                        <TrendingUp size={11} className="text-[#00E599] shrink-0" />
                      )}
                      <span
                        className="text-xs font-bold text-[#EEF2FA] whitespace-nowrap"
                        title={lga.leadCandidate}
                      >
                        {displayCand}
                      </span>
                      {partyCode && (
                        <span className="text-[8px] font-black uppercase px-1 py-0.2 rounded bg-white/10 text-[#8A9BB8] shrink-0">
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
