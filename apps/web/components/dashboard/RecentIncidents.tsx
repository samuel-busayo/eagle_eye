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
    <div className={`flex flex-col flex-1 min-h-0 w-full select-none ${className}`}>
      {/* Sentinel-matched Card Header */}
      <div className="flex items-center justify-between pb-4 mb-3 shrink-0 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Flame size={14} className="text-[#FF4D6D]" />
            <span className="text-[10.5px] font-black tracking-[0.16em] uppercase text-[#FF4D6D]">
              RESPONSE
            </span>
          </div>
          <h3 className="text-base font-bold text-[#F1F5FB] tracking-tight font-display">
            Incident Management
          </h3>
          <p className="text-[12px] text-[#8A9BB8] mt-0.5 font-medium">5 open · 2 critical · MTTR 38m</p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-white/[0.06] text-[#00F0FF] text-[12px] font-bold tracking-wide uppercase select-none shrink-0"
          style={{ height: '34px', padding: '6px 14px', borderRadius: '8px' }}
        >
          <span>View all</span>
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Incident Table with generous breathing room and decoupled columns */}
      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar min-w-0">
        <table className="w-full text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="border-b border-white/[0.08] text-[#6B7A90] text-[10px] font-bold tracking-[0.14em] uppercase">
              <th style={{ padding: '14px 20px', minWidth: '220px' }}>INCIDENT</th>
              <th style={{ padding: '14px 20px', minWidth: '140px' }}>SEVERITY</th>
              <th style={{ padding: '14px 20px', minWidth: '150px' }}>OWNER</th>
              <th style={{ padding: '14px 20px', minWidth: '150px' }}>STATUS</th>
              <th style={{ padding: '14px 20px', minWidth: '180px' }}>PROGRESS</th>
              <th style={{ padding: '14px 20px', minWidth: '120px' }}>SLA</th>
              <th style={{ padding: '14px 16px', width: '50px' }} className="text-right"></th>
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
                  border: 'rgba(245, 183, 43, 0.35)',
                },
                contained: {
                  bg: 'rgba(59, 130, 246, 0.14)',
                  text: '#60A5FA',
                  dot: '#60A5FA',
                  border: 'rgba(59, 130, 246, 0.35)',
                },
                resolved: {
                  bg: 'rgba(16, 185, 129, 0.14)',
                  text: '#10B981',
                  dot: '#10B981',
                  border: 'rgba(16, 185, 129, 0.35)',
                },
                queued: {
                  bg: 'rgba(168, 85, 247, 0.14)',
                  text: '#C084FC',
                  dot: '#C084FC',
                  border: 'rgba(168, 85, 247, 0.35)',
                },
              };

              const st = statusColors[statusText] || statusColors.investigating;

              return (
                <tr
                  key={inc.id || i}
                  onClick={() => onIncidentClick?.(inc)}
                  className="group hover:bg-white/[0.04] transition-colors cursor-pointer border-b border-white/[0.04]"
                >
                  {/* Incident code + title */}
                  <td style={{ padding: '16px 20px' }}>
                    <div className="font-mono text-[10.5px] font-bold text-[#64748B] group-hover:text-[#00F0FF] transition-colors mb-1">
                      {key}
                    </div>
                    <div className="text-[13.5px] font-bold text-[#EEF2FA] truncate max-w-[220px]">
                      {inc.type}
                    </div>
                  </td>

                  {/* Severity badge */}
                  <td style={{ padding: '16px 20px' }}>
                    {isCritical ? (
                      <span
                        className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-wider uppercase border border-[#FF4D6D]/40 select-none shrink-0"
                        style={{
                          background: 'rgba(255, 77, 109, 0.14)',
                          color: '#FF4D6D',
                          padding: '4px 12px',
                          borderRadius: '6px',
                          height: '26px',
                          lineHeight: 1,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D6D]" />
                        CRITICAL
                      </span>
                    ) : isHigh ? (
                      <span
                        className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-wider uppercase border border-[#F5B72B]/40 select-none shrink-0"
                        style={{
                          background: 'rgba(245, 183, 43, 0.14)',
                          color: '#F5B72B',
                          padding: '4px 12px',
                          borderRadius: '6px',
                          height: '26px',
                          lineHeight: 1,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F5B72B]" />
                        HIGH
                      </span>
                    ) : (
                      <span
                        className="inline-flex items-center gap-1.5 text-[10px] font-black tracking-wider uppercase border border-[#00D4FF]/40 select-none shrink-0"
                        style={{
                          background: 'rgba(0, 212, 255, 0.14)',
                          color: '#00D4FF',
                          padding: '4px 12px',
                          borderRadius: '6px',
                          height: '26px',
                          lineHeight: 1,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                        MEDIUM
                      </span>
                    )}
                  </td>

                  {/* Owner */}
                  <td style={{ padding: '16px 20px' }}>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 shadow-sm"
                        style={{ background: owner.bg }}
                      >
                        {owner.initials}
                      </div>
                      <span className="text-[13px] font-semibold text-[#C5D0E0] truncate">{owner.name}</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td style={{ padding: '16px 20px' }}>
                    <span
                      className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-wide border capitalize select-none shrink-0"
                      style={{
                        background: st.bg,
                        color: st.text,
                        borderColor: st.border,
                        padding: '4px 12px',
                        borderRadius: '6px',
                        height: '26px',
                        lineHeight: 1,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.dot }} />
                      {statusText}
                    </span>
                  </td>

                  {/* Progress bar */}
                  <td style={{ padding: '16px 20px' }}>
                    <div className="flex items-center gap-3 w-full max-w-[150px]">
                      <div className="flex-1 h-2 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${progress.pct}%`,
                            background:
                              progress.pct === 100
                                ? '#10B981'
                                : 'linear-gradient(90deg, #00D4FF 0%, #3B82F6 100%)',
                            boxShadow:
                              progress.pct === 100
                                ? '0 0 8px rgba(16, 185, 129, 0.4)'
                                : '0 0 8px rgba(0, 212, 255, 0.4)',
                          }}
                        />
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#8FA8C8] shrink-0 min-w-[36px] text-right">
                        {progress.pct}%
                      </span>
                    </div>
                  </td>

                  {/* SLA */}
                  <td style={{ padding: '16px 20px' }}>
                    <div className="flex items-center gap-1.5 font-mono text-[12px] font-semibold text-[#8FA8C8] whitespace-nowrap">
                      <Clock size={12} className="text-[#64748B] shrink-0" />
                      <span>{progress.sla}</span>
                    </div>
                  </td>

                  {/* Action Menu */}
                  <td style={{ padding: '16px 16px' }} className="text-right">
                    <button
                      type="button"
                      aria-label="Incident options"
                      className="p-1.5 rounded-lg text-[#55677D] hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                    >
                      <MoreHorizontal size={15} />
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
