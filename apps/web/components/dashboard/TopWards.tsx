'use client';

import React from 'react';
import { WardReportingItem } from '@/lib/mock-data';
import { ChevronRight, Zap } from 'lucide-react';

interface TopWardsProps {
  wards: WardReportingItem[];
  onSelectWard?: (wardId: string) => void;
  onViewAll?: () => void;
  className?: string;
}

export function TopWards({
  wards,
  onSelectWard,
  onViewAll,
  className = '',
}: TopWardsProps) {
  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-2 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#F5B72B]/10 border border-[#F5B72B]/30 shadow-[0_0_12px_rgba(245,183,43,0.15)]">
            <Zap size={14} className="text-[#F5B72B]" />
          </div>
          <div>
            <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
              Submission Velocity
            </h3>
            <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
              Fastest reporting wards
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

      {/* Table */}
      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar my-1 min-w-0">
        <table className="tactical-table w-full min-w-[280px]">
          <thead>
            <tr>
              <th className="w-10 py-2 px-2 text-[8.5px] whitespace-nowrap">Rank</th>
              <th className="py-2 px-2 text-[8.5px] whitespace-nowrap">Ward</th>
              <th className="py-2 px-2 text-[8.5px] whitespace-nowrap">LGA</th>
              <th className="py-2 px-2 text-[8.5px] text-right whitespace-nowrap">Completion</th>
            </tr>
          </thead>
          <tbody>
            {wards.map((ward) => (
              <tr
                key={ward.wardId}
                onClick={() => onSelectWard?.(ward.wardId)}
                className="cursor-pointer group hover:bg-[#121A2A] transition-colors"
              >
                <td className="py-2 px-2 font-mono-num text-[10.5px] font-bold text-[#506080] group-hover:text-[#00F0FF] transition-colors whitespace-nowrap">
                  #{ward.rank}
                </td>
                <td className="py-2 px-2 font-bold text-xs text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors whitespace-nowrap">
                  {ward.wardName}
                </td>
                <td className="py-2 px-2 text-xs text-[#8A9BB8] whitespace-nowrap">
                  {ward.lgaName}
                </td>
                <td className="py-2 px-2 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-14 sm:w-20 h-1.5 rounded-full overflow-hidden bg-[#1E293B]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${ward.reportingPct}%`,
                          background: '#00F0FF',
                          boxShadow: '0 0 6px rgba(0,240,255,0.7)',
                        }}
                      />
                    </div>
                    <span className="font-mono-num text-[11px] font-black text-[#00F0FF] w-10 text-right">
                      {ward.reportingPct}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
