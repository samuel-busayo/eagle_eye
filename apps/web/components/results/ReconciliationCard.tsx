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
    <div className={`command-card p-4 border ${isFlagged ? 'border-[#EF4444]/50 bg-[#0D1624]' : 'border-[#10B981]/50 bg-[#0D1624]'}`}>
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1D304A]/60">
        <div className="flex items-center gap-2">
          {isFlagged ? (
            <AlertTriangle size={16} className="text-[#EF4444]" />
          ) : (
            <CheckCircle2 size={16} className="text-[#10B981]" />
          )}
          <span className="text-xs font-bold uppercase tracking-wider text-[#F3F6FC]">
            Reconciliation Analysis — {wardName}
          </span>
        </div>
        <span
          className={`status-pill ${
            isFlagged ? 'status-pill-red' : 'status-pill-green'
          }`}
        >
          {isFlagged ? '⚠ RECONCILIATION REQUIRED' : '✓ RECONCILED'}
        </span>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-2 text-center">
        <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5]">
            PU Submissions Sum
          </div>
          <div className="text-base font-black text-[#F3F6FC] font-mono-num mt-1">
            {data.puSum.toLocaleString()}
          </div>
        </div>

        <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5]">
            Ward Collation (EC8B)
          </div>
          <div className="text-base font-black text-[#F3F6FC] font-mono-num mt-1">
            {data.wardCollation.toLocaleString()}
          </div>
        </div>

        <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5]">
            Difference
          </div>
          <div className={`text-base font-black font-mono-num mt-1 ${isFlagged ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}>
            +{data.difference.toLocaleString()}
          </div>
        </div>

        <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
          <div className="text-[10px] uppercase font-bold text-[#8B9AB5]">
            Discrepancy Margin
          </div>
          <div className={`text-base font-black font-mono-num mt-1 ${isFlagged ? 'text-[#EF4444]' : 'text-[#22C55E]'}`}>
            {data.marginPct}%
          </div>
        </div>
      </div>

      <p className="text-[11px] text-[#8B9AB5] mt-2 leading-relaxed">
        {data.statusText}. Discrepancy exceeds automatic reconciliation tolerance (2.5%). Flagged for manual audit review by Operations Desk.
      </p>
    </div>
  );
}
