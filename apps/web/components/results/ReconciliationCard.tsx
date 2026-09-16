'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { SAMPLE_EVIDENCE } from '@/lib/mock-data';

interface ReconciliationCardProps {
  data?: typeof SAMPLE_EVIDENCE.reconciliation;
  wardName?: string;
}

export function ReconciliationCard({
  data = SAMPLE_EVIDENCE.reconciliation,
  wardName = 'Ward 7 (Asaga/Ohafor)',
}: ReconciliationCardProps) {
  const isFlagged = data.status === 'flagged';

  return (
    <div
      className={`border ${isFlagged ? 'border-[#EF4444]/50 bg-[#0D1624]' : 'border-[#10B981]/50 bg-[#0D1624]'}`}
      style={{ padding: '22px 24px', borderRadius: '14px' }}
    >
      <div
        className="flex items-center justify-between border-b border-[#1D304A]/60"
        style={{ paddingBottom: '14px', marginBottom: '18px' }}
      >
        <div className="flex items-center gap-2.5">
          {isFlagged ? (
            <AlertTriangle size={18} className="text-[#EF4444]" />
          ) : (
            <CheckCircle2 size={18} className="text-[#10B981]" />
          )}
          <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#F3F6FC]">
            Reconciliation Analysis — {wardName}
          </span>
        </div>
        <span
          className="shrink-0 select-none"
          style={{
            height: '28px',
            padding: '4px 14px',
            borderRadius: '6px',
            fontSize: '11px',
            fontWeight: 800,
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'center',
            background: isFlagged ? 'rgba(255, 77, 109, 0.14)' : 'rgba(0, 229, 153, 0.14)',
            color: isFlagged ? '#FF4D6D' : '#00E599',
            border: `1px solid ${isFlagged ? 'rgba(255, 77, 109, 0.35)' : 'rgba(0, 229, 153, 0.35)'}`,
          }}
        >
          {isFlagged ? '⚠ RECONCILIATION REQUIRED' : '✓ RECONCILED'}
        </span>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 my-3 text-center">
        <div
          className="flex flex-col justify-between"
          style={{
            padding: '16px 14px',
            borderRadius: '10px',
            background: '#111B2B',
            border: '1px solid #1D304A',
          }}
        >
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5] tracking-wider">PU Submissions Sum</div>
          <div className="text-lg font-black text-[#F3F6FC] font-mono-num mt-1.5">
            {data.puSum.toLocaleString()}
          </div>
        </div>

        <div
          className="flex flex-col justify-between"
          style={{
            padding: '16px 14px',
            borderRadius: '10px',
            background: '#111B2B',
            border: '1px solid #1D304A',
          }}
        >
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5] tracking-wider">
            Ward Collation (EC8B)
          </div>
          <div className="text-lg font-black text-[#F3F6FC] font-mono-num mt-1.5">
            {data.wardCollation.toLocaleString()}
          </div>
        </div>

        <div
          className="flex flex-col justify-between"
          style={{
            padding: '16px 14px',
            borderRadius: '10px',
            background: '#111B2B',
            border: '1px solid #1D304A',
          }}
        >
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5] tracking-wider">Difference</div>
          <div
            className={`text-lg font-black font-mono-num mt-1.5 ${isFlagged ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}
          >
            +{data.difference.toLocaleString()}
          </div>
        </div>

        <div
          className="flex flex-col justify-between"
          style={{
            padding: '16px 14px',
            borderRadius: '10px',
            background: '#111B2B',
            border: '1px solid #1D304A',
          }}
        >
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5] tracking-wider">Discrepancy Margin</div>
          <div
            className={`text-lg font-black font-mono-num mt-1.5 ${isFlagged ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}
          >
            {data.marginPct}%
          </div>
        </div>
      </div>

      <p
        className="text-[11.5px] text-[#8B9AB5] leading-relaxed"
        style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(29, 48, 74, 0.5)' }}
      >
        {data.statusText}. Discrepancy exceeds automatic reconciliation tolerance (2.5%). Flagged
        for manual audit review by Operations Desk.
      </p>
    </div>
  );
}
