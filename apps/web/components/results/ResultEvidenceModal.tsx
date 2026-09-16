'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import { ReconciliationCard } from './ReconciliationCard';
import { AuditTimeline } from './AuditTimeline';
import { SAMPLE_EVIDENCE, ResultEvidenceData } from '@/lib/mock-data';
import {
  CheckCircle2,
  XCircle,
  FileText,
  ShieldCheck,
  MapPin,
  Clock,
  Wifi,
  UserCheck,
} from 'lucide-react';

interface ResultEvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  evidence?: ResultEvidenceData;
}

export function ResultEvidenceModal({
  isOpen,
  onClose,
  evidence = SAMPLE_EVIDENCE,
}: ResultEvidenceModalProps) {
  const [activeTab, setActiveTab] = useState<'evidence' | 'reconciliation' | 'audit'>('evidence');

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-[#F5B72B]" />
          <span>Polling Unit Result Evidence — {evidence.puId}</span>
        </div>
      }
      subtitle={`${evidence.puName} • ${evidence.wardName} • ${evidence.lgaName}`}
      maxWidth="max-w-4xl"
    >
      {/* Tabs */}
      <div className="flex items-center gap-2 mb-4 border-b border-[#1D304A] pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('evidence')}
          className={`px-3 py-1.5 rounded text-xs font-bold tracking-wide transition-colors cursor-pointer ${
            activeTab === 'evidence'
              ? 'bg-[#F5B72B] text-[#070B12]'
              : 'text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#111B2B]'
          }`}
        >
          Extracted Results & Verification
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('reconciliation')}
          className={`px-3 py-1.5 rounded text-xs font-bold tracking-wide transition-colors cursor-pointer ${
            activeTab === 'reconciliation'
              ? 'bg-[#F5B72B] text-[#070B12]'
              : 'text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#111B2B]'
          }`}
        >
          Ward Reconciliation Analysis
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('audit')}
          className={`px-3 py-1.5 rounded text-xs font-bold tracking-wide transition-colors cursor-pointer ${
            activeTab === 'audit'
              ? 'bg-[#F5B72B] text-[#070B12]'
              : 'text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#111B2B]'
          }`}
        >
          Cryptographic Audit Trail
        </button>
      </div>

      {/* Tab 1: Extracted Evidence */}
      {activeTab === 'evidence' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: EC8A Form Simulation Preview */}
            <div className="bg-[#111B2B] border border-[#1D304A] rounded p-4 flex flex-col items-center justify-center min-h-[260px] relative overflow-hidden">
              <div className="w-full text-center pb-2 border-b border-[#1D304A]/60 mb-3">
                <div className="text-[10px] font-bold tracking-widest text-[#8B9AB5] uppercase">
                  INEC FORM EC8A(I) EVIDENCE CAPTURE
                </div>
                <div className="text-[9px] text-[#53627A] font-mono-num mt-0.5">
                  HASH: 8f4a2c91b8e0... verified
                </div>
              </div>

              {/* Form Graphic / Sheet Representation */}
              <div className="w-full bg-[#162235] border border-[#1D304A] rounded p-3 space-y-2 text-[11px] font-mono select-none">
                <div className="flex justify-between border-b border-[#1D304A]/40 pb-1 text-[#8B9AB5]">
                  <span>CODE: {evidence.puId}</span>
                  <span className="text-[#22C55E]">STAMP OK</span>
                </div>
                <div className="space-y-1 text-[#F3F6FC]">
                  {evidence.extractedResults.map((r) => (
                    <div key={r.party} className="flex justify-between items-center py-0.5">
                      <span className="font-bold">{r.party}:</span>
                      <span className="bg-[#0D1624] px-2 py-0.5 rounded text-right font-black w-14">
                        {r.votes}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between w-full text-[11px]">
                <span className="text-[#8B9AB5]">Document AI OCR:</span>
                <span className="font-bold text-[#22C55E] font-mono-num">
                  {evidence.ocrConfidence}% Confidence
                </span>
              </div>
            </div>

            {/* Right: Metadata & Candidate Tallies */}
            <div className="space-y-3">
              <div className="bg-[#111B2B] border border-[#1D304A] rounded p-3.5 space-y-2 text-xs">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#8B9AB5] pb-1 border-b border-[#1D304A]/60">
                  Field Capture Telemetry
                </h4>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 text-[#8B9AB5]">
                    <UserCheck size={13} className="text-[#F5B72B]" />
                    <span>Agent:</span>
                    <strong className="text-[#F3F6FC]">{evidence.agentName}</strong>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#8B9AB5]">
                    <MapPin size={13} className="text-[#F5B72B]" />
                    <span>GPS:</span>
                    <strong className="text-[#F3F6FC] font-mono-num">
                      {evidence.gpsCoordinates}
                    </strong>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#8B9AB5]">
                    <Clock size={13} className="text-[#F5B72B]" />
                    <span>Captured:</span>
                    <strong className="text-[#F3F6FC] font-mono-num">{evidence.captureTime}</strong>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#8B9AB5]">
                    <Wifi size={13} className="text-[#F5B72B]" />
                    <span>Network:</span>
                    <strong className="text-[#F3F6FC]">{evidence.networkState}</strong>
                  </div>
                </div>
              </div>

              {/* Verification Checklist */}
              <div className="bg-[#111B2B] border border-[#1D304A] rounded p-3.5 space-y-2">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#8B9AB5] pb-1 border-b border-[#1D304A]/60">
                  Automated Verification Checklist
                </h4>
                <div className="space-y-1.5">
                  {evidence.verificationChecks.map((chk, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs py-0.5">
                      <div className="flex items-center gap-2">
                        {chk.passed ? (
                          <CheckCircle2 size={14} className="text-[#22C55E] shrink-0" />
                        ) : (
                          <XCircle size={14} className="text-[#EF4444] shrink-0" />
                        )}
                        <span
                          className={chk.passed ? 'text-[#F3F6FC]' : 'text-[#EF4444] font-semibold'}
                        >
                          {chk.label}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#8B9AB5] truncate max-w-[180px]">
                        {chk.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Reconciliation */}
      {activeTab === 'reconciliation' && (
        <div className="space-y-4">
          <ReconciliationCard data={evidence.reconciliation} wardName={evidence.wardName} />
        </div>
      )}

      {/* Tab 3: Audit Trail */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <AuditTimeline events={evidence.auditTrail} />
        </div>
      )}
    </Modal>
  );
}
