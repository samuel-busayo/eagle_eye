'use client';

import React from 'react';
import { Flame, ChevronRight, MoreHorizontal, Clock } from 'lucide-react';
import { IncidentItem } from '@/lib/mock-data';

interface RecentIncidentsProps {
  incidents: IncidentItem[];
  onIncidentClick?: (incident: IncidentItem) => void;
  onViewAll?: () => void;
  className?: string;
}

const OWNER_MAP: Record<string, { name: string; initials: string; bg: string }> = {
  'INC-4421': { name: 'M. Okafor', initials: 'MO', bg: '#8B5CF6' },
  'INC-4420': { name: 'L. Chen', initials: 'LC', bg: '#3B82F6' },
  'INC-4419': { name: 'P. Aaltonen', initials: 'PA', bg: '#10B981' },
  'INC-4418': { name: 'S. Reyes', initials: 'SR', bg: '#F59E0B' },
  'INC-4417': { name: 'Auto-triage', initials: 'AT', bg: '#6366F1' },
};

const PROGRESS_MAP: Record<string, { pct: number; sla: string }> = {
  'INC-4421': { pct: 62, sla: '1h 12m' },
  'INC-4420': { pct: 88, sla: '3h 04m' },
  'INC-4419': { pct: 100, sla: '-' },
  'INC-4418': { pct: 41, sla: '8h 48m' },
  'INC-4417': { pct: 12, sla: '5h 22m' },
};

export function RecentIncidents({
  incidents,
  onIncidentClick,
  onViewAll,
  className = '',
}: RecentIncidentsProps) {
  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Sentinel-matched Card Header */}
      <div className="flex items-center justify-between pb-3.5 mb-2 shrink-0 border-b border-white/[0.07]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Flame size={13} className="text-[#FF4D6D]" />
            <span className="text-[10px] font-black tracking-[0.16em] uppercase text-[#FF4D6D]">
              RESPONSE
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-[#F1F5FB] tracking-tight font-display">
            Incident management
          </h3>
          <p className="text-[11.5px] text-[#6E8098] mt-0.5">5 open · 2 critical · MTTR 38m</p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="flex items-center gap-1 cursor-pointer transition-colors hover:text-white text-[#00F0FF] text-[11px] font-bold tracking-wider"
        >
          <span>View all</span>
          <ChevronRight size={13} />
        </button>
      </div>

      {/* Incident Table matching Screenshot 1 */}
      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar min-w-0">
        <table className="w-full text-left border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-white/[0.05] text-[#55677D] text-[9.5px] font-bold tracking-[0.14em] uppercase">
              <th className="py-3 px-4">INCIDENT</th>
              <th className="py-3 px-4">SEVERITY</th>
              <th className="py-3 px-4">OWNER</th>
              <th className="py-3 px-4">STATUS</th>
              <th className="py-3 px-4">PROGRESS</th>
              <th className="py-3 px-4">SLA</th>
              <th className="py-3 px-3 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {incidents.slice(0, 5).map((inc, i) => {
              const fallbackKeys = ['INC-4421', 'INC-4420', 'INC-4419', 'INC-4418', 'INC-4417'];
              const key = fallbackKeys[i] || inc.id;
              const owner = OWNER_MAP[key] || { name: 'M. Okafor', initials: 'MO', bg: '#8B5CF6' };
              const progress = PROGRESS_MAP[key] || { pct: 60, sla: '2h 15m' };

              const isCritical = inc.severity === 'Critical' || i === 0;
              const isHigh = inc.severity === 'Major' || i === 1 || i === 3;
              const isMedium = !isCritical && !isHigh;

              const statusText =
                i === 0 || i === 3
                  ? 'investigating'
                  : i === 1
                    ? 'contained'
                    : i === 2
                      ? 'resolved'
                      : 'queued';

              const statusColors: Record<
                string,
                { bg: string; text: string; dot: string; border: string }
              > = {
                investigating: {
                  bg: 'rgba(245, 183, 43, 0.12)',
                  text: '#F5B72B',
                  dot: '#F5B72B',
                  border: 'rgba(245, 183, 43, 0.3)',
                },
                contained: {
                  bg: 'rgba(59, 130, 246, 0.14)',
                  text: '#60A5FA',
                  dot: '#60A5FA',
                  border: 'rgba(59, 130, 246, 0.3)',
                },
                resolved: {
                  bg: 'rgba(16, 185, 129, 0.14)',
                  text: '#10B981',
                  dot: '#10B981',
                  border: 'rgba(16, 185, 129, 0.3)',
                },
                queued: {
                  bg: 'rgba(168, 85, 247, 0.14)',
                  text: '#C084FC',
                  dot: '#C084FC',
                  border: 'rgba(168, 85, 247, 0.3)',
                },
              };

              const st = statusColors[statusText] || statusColors.investigating;

              return (
                <tr
                  key={inc.id || i}
                  onClick={() => onIncidentClick?.(inc)}
                  className="group hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  {/* Incident code + title */}
                  <td className="py-3.5 px-4">
                    <div className="font-mono text-[10px] font-bold text-[#64748B] group-hover:text-[#00F0FF] transition-colors">
                      {key}
                    </div>
                    <div className="text-[12.5px] font-semibold text-[#EEF2FA] truncate max-w-[200px]">
                      {inc.type}
                    </div>
                  </td>

                  {/* Severity badge */}
                  <td className="py-3.5 px-4">
                    {isCritical ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase border border-[#FF4D6D]/40 bg-[#FF4D6D]/10 text-[#FF4D6D] leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D6D]" />
                        CRITICAL
                      </span>
                    ) : isHigh ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase border border-[#F5B72B]/40 bg-[#F5B72B]/10 text-[#F5B72B] leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F5B72B]" />
                        HIGH
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase border border-[#00D4FF]/40 bg-[#00D4FF]/10 text-[#00D4FF] leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                        MEDIUM
                      </span>
                    )}
                  </td>

                  {/* Owner */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                        style={{ background: owner.bg }}
                      >
                        {owner.initials}
                      </div>
                      <span className="text-[12px] text-[#C5D0E0] truncate">{owner.name}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide border capitalize leading-none"
                      style={{
                        background: st.bg,
                        color: st.text,
                        borderColor: st.border,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.dot }} />
                      {statusText}
                    </span>
                  </td>

                  {/* Progress bar */}
                  <td className="py-3.5 px-4 w-32">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${progress.pct}%`,
                            background:
                              progress.pct === 100
                                ? '#10B981'
                                : 'linear-gradient(90deg, #00D4FF 0%, #3B82F6 100%)',
                          }}
                        />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-[#8FA8C8] w-7 text-right">
                        {progress.pct}%
                      </span>
                    </div>
                  </td>

                  {/* SLA */}
                  <td className="py-3 px-3 font-mono text-[11px] text-[#8FA8C8] whitespace-nowrap">
                    {progress.sla}
                  </td>

                  {/* Action Menu */}
                  <td className="py-3 px-2 text-right">
                    <button
                      type="button"
                      aria-label="Incident options"
                      className="p-1 rounded text-[#55677D] hover:text-white transition-colors"
                    >
                      <MoreHorizontal size={14} />
                    </button>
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
