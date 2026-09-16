'use client';

import React from 'react';
import { CommandCentreState } from '@/lib/demo-simulator';
import { Info, AlertTriangle, CheckCircle, Lock, ExternalLink } from 'lucide-react';

interface SituationSummaryProps {
  state: CommandCentreState;
}

export function SituationSummary({ state }: SituationSummaryProps) {
  const { kpis, candidates } = state;
  const isEarly = kpis.completeness.pct < 25;
  const hasCritical = kpis.activeIncidents.critical > 0;

  const leader = [...candidates].sort((a, b) => b.votes - a.votes)[0];
  const secondPlace = [...candidates].sort((a, b) => b.votes - a.votes)[1];

  let statusColor = '#22C55E';
  let statusBg = 'rgba(34,197,94,0.08)';
  let statusBorder = 'rgba(34,197,94,0.2)';
  let StatusIcon = CheckCircle;
  let headline = 'Operations Normal';
  let description = leader
    ? `${leader.name} maintains a consistent lead. Reporting velocity matches expected models.`
    : 'All systems operating normally. No major anomalies detected.';

  if (hasCritical) {
    statusColor = '#EF4444';
    statusBg = 'rgba(239,68,68,0.1)';
    statusBorder = 'rgba(239,68,68,0.25)';
    StatusIcon = AlertTriangle;
    headline = 'Critical Action Required';
    description = `${kpis.activeIncidents.critical} critical incidents need immediate field intervention — primarily in Ohafia LGA.`;
  } else if (isEarly) {
    statusColor = '#F59E0B';
    statusBg = 'rgba(245,158,11,0.08)';
    statusBorder = 'rgba(245,158,11,0.2)';
    StatusIcon = Info;
    headline = 'Early Collation Phase';
    description = 'Less than 25% of polling units have reported. Full statistical projection requires at least 40% coverage.';
  }

  const bullets = [
    {
      color: '#3B82F6',
      title: 'Reporting Velocity',
      text: 'Incoming results matching expected cadence for this election hour.',
    },
    {
      color: '#F5B72B',
      title: 'Arochukwu — Watch',
      text: 'Slight transmission delay in Ward 12. Network constraints suspected.',
    },
    {
      color: '#22C55E',
      title: 'Reconciliation',
      text: `${kpis.completeness.pct}% of ballots reconciled against physical Form EC8A.`,
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="flex items-center justify-between pb-3 mb-4 shrink-0"
        style={{ borderBottom: '1px solid rgba(30,51,82,0.5)' }}
      >
        <div>
          <div className="text-[10px] font-black tracking-[0.14em] uppercase mb-0.5" style={{ color: '#EEF2FA' }}>
            Situation Summary
          </div>
          <div className="text-[8.5px] font-semibold tracking-widest uppercase" style={{ color: '#364E6E' }}>
            Automated Intelligence Brief
          </div>
        </div>
        <div className="flex items-center gap-1" style={{ color: '#364E6E' }}>
          <Lock size={9} />
          <span className="text-[8px] font-bold uppercase tracking-widest">Encrypted</span>
        </div>
      </div>

      {/* Status banner */}
      <div
        className="rounded-lg p-3 mb-4 shrink-0"
        style={{ background: statusBg, border: `1px solid ${statusBorder}` }}
      >
        <div className="flex items-center gap-2 mb-1.5">
          <StatusIcon size={13} style={{ color: statusColor }} />
          <span className="text-[11px] font-black uppercase tracking-wider" style={{ color: statusColor }}>
            {headline}
          </span>
        </div>
        <p className="text-[10.5px] leading-relaxed" style={{ color: '#8A9BB8' }}>
          {description}
        </p>
      </div>

      {/* Intelligence bullets */}
      <div className="space-y-2 flex-1">
        {bullets.map((b, i) => (
          <div
            key={i}
            className="flex items-start gap-2.5 p-2.5 rounded-md transition-colors"
            style={{ background: 'rgba(10,18,32,0.6)', border: '1px solid rgba(30,51,82,0.3)' }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full mt-1 shrink-0"
              style={{ background: b.color, boxShadow: `0 0 6px ${b.color}60` }}
            />
            <div className="min-w-0">
              <div className="text-[10px] font-bold mb-0.5 uppercase tracking-wider" style={{ color: '#D4DCEA' }}>
                {b.title}
              </div>
              <div className="text-[9.5px] leading-snug" style={{ color: '#506080' }}>
                {b.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <button
        className="mt-3 w-full py-2 rounded-md flex items-center justify-center gap-1.5 transition-all shrink-0"
        style={{
          background: 'rgba(7,12,22,0.7)',
          border: '1px solid rgba(40,65,100,0.5)',
          color: '#8A9BB8',
          fontSize: '0.6875rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,183,43,0.35)';
          (e.currentTarget as HTMLElement).style.color = '#F5B72B';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(40,65,100,0.5)';
          (e.currentTarget as HTMLElement).style.color = '#8A9BB8';
        }}
      >
        <ExternalLink size={11} />
        Full Intelligence Report
      </button>
    </div>
  );
}
