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
      <div
        className="inline-flex flex-wrap items-center bg-[#070D18] border border-white/15 shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] select-none"
        style={{ padding: '6px 8px', borderRadius: '12px', gap: '8px', marginBottom: '24px' }}
      >
        <button
          type="button"
          onClick={() => setActiveTab('evidence')}
          className="transition-all cursor-pointer select-none"
          style={{
            height: '38px',
            padding: '8px 20px',
            borderRadius: '9px',
            fontSize: '13px',
            fontWeight: 700,
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...(activeTab === 'evidence'
              ? {
                  background: '#F5B72B',
                  color: '#070B12',
                  boxShadow: '0 0 16px rgba(245, 183, 43, 0.35)',
                }
              : {
                  color: '#8B9AB5',
                  background: 'transparent',
                }),
          }}
        >
          Extracted Results & Verification
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('reconciliation')}
          className="transition-all cursor-pointer select-none"
          style={{
            height: '38px',
            padding: '8px 20px',
            borderRadius: '9px',
            fontSize: '13px',
            fontWeight: 700,
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...(activeTab === 'reconciliation'
              ? {
                  background: '#F5B72B',
                  color: '#070B12',
                  boxShadow: '0 0 16px rgba(245, 183, 43, 0.35)',
                }
              : {
                  color: '#8B9AB5',
                  background: 'transparent',
                }),
          }}
        >
          Ward Reconciliation Analysis
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('audit')}
          className="transition-all cursor-pointer select-none"
          style={{
            height: '38px',
            padding: '8px 20px',
            borderRadius: '9px',
            fontSize: '13px',
            fontWeight: 700,
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...(activeTab === 'audit'
              ? {
                  background: '#F5B72B',
                  color: '#070B12',
                  boxShadow: '0 0 16px rgba(245, 183, 43, 0.35)',
                }
              : {
                  color: '#8B9AB5',
                  background: 'transparent',
                }),
          }}
        >
          Cryptographic Audit Trail
        </button>
      </div>

      {/* Tab 1: Extracted Evidence */}
      {activeTab === 'evidence' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left: EC8A Form Simulation Preview */}
            <div
              className="bg-[#111B2B] border border-[#1D304A] flex flex-col justify-between relative overflow-hidden"
              style={{ padding: '22px 24px', borderRadius: '14px', minHeight: '340px' }}
            >
              <div
                className="w-full text-center border-b border-[#1D304A]/60"
                style={{ paddingBottom: '12px', marginBottom: '16px' }}
              >
                <div className="text-[11px] font-bold tracking-widest text-[#8B9AB5] uppercase">
                  INEC FORM EC8A(I) EVIDENCE CAPTURE
                </div>
                <div className="text-[10px] text-[#53627A] font-mono-num mt-1">
                  HASH: 8f4a2c91b8e0... verified
                </div>
              </div>

              {/* Form Graphic / Sheet Representation */}
              <div
                className="w-full bg-[#162235] border border-[#1D304A] text-xs font-mono select-none"
                style={{ padding: '16px 18px', borderRadius: '10px' }}
              >
                <div
                  className="flex justify-between border-b border-[#1D304A]/50 text-[#8B9AB5]"
                  style={{ paddingBottom: '10px', marginBottom: '12px' }}
                >
                  <span className="font-bold">CODE: {evidence.puId}</span>
                  <span
                    className="text-[#00E599] font-bold select-none"
                    style={{
                      padding: '2px 8px',
                      borderRadius: '5px',
                      background: 'rgba(0, 229, 153, 0.12)',
                      border: '1px solid rgba(0, 229, 153, 0.3)',
                    }}
                  >
                    STAMP OK
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {evidence.extractedResults.map((r) => (
                    <div key={r.party} className="flex justify-between items-center">
                      <span className="font-bold text-[#EEF2FA] text-[13px]">{r.party}:</span>
                      <span
                        className="inline-flex items-center justify-end bg-[#0D1624] text-right font-mono font-black border border-white/10 text-[#EEF2FA]"
                        style={{
                          padding: '4px 14px',
                          borderRadius: '6px',
                          minWidth: '60px',
                          height: '26px',
                          lineHeight: 1,
                        }}
                      >
                        {r.votes}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="flex items-center justify-between w-full text-xs"
                style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(29, 48, 74, 0.6)' }}
              >
                <span className="text-[#8B9AB5] font-medium">Document AI OCR:</span>
                <span
                  className="font-bold text-[#00E599] font-mono-num"
                  style={{
                    padding: '3px 10px',
                    borderRadius: '6px',
                    background: 'rgba(0, 229, 153, 0.12)',
                    border: '1px solid rgba(0, 229, 153, 0.3)',
                  }}
                >
                  {evidence.ocrConfidence}% Confidence
                </span>
              </div>
            </div>

            {/* Right: Metadata & Candidate Tallies */}
            <div className="space-y-4">
              <div
                className="bg-[#111B2B] border border-[#1D304A] text-xs"
                style={{ padding: '18px 20px', borderRadius: '14px', marginBottom: '16px' }}
              >
                <h4
                  className="text-[11px] font-bold uppercase tracking-wider text-[#8B9AB5] border-b border-[#1D304A]/60"
                  style={{ paddingBottom: '10px', marginBottom: '14px' }}
                >
                  Field Capture Telemetry
                </h4>
                <div className="grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs">
                  <div className="flex items-center gap-2 text-[#8B9AB5]">
                    <UserCheck size={14} className="text-[#F5B72B] shrink-0" />
                    <span>Agent:</span>
                    <strong className="text-[#F3F6FC] truncate">{evidence.agentName}</strong>
                  </div>
                  <div className="flex items-center gap-2 text-[#8B9AB5]">
                    <MapPin size={14} className="text-[#F5B72B] shrink-0" />
                    <span>GPS:</span>
                    <strong className="text-[#F3F6FC] font-mono-num truncate">
                      {evidence.gpsCoordinates}
                    </strong>
                  </div>
                  <div className="flex items-center gap-2 text-[#8B9AB5]">
                    <Clock size={14} className="text-[#F5B72B] shrink-0" />
                    <span>Captured:</span>
                    <strong className="text-[#F3F6FC] font-mono-num">{evidence.captureTime}</strong>
                  </div>
                  <div className="flex items-center gap-2 text-[#8B9AB5]">
                    <Wifi size={14} className="text-[#F5B72B] shrink-0" />
                    <span>Network:</span>
                    <strong className="text-[#F3F6FC] truncate">{evidence.networkState}</strong>
                  </div>
                </div>
              </div>

              {/* Verification Checklist */}
              <div
                className="bg-[#111B2B] border border-[#1D304A]"
                style={{ padding: '18px 20px', borderRadius: '14px' }}
              >
                <h4
                  className="text-[11px] font-bold uppercase tracking-wider text-[#8B9AB5] border-b border-[#1D304A]/60"
                  style={{ paddingBottom: '10px', marginBottom: '14px' }}
                >
                  Automated Verification Checklist
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {evidence.verificationChecks.map((chk, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs transition-colors hover:bg-white/[0.02]"
                      style={{ padding: '6px 8px', borderRadius: '8px' }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {chk.passed ? (
                          <CheckCircle2 size={16} className="text-[#00E599] shrink-0" />
                        ) : (
                          <XCircle size={16} className="text-[#FF4D6D] shrink-0" />
                        )}
                        <span
                          className={`truncate font-medium ${chk.passed ? 'text-[#F3F6FC]' : 'text-[#FF4D6D] font-bold'}`}
                        >
                          {chk.label}
                        </span>
                      </div>
                      <span
                        className="text-[11px] text-[#8B9AB5] shrink-0 text-right ml-3"
                        style={{ maxWidth: '220px' }}
                      >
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
