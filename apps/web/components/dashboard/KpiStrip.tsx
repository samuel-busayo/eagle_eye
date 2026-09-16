'use client';

import React from 'react';
import {
  MapPin,
  Network,
  FileText,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { CommandCentreState } from '@/lib/demo-simulator';
import { AnimatedNumber } from '@/components/shared/AnimatedNumber';

interface KpiStripProps {
  state: CommandCentreState;
  onKpiClick?: (type: string) => void;
}

interface TrendProps {
  value: string;
  direction: 'up' | 'down' | 'stable';
  color?: string;
}

function TrendBadge({ value, direction, color }: TrendProps) {
  const isUp = direction === 'up';
  const isStable = direction === 'stable';
  const Icon = isStable ? Minus : isUp ? TrendingUp : TrendingDown;
  const col = color ?? (isUp ? '#00E599' : isStable ? '#9CA3AF' : '#F87171');
  return (
    <div className="flex items-center gap-1 text-[11px] font-bold" style={{ color: col }}>
      <Icon size={11} />
      <span>{value}</span>
    </div>
  );
}

export function KpiStrip({ state, onKpiClick }: KpiStripProps) {
  const { kpis } = state;

  const cards = [
    {
      id: 'lgas',
      cardClass: 'kpi-card-teal',
      iconColor: '#00D4FF',
      iconBg: 'rgba(0,212,255,0.12)',
      Icon: MapPin,
      eyebrow: 'LGAs',
      stat: kpis.lgas.count,
      sub: kpis.lgas.subtitle,
      trend: { value: 'All active', direction: 'stable' as const },
    },
    {
      id: 'wards',
      cardClass: 'kpi-card-gold',
      iconColor: '#F5B72B',
      iconBg: 'rgba(245,183,43,0.12)',
      Icon: Network,
      eyebrow: 'Wards',
      stat: kpis.wards.count,
      sub: kpis.wards.issuesCount > 0 ? `${kpis.wards.issuesCount} with issues` : 'All verified',
      trend: {
        value: kpis.wards.issuesCount > 0 ? `+${kpis.wards.issuesCount}` : 'Clear',
        direction: kpis.wards.issuesCount > 0 ? ('up' as const) : ('stable' as const),
        color: kpis.wards.issuesCount > 0 ? '#F5B72B' : '#00E599',
      },
    },
    {
      id: 'pollingUnits',
      cardClass: 'kpi-card-green',
      iconColor: '#00E599',
      iconBg: 'rgba(0,229,153,0.12)',
      Icon: FileText,
      eyebrow: 'Polling Units',
      stat: kpis.pollingUnits.count,
      sub: `${kpis.pollingUnits.reportingCount} reporting`,
      trend: {
        value: `+${Math.max(0, kpis.pollingUnits.reportingCount - 10)}`,
        direction: 'up' as const,
        color: '#00E599',
      },
    },
    {
      id: 'completeness',
      cardClass: 'kpi-card-teal',
      iconColor: '#00D4FF',
      iconBg: 'rgba(0,212,255,0.12)',
      Icon: null,
      eyebrow: 'Reporting',
      stat: `${kpis.completeness.pct}%`,
      sub: kpis.completeness.subtitle,
      trend: { value: '+2.4%', direction: 'up' as const, color: '#00E599' },
      isCircular: true,
      pct: kpis.completeness.pct,
    },
    {
      id: 'incidents',
      cardClass: 'kpi-card-red',
      iconColor: '#F87171',
      iconBg: 'rgba(239,68,68,0.12)',
      Icon: AlertTriangle,
      eyebrow: 'Active Incidents',
      stat: kpis.activeIncidents.count > 0 ? kpis.activeIncidents.count : (kpis.activeIncidents.critical + kpis.activeIncidents.warnings),
      sub: `${kpis.activeIncidents.critical} critical · ${kpis.activeIncidents.warnings} warnings`,
      trend: {
        value: `+${kpis.activeIncidents.critical}`,
        direction: 'up' as const,
        color: '#F87171',
      },
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 select-none">
      {cards.map((card) => (
        <div
          key={card.id}
          onClick={() => onKpiClick?.(card.id)}
          className={`${card.cardClass} cursor-pointer transition-all hover:-translate-y-0.5`}
          style={{
            padding: '22px 22px 18px 22px',
            borderRadius: '16px',
          }}
        >
          {/* Eyebrow + trend row */}
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-[10px] font-bold tracking-[0.1em] uppercase"
              style={{ color: card.iconColor }}
            >
              {card.eyebrow}
            </span>
            <TrendBadge {...card.trend} />
          </div>

          {/* Icon + stat row */}
          <div className="flex items-center gap-3">
            {/* Icon or circular gauge */}
            {(card as any).isCircular ? (
              <div className="relative w-10 h-10 shrink-0">
                <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                  <path
                    strokeWidth="3"
                    stroke="rgba(255,255,255,0.08)"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    style={{ stroke: '#00D4FF', transition: 'stroke-dasharray 0.8s ease' }}
                    strokeDasharray={`${(card as any).pct}, 100`}
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
              </div>
            ) : (
              card.Icon && (
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: card.iconBg }}
                >
                  <card.Icon size={18} style={{ color: card.iconColor }} />
                </div>
              )
            )}

            {/* Number */}
            <div>
              <div
                className="font-mono-num leading-none"
                style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  color: '#F1F5FB',
                }}
              >
                <AnimatedNumber value={card.stat} />
              </div>
            </div>
          </div>

          {/* Sub-text */}
          <div className="mt-2 text-[11.5px] text-[#8A9BB8] font-normal leading-snug">
            {card.sub}
          </div>
        </div>
      ))}
    </div>
  );
}
