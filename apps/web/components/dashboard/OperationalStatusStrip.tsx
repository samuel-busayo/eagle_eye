'use client';

import React from 'react';
import { CommandCentreState } from '@/lib/demo-simulator';
import { AnimatedNumber } from '@/components/shared/AnimatedNumber';
import {
  AlertOctagon,
  FileCheck,
  ShieldCheck,
  Layers,
  Target,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';

interface OperationalStatusStripProps {
  state: CommandCentreState;
  onKpiClick?: (type: string) => void;
}

function TrendBadge({
  value,
  type,
}: {
  value: string;
  type: 'danger' | 'success' | 'info' | 'stable';
}) {
  const isUp = value.startsWith('+');
  const isDown = value.startsWith('-');
  const Icon = isUp ? TrendingUp : isDown ? TrendingDown : Minus;

  const colors = {
    danger: { color: '#F87171', bg: 'rgba(239,68,68,0.1)' },
    success: { color: '#4ADE80', bg: 'rgba(34,197,94,0.1)' },
    info: { color: '#60A5FA', bg: 'rgba(59,130,246,0.1)' },
    stable: { color: '#9CA3AF', bg: 'rgba(255,255,255,0.06)' },
  };
  const c = colors[type];

  return (
    <div
      className="inline-flex items-center gap-1.5 text-[11px] font-bold shrink-0"
      style={{
        color: c.color,
        background: c.bg,
        border: `1px solid ${c.color}25`,
        borderRadius: '8px',
        padding: '5px 12px',
        lineHeight: 1.3,
      }}
    >
      <Icon size={13} />
      <span>{value}</span>
    </div>
  );
}

export function OperationalStatusStrip({ state, onKpiClick }: OperationalStatusStripProps) {
  const { kpis, candidates } = state;
  const leader = [...candidates].sort((a, b) => b.votes - a.votes)[0];
  const totalVotes = candidates.reduce((acc, c) => acc + c.votes, 0);

  const totalUnits = kpis.pollingUnits.count || 546;
  const reportingUnits = kpis.pollingUnits.reportingCount ?? totalUnits;
  const unitPct = totalUnits > 0 ? ((reportingUnits / totalUnits) * 100).toFixed(1) : '100.0';
  const unitPctFormatted = unitPct.endsWith('.0') ? unitPct.slice(0, -2) : unitPct;

  const metrics = [
    {
      id: 'incidents',
      cardClass: 'kpi-card-red',
      iconColor: '#F87171',
      iconBg: 'rgba(239,68,68,0.12)',
      Icon: AlertOctagon,
      eyebrow: 'Active Exceptions',
      value: `${kpis.activeIncidents.count > 0 ? kpis.activeIncidents.count : (kpis.activeIncidents.critical + kpis.activeIncidents.warnings)}`,
      sub: `${kpis.activeIncidents.critical} critical · ${kpis.activeIncidents.warnings} warnings`,
      trend: { value: `+${kpis.activeIncidents.critical}`, type: 'danger' as const },
    },
    {
      id: 'pollingUnits',
      cardClass: 'kpi-card-green',
      iconColor: '#4ADE80',
      iconBg: 'rgba(34,197,94,0.12)',
      Icon: FileCheck,
      eyebrow: 'Reporting Units',
      value: `${reportingUnits}`,
      sub: `of ${totalUnits} total (${unitPctFormatted}%)`,
      trend: { value: unitPctFormatted === '100' ? '100%' : `+${unitPctFormatted}%`, type: 'success' as const },
    },
    {
      id: 'completeness',
      cardClass: 'kpi-card-teal',
      iconColor: '#00D4FF',
      iconBg: 'rgba(0,212,255,0.12)',
      Icon: ShieldCheck,
      eyebrow: 'Collation Coverage',
      value: `${kpis.completeness.pct}%`,
      sub: 'All LGAs transmitting',
      trend: { value: 'stable', type: 'stable' as const },
    },
    {
      id: 'votes',
      cardClass: 'kpi-card-purple',
      iconColor: '#C084FC',
      iconBg: 'rgba(168,85,247,0.12)',
      Icon: Layers,
      eyebrow: 'Ballots Tallied',
      value: `${totalVotes.toLocaleString()}`,
      sub: `Lead: ${leader?.name || 'Candidate A'} (${leader?.percentage || 32}%)`,
      trend: { value: '+2.4%', type: 'info' as const },
    },
    {
      id: 'risk',
      cardClass: 'kpi-card-gold',
      iconColor: '#F5B72B',
      iconBg: 'rgba(245,183,43,0.12)',
      Icon: Target,
      eyebrow: 'Reconciliation Risk',
      value: 'Low',
      sub: 'Margin variance < 1.2%',
      trend: { value: '-8pts', type: 'success' as const },
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 select-none">
      {metrics.map((m) => {
        const Icon = m.Icon;
        return (
          <div
            key={m.id}
            onClick={() => onKpiClick?.(m.id)}
            className={`${m.cardClass} flex flex-col cursor-pointer hover:-translate-y-0.5 transition-all duration-200 border shadow-lg`}
            style={{
              padding: '24px 24px 20px 24px',
              borderRadius: '16px',
            }}
          >
            {/* Top row: icon + trend badge */}
            <div className="flex items-center justify-between mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                style={{
                  background: m.iconBg,
                  border: `1px solid ${m.iconColor}25`,
                }}
              >
                <Icon size={19} style={{ color: m.iconColor }} />
              </div>
              <TrendBadge {...m.trend} />
            </div>

            {/* Eyebrow label */}
            <div
              className="text-[11.5px] font-bold tracking-[0.13em] uppercase mb-2.5"
              style={{ color: m.iconColor }}
            >
              {m.eyebrow}
            </div>

            {/* Big number — dominates the card like the reference */}
            <div className="font-mono-num leading-none text-[44px] sm:text-[50px] font-black tracking-tight text-[#F1F5FB] mb-5">
              <AnimatedNumber value={m.value} />
            </div>

            {/* Subtext footer */}
            <div className="mt-auto pt-3.5 pb-0.5 text-[12px] font-medium leading-normal border-t border-white/[0.1] text-[#8A9BB8] truncate">
              <span className="truncate block">{m.sub}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
