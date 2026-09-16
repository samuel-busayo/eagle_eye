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
      className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full"
      style={{ color: c.color, background: c.bg }}
    >
      <Icon size={11} />
      <span>{value}</span>
    </div>
  );
}

export function OperationalStatusStrip({ state, onKpiClick }: OperationalStatusStripProps) {
  const { kpis, candidates } = state;
  const leader = [...candidates].sort((a, b) => b.votes - a.votes)[0];
  const totalVotes = candidates.reduce((acc, c) => acc + c.votes, 0);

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
      value: `${kpis.pollingUnits.reportingCount}`,
      sub: `of ${kpis.pollingUnits.count} total (86.9%)`,
      trend: { value: '+12%', type: 'success' as const },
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
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 select-none">
      {metrics.map((m) => {
        const Icon = m.Icon;
        return (
          <div
            key={m.id}
            onClick={() => onKpiClick?.(m.id)}
            className={`${m.cardClass} p-5 flex flex-col justify-between cursor-pointer min-h-[185px] hover:-translate-y-0.5 transition-transform duration-200`}
          >
            {/* Top row: icon + trend */}
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: m.iconBg }}
              >
                <Icon size={18} style={{ color: m.iconColor }} />
              </div>
              <TrendBadge {...m.trend} />
            </div>

            {/* Eyebrow label */}
            <div
              className="text-[10px] font-bold tracking-[0.1em] uppercase mb-1.5"
              style={{ color: m.iconColor }}
            >
              {m.eyebrow}
            </div>

            {/* Giant stat */}
            <div
              className="font-mono-num leading-none"
              style={{
                fontSize: '2rem',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                color: '#F1F5FB',
              }}
            >
              <AnimatedNumber value={m.value} />
            </div>

            {/* Subtext */}
            <div
              className="mt-auto pt-3 text-[11px]"
              style={{ color: '#4B5C72', borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              {m.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
}
