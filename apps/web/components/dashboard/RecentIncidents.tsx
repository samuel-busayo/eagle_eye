'use client';

import React from 'react';
import { ShieldAlert, ChevronRight, Clock, MapPin, AlertTriangle } from 'lucide-react';
import { IncidentItem } from '@/lib/mock-data';

interface RecentIncidentsProps {
  incidents: IncidentItem[];
  onIncidentClick?: (incident: IncidentItem) => void;
  onViewAll?: () => void;
  className?: string;
}

export function RecentIncidents({
  incidents,
  onIncidentClick,
  onViewAll,
  className = '',
}: RecentIncidentsProps) {
  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-3 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#FF4D6D]/10 border border-[#FF4D6D]/30 shadow-[0_0_12px_rgba(255,77,109,0.15)]">
            <ShieldAlert size={14} className="text-[#FF4D6D]" />
          </div>
          <div>
            <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
              Incident Management
            </h3>
            <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
              Active triage & exception logs
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-80 text-[#00F0FF] text-[10px] font-bold tracking-wider uppercase"
        >
          <span>View All ({incidents.length})</span>
          <ChevronRight size={11} />
        </button>
      </div>

      {/* Table with proper box-model spacing */}
      <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar my-1 min-w-0">
        <table className="tactical-table w-full min-w-[500px]">
          <thead>
            <tr className="border-b border-white/5 text-[#8A9BB8]">
              <th className="py-2.5 px-2.5 sm:px-3 text-[8.5px] tracking-wider uppercase text-left w-20 whitespace-nowrap">Event ID</th>
              <th className="py-2.5 px-2.5 sm:px-3 text-[8.5px] tracking-wider uppercase text-left whitespace-nowrap">Classification</th>
              <th className="py-2.5 px-2.5 sm:px-3 text-[8.5px] tracking-wider uppercase text-left whitespace-nowrap">Location</th>
              <th className="py-2.5 px-2.5 sm:px-3 text-[8.5px] tracking-wider uppercase text-left whitespace-nowrap">Severity</th>
              <th className="py-2.5 px-2.5 sm:px-3 text-[8.5px] tracking-wider uppercase text-left whitespace-nowrap">Status</th>
              <th className="py-2.5 px-2.5 sm:px-3 text-[8.5px] tracking-wider uppercase text-right whitespace-nowrap">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {incidents.slice(0, 4).map((inc) => {
              const isCrit = inc.severity === 'Critical';
              const isMajor = inc.severity === 'Major';

              let sevBg = 'rgba(59, 130, 246, 0.12)';
              let sevColor = '#60A5FA';
              let sevBorder = 'rgba(59, 130, 246, 0.25)';

              if (isCrit) {
                sevBg = 'rgba(255, 77, 109, 0.15)';
                sevColor = '#FF4D6D';
                sevBorder = 'rgba(255, 77, 109, 0.35)';
              } else if (isMajor) {
                sevBg = 'rgba(245, 183, 43, 0.15)';
                sevColor = '#F5B72B';
                sevBorder = 'rgba(245, 183, 43, 0.35)';
              }

              const isOpen = inc.status === 'Open';
              const isInvestigating = inc.status === 'Investigating';

              return (
                <tr
                  key={inc.id}
                  onClick={() => onIncidentClick?.(inc)}
                  className="cursor-pointer group hover:bg-[#121A2A] transition-colors"
                >
                  <td className="py-2.5 px-2.5 sm:px-3 font-mono-num text-[10.5px] font-bold text-[#8A9BB8] group-hover:text-[#00F0FF] transition-colors whitespace-nowrap">
                    {inc.id}
                  </td>
                  <td className="py-2.5 px-2.5 sm:px-3 whitespace-nowrap">
                    <div className="font-bold text-xs text-[#EEF2FA] leading-tight">
                      {inc.type}
                    </div>
                  </td>
                  <td className="py-2.5 px-2.5 sm:px-3 whitespace-nowrap">
                    <div className="text-[11px] text-[#8A9BB8] flex items-center gap-1">
                      <MapPin size={10} className="text-[#506080] shrink-0" />
                      <span>{inc.location}, {inc.lga}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-2.5 sm:px-3 whitespace-nowrap">
                    <span
                      className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full inline-flex items-center gap-1 whitespace-nowrap"
                      style={{
                        background: sevBg,
                        color: sevColor,
                        border: `1px solid ${sevBorder}`,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sevColor }} />
                      {inc.severity}
                    </span>
                  </td>
                  <td className="py-2.5 px-2.5 sm:px-3 whitespace-nowrap">
                    <span
                      className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full whitespace-nowrap inline-flex items-center ${
                        isOpen
                          ? 'bg-[#FF4D6D]/15 text-[#FF4D6D] border border-[#FF4D6D]/30'
                          : isInvestigating
                          ? 'bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/30'
                          : 'bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/30'
                      }`}
                    >
                      {inc.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-2.5 sm:px-3 font-mono-num text-[10px] text-[#506080] text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-1">
                      <Clock size={10} />
                      <span>{inc.time}</span>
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
