'use client';

import React from 'react';
import { CommandCentreState } from '@/lib/demo-simulator';
import {
  AlertOctagon,
  FileCheck,
  ShieldCheck,
  Layers,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
} from 'lucide-react';

interface OperationalStatusStripProps {
  state: CommandCentreState;
  onKpiClick?: (type: string) => void;
}

export function OperationalStatusStrip({ state, onKpiClick }: OperationalStatusStripProps) {
  const { kpis, candidates } = state;
  const leader = [...candidates].sort((a, b) => b.votes - a.votes)[0];
  const totalVotes = candidates.reduce((acc, c) => acc + c.votes, 0);

  const metrics = [
    {
      id: 'incidents',
      label: 'Active Exceptions',
      value: `${kpis.activeIncidents.count}`,
      sub: `${kpis.activeIncidents.critical} critical · ${kpis.activeIncidents.warnings} warnings`,
      icon: AlertOctagon,
      accent: '#FF4D6D',
      bgGlow: 'rgba(255, 77, 109, 0.12)',
      trend: '+3',
      trendType: 'danger' as const,
    },
    {
      id: 'pollingUnits',
      label: 'Reporting Units',
      value: `${kpis.pollingUnits.reportingCount}`,
      sub: `of ${kpis.pollingUnits.count} units (86.9%)`,
      icon: FileCheck,
      accent: '#00E599',
      bgGlow: 'rgba(0, 229, 153, 0.12)',
      trend: '+12%',
      trendType: 'success' as const,
    },
    {
      id: 'completeness',
      label: 'Collation Coverage',
      value: `${kpis.completeness.pct}%`,
      sub: 'All 5 LGAs transmitting',
      icon: ShieldCheck,
      accent: '#00F0FF',
      bgGlow: 'rgba(0, 240, 255, 0.12)',
      trend: 'stable',
      trendType: 'info' as const,
    },
    {
      id: 'votes',
      label: 'Ballots Tallied',
      value: `${totalVotes.toLocaleString()}`,
      sub: `Lead: ${leader?.name || 'Candidate A'} (${leader?.percentage || 32}%)`,
      icon: Layers,
      accent: '#A855F7',
      bgGlow: 'rgba(168, 85, 247, 0.12)',
      trend: '+2.4%',
      trendType: 'info' as const,
    },
    {
      id: 'risk',
      label: 'Reconciliation Risk',
      value: 'Low',
      sub: 'Margin variance < 1.2%',
      icon: Target,
      accent: '#F5B72B',
      bgGlow: 'rgba(245, 183, 43, 0.12)',
      trend: '-8pts',
      trendType: 'success' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5 select-none">
      {metrics.map((m) => {
        const Icon = m.icon;

        let trendBadgeBg = 'rgba(0, 229, 153, 0.12)';
        let trendBadgeColor = '#00E599';
        let trendBorder = 'rgba(0, 229, 153, 0.25)';

        if (m.trendType === 'danger') {
          trendBadgeBg = 'rgba(255, 77, 109, 0.12)';
          trendBadgeColor = '#FF4D6D';
          trendBorder = 'rgba(255, 77, 109, 0.25)';
        } else if (m.trendType === 'info') {
          trendBadgeBg = `${m.accent}18`;
          trendBadgeColor = m.accent;
          trendBorder = `${m.accent}35`;
        }

        return (
          <div
            key={m.id}
            onClick={() => onKpiClick?.(m.id)}
            className="command-card p-5 sm:p-5.5 relative flex flex-col justify-between cursor-pointer transition-all duration-200 group hover:-translate-y-0.5 min-h-[195px]"
          >
            {/* Top Row: Icon + Trend Badge with generous margin */}
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105"
                style={{
                  background: m.bgGlow,
                  border: `1px solid ${m.accent}35`,
                  color: m.accent,
                  boxShadow: `0 0 16px ${m.bgGlow}`,
                }}
              >
                <Icon size={18} />
              </div>

              <div
                className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono-num font-bold tracking-wider"
                style={{
                  background: trendBadgeBg,
                  color: trendBadgeColor,
                  border: `1px solid ${trendBorder}`,
                }}
              >
                {m.trend.startsWith('+') ? (
                  <ArrowUpRight size={10} />
                ) : m.trend.startsWith('-') ? (
                  <ArrowDownRight size={10} />
                ) : null}
                <span>{m.trend}</span>
              </div>
            </div>

            {/* Middle: Micro-Label & Large Monospace Numeral */}
            <div className="my-auto py-1">
              <div className="text-[9px] font-bold tracking-[0.14em] uppercase text-[#8A9BB8] mb-1.5">
                {m.label}
              </div>
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-2xl sm:text-[1.75rem] font-black text-[#EEF2FA] font-mono-num leading-none tracking-tight group-hover:text-[#00F0FF] transition-colors">
                  {m.value}
                </span>
                <ChevronRight
                  size={14}
                  className="text-[#364E6E] group-hover:text-[#00F0FF] group-hover:translate-x-0.5 transition-all shrink-0"
                />
              </div>
            </div>

            {/* Bottom: Subtitle with clean padding and no overflow */}
            <div className="text-[10px] text-[#8A9BB8] font-medium pt-2.5 mt-2 border-t border-white/5 truncate">
              {m.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
}
