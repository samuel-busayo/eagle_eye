'use client';

import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, Filter, CheckCircle2 } from 'lucide-react';
import { INITIAL_INCIDENTS } from '@/lib/mock-data';
import { Badge } from '@/components/shared/Badge';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';

export default function IncidentsPage() {
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  const filtered = INITIAL_INCIDENTS.filter((inc) =>
    filterSeverity === 'all' ? true : inc.severity.toLowerCase() === filterSeverity.toLowerCase()
  );

  return (
    <div className="flex flex-col gap-7 max-w-[1920px] mx-auto animate-command-fade w-full min-w-0 pb-16">
      {/* Header Banner */}
      <div
        className="command-card rounded-2xl border-l-4 border-l-[#EF4444] flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
        style={{
          padding: '30px 36px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 24px rgba(239, 68, 68, 0.04)',
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-4 sm:gap-5">
            <div
              className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/35 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '50px', height: '50px', borderRadius: '14px' }}
            >
              <ShieldAlert size={24} className="text-[#EF4444]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                ACTIVE INCIDENTS & DISCREPANCY REGISTER
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
                Real-time tracking of transmission bottlenecks, ballot variances, and collation challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Severity Filter */}
        <div
          className="relative z-10 flex items-center gap-2 bg-[#070D18] rounded-xl border border-white/15 shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] shrink-0"
          style={{ padding: '6px 8px', borderRadius: '12px' }}
        >
          {['all', 'critical', 'major', 'minor'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilterSeverity(s)}
              className={`inline-flex items-center justify-center rounded-lg text-xs font-bold tracking-wider uppercase transition-all cursor-pointer select-none ${
                filterSeverity === s
                  ? 'bg-[#EF4444] text-white shadow-[0_0_14px_rgba(239,68,68,0.4)] ring-1 ring-[#EF4444]/80 font-black'
                  : 'text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-white/[0.08]'
              }`}
              style={{ height: '40px', padding: '0 18px', borderRadius: '8px', lineHeight: '1.4' }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Incidents Table */}
      <div
        className="command-card rounded-2xl"
        style={{
          padding: '32px 36px',
          borderRadius: '18px',
          background: '#0C1420',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[860px]">
            <thead>
              <tr className="border-b border-white/[0.08] text-[#8B9AB5] text-[10.5px] font-bold uppercase tracking-wider">
                <th style={{ padding: '14px 18px' }}>Incident ID</th>
                <th style={{ padding: '14px 18px' }}>Classification</th>
                <th style={{ padding: '14px 18px' }}>Location Details</th>
                <th style={{ padding: '14px 18px' }}>LGA</th>
                <th style={{ padding: '14px 18px' }}>Severity</th>
                <th style={{ padding: '14px 18px' }}>Status</th>
                <th style={{ padding: '14px 18px' }}>Logged Time</th>
                <th style={{ padding: '14px 18px' }}>Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filtered.map((inc) => (
                <tr
                  key={inc.id}
                  onClick={() => setIsEvidenceOpen(true)}
                  className="cursor-pointer hover:bg-white/[0.04] transition-colors"
                >
                  <td style={{ padding: '18px 18px' }} className="font-mono-num font-bold text-xs text-[#F5B72B]">{inc.id}</td>
                  <td style={{ padding: '18px 18px' }} className="font-semibold text-xs text-[#F3F6FC]">{inc.type}</td>
                  <td style={{ padding: '18px 18px' }} className="text-xs text-[#8B9AB5]">
                    {inc.location} — {inc.description}
                  </td>
                  <td style={{ padding: '18px 18px' }} className="text-xs text-[#8B9AB5]">{inc.lga}</td>
                  <td style={{ padding: '18px 18px' }}>
                    <Badge
                      variant={
                        inc.severity === 'Critical'
                          ? 'critical'
                          : inc.severity === 'Major'
                            ? 'major'
                            : 'minor'
                      }
                    />
                  </td>
                  <td style={{ padding: '18px 18px' }}>
                    <Badge
                      variant={
                        inc.status === 'Open'
                          ? 'open'
                          : inc.status === 'Investigating'
                            ? 'investigating'
                            : 'monitoring'
                      }
                    />
                  </td>
                  <td style={{ padding: '18px 18px' }} className="font-mono-num text-[11px] text-[#53627A]">{inc.time}</td>
                  <td style={{ padding: '18px 18px' }}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEvidenceOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer select-none"
                      style={{
                        height: '34px',
                        padding: '6px 16px',
                        borderRadius: '8px',
                        background: 'rgba(245, 183, 43, 0.12)',
                        border: '1px solid rgba(245, 183, 43, 0.35)',
                        color: '#F5B72B',
                      }}
                    >
                      <span>Investigate</span>
                      <span>→</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ResultEvidenceModal isOpen={isEvidenceOpen} onClose={() => setIsEvidenceOpen(false)} />
    </div>
  );
}
