'use client';

import React from 'react';
import { MapPin, Network, FileText, AlertTriangle, ChevronRight } from 'lucide-react';
import { CommandCentreState } from '@/lib/demo-simulator';

interface KpiStripProps {
  state: CommandCentreState;
  onKpiClick?: (type: string) => void;
}

export function KpiStrip({ state, onKpiClick }: KpiStripProps) {
  const { kpis } = state;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 select-none">
      {/* 1. LGAs */}
      <div
        onClick={() => onKpiClick?.('lgas')}
        className="command-card p-3.5 flex items-center justify-between hover:border-[#1D304A] hover:bg-[#111B2B]/60 transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] shrink-0">
            <MapPin size={18} />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-[#F3F6FC] font-mono-num leading-none">
                {kpis.lgas.count}
              </span>
              <span className="text-[11px] font-bold tracking-wider text-[#8B9AB5] uppercase">
                LGAs
              </span>
            </div>
            <div className="text-[11px] font-medium text-[#8B9AB5] mt-1 truncate">
              {kpis.lgas.subtitle}
            </div>
          </div>
        </div>
        <ChevronRight size={16} className="text-[#53627A] group-hover:text-[#F5B72B] group-hover:translate-x-0.5 transition-all shrink-0" />
      </div>

      {/* 2. Wards */}
      <div
        onClick={() => onKpiClick?.('wards')}
        className="command-card p-3.5 flex items-center justify-between hover:border-[#1D304A] hover:bg-[#111B2B]/60 transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#F5B72B]/15 border border-[#F5B72B]/30 flex items-center justify-center text-[#F5B72B] shrink-0">
            <Network size={18} />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-[#F3F6FC] font-mono-num leading-none">
                {kpis.wards.count}
              </span>
              <span className="text-[11px] font-bold tracking-wider text-[#8B9AB5] uppercase">
                Wards
              </span>
            </div>
            <div className="text-[11px] font-medium text-[#F5B72B] mt-1 truncate">
              {kpis.wards.issuesCount > 0 ? `${kpis.wards.issuesCount} with issues` : 'All verified'}
            </div>
          </div>
        </div>
        <ChevronRight size={16} className="text-[#53627A] group-hover:text-[#F5B72B] group-hover:translate-x-0.5 transition-all shrink-0" />
      </div>

      {/* 3. Polling Units */}
      <div
        onClick={() => onKpiClick?.('pollingUnits')}
        className="command-card p-3.5 flex items-center justify-between hover:border-[#1D304A] hover:bg-[#111B2B]/60 transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/30 flex items-center justify-center text-[#22C55E] shrink-0">
            <FileText size={18} />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-[#F3F6FC] font-mono-num leading-none">
                {kpis.pollingUnits.count}
              </span>
              <span className="text-[11px] font-bold tracking-wider text-[#8B9AB5] uppercase">
                Polling Units
              </span>
            </div>
            <div className="text-[11px] font-medium mt-1 truncate">
              <span className="text-[#22C55E] font-bold">{kpis.pollingUnits.reportingCount}</span>
              <span className="text-[#8B9AB5]"> reporting</span>
            </div>
          </div>
        </div>
        <ChevronRight size={16} className="text-[#53627A] group-hover:text-[#F5B72B] group-hover:translate-x-0.5 transition-all shrink-0" />
      </div>

      {/* 4. Reporting Completeness */}
      <div
        onClick={() => onKpiClick?.('completeness')}
        className="command-card p-3.5 flex items-center justify-between hover:border-[#1D304A] hover:bg-[#111B2B]/60 transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-3.5">
          {/* Circular donut SVG icon */}
          <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-[#1D304A]"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#10B981] transition-all duration-500"
                strokeDasharray={`${kpis.completeness.pct}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-[#F3F6FC] font-mono-num leading-none">
                {kpis.completeness.pct}%
              </span>
            </div>
            <div className="text-[10px] font-bold tracking-wider text-[#8B9AB5] uppercase mt-0.5">
              Reporting Completeness
            </div>
            <div className="text-[10.5px] font-semibold text-[#22C55E] mt-0.5 truncate">
              {kpis.completeness.subtitle}
            </div>
          </div>
        </div>
      </div>

      {/* 5. Active Incidents */}
      <div
        onClick={() => onKpiClick?.('incidents')}
        className="command-card p-3.5 flex items-center justify-between hover:border-[#EF4444]/60 hover:bg-[#111B2B]/60 transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/30 flex items-center justify-center text-[#EF4444] shrink-0">
            <AlertTriangle size={18} />
          </div>
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-[#F3F6FC] font-mono-num leading-none">
                {kpis.activeIncidents.count}
              </span>
              <span className="text-[11px] font-bold tracking-wider text-[#8B9AB5] uppercase">
                Active Incidents
              </span>
            </div>
            <div className="text-[11px] font-semibold mt-1 truncate">
              <span className="text-[#EF4444]">{kpis.activeIncidents.critical} critical</span>
              <span className="text-[#53627A]"> • </span>
              <span className="text-[#F59E0B]">{kpis.activeIncidents.warnings} warnings</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
