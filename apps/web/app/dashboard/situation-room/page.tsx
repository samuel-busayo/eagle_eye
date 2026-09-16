'use client';

import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  BarChart3,
  Crown,
  AlertTriangle,
  ArrowRight,
  FileCheck,
  Send,
} from 'lucide-react';
import { INITIAL_INCIDENTS, SAMPLE_EVIDENCE } from '@/lib/mock-data';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';

export default function SituationRoomPage() {
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [resolvedIncident, setResolvedIncident] = useState(false);

  return (
    <div className="space-y-5 max-w-[1720px] mx-auto animate-command-fade">
      {/* Top Banner */}
      <div className="command-card p-4 border-l-4 border-l-[#F5B72B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="pulse-dot-red" />
            <h2 className="text-lg font-black text-[#F3F6FC] tracking-wider uppercase">
              ABIA NORTH SITUATION ROOM — LIVE OPERATIONS
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Inter-agency election operations, discrepancy triage, and executive command.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="status-pill status-pill-gold">● LEVEL 2 HIGH ALERT</span>
          <span className="text-xs font-mono text-[#8B9AB5]">OPS-SYNC #4029</span>
        </div>
      </div>

      {/* The 4 Operational Desks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Desk 1: Incident Desk */}
        <div className="command-card p-4 border-[#EF4444]/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1D304A]">
              <div className="flex items-center gap-2 text-[#EF4444]">
                <ShieldAlert size={18} />
                <h3 className="section-title text-xs tracking-wider text-[#EF4444]">
                  INCIDENT DESK
                </h3>
              </div>
              <span className="status-pill status-pill-red">3 Critical</span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-3">
              Active operational disputes, delayed transmissions, and logistics friction.
            </p>

            <div className="space-y-2">
              {INITIAL_INCIDENTS.map((inc) => (
                <div
                  key={inc.id}
                  onClick={() => setIsEvidenceOpen(true)}
                  className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] hover:border-[#EF4444]/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#F3F6FC]">{inc.type}</span>
                    <span className="font-mono text-[10px] text-[#EF4444] font-bold">
                      {inc.severity}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#8B9AB5] mt-1">
                    {inc.location} • {inc.lga} ({inc.time})
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEvidenceOpen(true)}
            className="mt-4 w-full py-2 bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] rounded text-xs font-bold text-[#F3F6FC] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Triage Active Incidents</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Desk 2: Verification Desk */}
        <div className="command-card p-4 border-[#3B82F6]/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1D304A]">
              <div className="flex items-center gap-2 text-[#3B82F6]">
                <CheckCircle2 size={18} />
                <h3 className="section-title text-xs tracking-wider text-[#3B82F6]">
                  VERIFICATION DESK
                </h3>
              </div>
              <span className="status-pill status-pill-blue">5 Pending</span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-3">
              Document AI dual OCR verification, agent cryptographic signatures, and biometric
              stamps.
            </p>

            <div className="space-y-2">
              <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F3F6FC]">PU-0234 Asaga</span>
                  <span className="text-[#3B82F6] font-semibold text-[11px]">OCR: 96.4%</span>
                </div>
                <div className="text-[11px] text-[#8B9AB5] mt-1">
                  Human verification completed • Pending Director signature
                </div>
              </div>

              <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F3F6FC]">PU-0187 Bende</span>
                  <span className="text-[#22C55E] font-semibold text-[11px]">VERIFIED</span>
                </div>
                <div className="text-[11px] text-[#8B9AB5] mt-1">
                  Matched INEC IReV EC8A timestamp
                </div>
              </div>

              <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F3F6FC]">PU-0142 Umuahia N</span>
                  <span className="text-[#22C55E] font-semibold text-[11px]">VERIFIED</span>
                </div>
                <div className="text-[11px] text-[#8B9AB5] mt-1">
                  Geofence proximity validated within 14m
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEvidenceOpen(true)}
            className="mt-4 w-full py-2 bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] rounded text-xs font-bold text-[#F3F6FC] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileCheck size={13} />
            <span>Open Verification Queue</span>
          </button>
        </div>

        {/* Desk 3: Results & Collation Desk */}
        <div className="command-card p-4 border-[#10B981]/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1D304A]">
              <div className="flex items-center gap-2 text-[#10B981]">
                <BarChart3 size={18} />
                <h3 className="section-title text-xs tracking-wider text-[#10B981]">
                  RESULTS DESK
                </h3>
              </div>
              <span className="status-pill status-pill-green">87.4% Collation</span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-3">
              Independent tabulation against official INEC ward collation EC8B return sheets.
            </p>

            <div className="space-y-2">
              <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC]">Ohafia LGA Collation</div>
                  <div className="text-[10px] text-[#EF4444]">Discrepancy: +282 votes (5.84%)</div>
                </div>
                <span className="status-pill status-pill-red text-[10px]">Flagged</span>
              </div>

              <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC]">Arochukwu LGA Collation</div>
                  <div className="text-[10px] text-[#22C55E]">Variance: 0.00% (Matched)</div>
                </div>
                <span className="status-pill status-pill-green text-[10px]">Reconciled</span>
              </div>

              <div className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] flex justify-between items-center">
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC]">Bende LGA Collation</div>
                  <div className="text-[10px] text-[#22C55E]">Variance: 0.00% (Matched)</div>
                </div>
                <span className="status-pill status-pill-green text-[10px]">Reconciled</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEvidenceOpen(true)}
            className="mt-4 w-full py-2 bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] rounded text-xs font-bold text-[#F3F6FC] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Inspect Collation Audit</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Desk 4: Executive Command Desk (Full Width) */}
      <div className="command-card p-5 border-[#F5B72B]/60 bg-[#0D1624] shadow-[0_0_20px_rgba(245,183,43,0.08)]">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1D304A]">
          <div className="flex items-center gap-2 text-[#F5B72B]">
            <Crown size={20} />
            <h3 className="section-title text-sm tracking-wider text-[#F5B72B]">
              EXECUTIVE DESK — STRATEGIC ACTION DIRECTIVE
            </h3>
          </div>
          <span className="status-pill status-pill-gold">DIRECTOR ACTION REQUIRED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-start gap-2.5 text-sm text-[#F3F6FC] leading-relaxed">
              <AlertTriangle size={18} className="text-[#F5B72B] shrink-0 mt-0.5" />
              <span>
                <strong>Ohafia Ward 7 (Asaga/Ohafor)</strong> requires verification following a
                reconciliation discrepancy of <strong>5.84% (+282 votes)</strong> between field PU
                submissions and current ward collation sheets.
              </span>
            </div>
            <p className="text-xs text-[#8B9AB5] pl-7">
              All 12 polling unit EC8A forms are cryptographically logged on the server. Dual OCR
              match confirms candidate scores. Legal counsel and field operations are on standby.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row gap-2 justify-end">
            <button
              type="button"
              onClick={() => setIsEvidenceOpen(true)}
              className="btn-command-ghost text-xs px-3 py-2 cursor-pointer"
            >
              View Full Evidence Dossier
            </button>
            <button
              type="button"
              onClick={() => setResolvedIncident(true)}
              disabled={resolvedIncident}
              className="btn-command-gold text-xs px-4 py-2 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send size={13} />
              <span>
                {resolvedIncident ? '✓ Directive Dispatched' : 'Dispatch Verification Team'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Result Evidence Modal */}
      <ResultEvidenceModal
        isOpen={isEvidenceOpen}
        onClose={() => setIsEvidenceOpen(false)}
        evidence={SAMPLE_EVIDENCE}
      />
    </div>
  );
}
