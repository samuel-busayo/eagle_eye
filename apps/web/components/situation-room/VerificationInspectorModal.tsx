'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import {
  CheckCircle2,
  ShieldCheck,
  FileCheck,
  Award,
  Clock,
  MapPin,
  Wifi,
  Sparkles,
  Lock,
  ChevronRight,
  AlertCircle,
  FileText,
} from 'lucide-react';

export interface VerificationQueueItem {
  id: string;
  name: string;
  lga: string;
  ward: string;
  ocrScore: number;
  status: 'pending' | 'verified' | 'flagged';
  statusText: string;
  timestamp: string;
  agent: string;
  votes: { party: string; candidate: string; votes: number }[];
  directorSigned?: boolean;
  signatureHash?: string;
}

interface VerificationInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: VerificationQueueItem[];
  onSignOff: (id: string) => void;
}

export function VerificationInspectorModal({
  isOpen,
  onClose,
  items,
  onSignOff,
}: VerificationInspectorModalProps) {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id || 'PU-0234');
  const [isSigning, setIsSigning] = useState(false);

  const selectedItem = items.find((i) => i.id === selectedId) || items[0];

  const handleSign = () => {
    if (!selectedItem || selectedItem.status === 'verified') return;
    setIsSigning(true);
    setTimeout(() => {
      onSignOff(selectedItem.id);
      setIsSigning(false);
    }, 600);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-[#3B82F6]">
          <CheckCircle2 size={18} />
          <span>Verification Desk — Document AI Dual OCR & Cryptographic Inspector</span>
        </div>
      }
      subtitle="INEC Form EC8A forensic match, tamper-proof cryptographic signatures, and biometric stamps"
      maxWidth="max-w-5xl"
    >
      <div className="space-y-4">
        {/* Queue Overview Pills */}
        <div
          className="flex items-center justify-between border-b border-[#1D304A]"
          style={{ paddingBottom: '14px', marginBottom: '16px' }}
        >
          <div className="flex items-center gap-2.5 text-xs">
            <span className="text-[#8B9AB5] text-[11px] uppercase font-bold mr-1">Queue:</span>
            <span className="status-pill status-pill-blue">
              {items.filter((i) => i.status === 'pending').length} Pending Signature
            </span>
            <span className="status-pill status-pill-green">
              {items.filter((i) => i.status === 'verified').length} Verified
            </span>
          </div>

          <span className="text-xs text-[#8B9AB5] font-mono">Document AI Dual OCR v2.4</span>
        </div>

        {/* Master-Detail Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 min-h-[440px]">
          {/* Left: Queue List */}
          <div className="md:col-span-4 space-y-3 max-h-[520px] overflow-y-auto pr-1 custom-scrollbar">
            {items.map((item) => {
              const isSel = item.id === selectedItem?.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`border transition-all cursor-pointer ${
                    isSel
                      ? 'bg-[#18263D] border-[#3B82F6] shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                      : 'bg-[#111B2B] border-[#1D304A] hover:border-[#294362]'
                  }`}
                  style={{ padding: '14px 16px', borderRadius: '12px' }}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-[#F3F6FC]">{item.id}</span>
                    <span
                      className={`inline-flex items-center justify-center font-mono text-[10px] font-bold leading-none ${
                        item.status === 'verified'
                          ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/40'
                          : 'bg-[#F5B72B]/10 text-[#F5B72B] border border-[#F5B72B]/40'
                      }`}
                      style={{ padding: '6px 14px', borderRadius: '8px', minHeight: '26px' }}
                    >
                      {item.status === 'verified' ? 'VERIFIED' : `OCR: ${item.ocrScore}%`}
                    </span>
                  </div>

                  <div className="text-[12px] font-semibold text-[#F3F6FC] truncate">{item.name}</div>
                  <div className="text-[11px] text-[#8B9AB5] mt-1 truncate">
                    {item.ward} • {item.lga}
                  </div>

                  <div
                    className="border-t border-[#1D304A]/60 flex items-center justify-between text-[10px]"
                    style={{ marginTop: '10px', paddingTop: '8px' }}
                  >
                    <span className="text-[#53627A]">{item.timestamp}</span>
                    <span
                      className={
                        item.status === 'verified' ? 'text-[#22C55E] font-semibold' : 'text-[#F5B72B]'
                      }
                    >
                      {item.status === 'verified' ? '✓ Director Approved' : 'Pending Signature'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Detailed Scan & Forensic Inspector */}
          {selectedItem && (
            <div
              className="md:col-span-8 bg-[#111B2B] border border-[#1D304A] flex flex-col justify-between"
              style={{ padding: '22px 24px', borderRadius: '14px' }}
            >
              <div className="space-y-4">
                {/* Header of selected unit */}
                <div
                  className="flex items-start justify-between border-b border-[#1D304A]"
                  style={{ paddingBottom: '14px' }}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-sm text-[#F5B72B]">{selectedItem.id}</span>
                      <h4 className="text-sm font-bold text-[#F3F6FC]">{selectedItem.name}</h4>
                    </div>
                    <p className="text-xs text-[#8B9AB5] mt-0.5">
                      {selectedItem.ward} • {selectedItem.lga} LGA • Presiding Agent: {selectedItem.agent}
                    </p>
                  </div>

                  <span
                    className={`status-pill ${
                      selectedItem.status === 'verified' ? 'status-pill-green' : 'status-pill-blue'
                    }`}
                  >
                    {selectedItem.status === 'verified' ? 'VERIFIED & SEALED' : 'PENDING DIRECTOR SIGN-OFF'}
                  </span>
                </div>

                {/* Side-by-side Dual Scan Simulation & Extracted Scores */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Left: EC8A Form OCR Scan representation */}
                  <div
                    className="bg-[#0D1624] border border-[#1D304A] relative overflow-hidden flex flex-col justify-between"
                    style={{ padding: '16px 18px', borderRadius: '10px' }}
                  >
                    <div
                      className="flex items-center justify-between text-[10.5px] font-bold text-[#8B9AB5] border-b border-[#1D304A]"
                      style={{ paddingBottom: '8px', marginBottom: '10px' }}
                    >
                      <span>INEC FORM EC8A(I) SCAN</span>
                      <span
                        className="text-[#00E599] font-bold"
                        style={{
                          padding: '2px 7px',
                          borderRadius: '4px',
                          background: 'rgba(0, 229, 153, 0.1)',
                          border: '1px solid rgba(0, 229, 153, 0.25)',
                        }}
                      >
                        STAMP VALID
                      </span>
                    </div>

                    {/* Simulated Form graphic */}
                    <div
                      className="bg-[#162235] border border-[#1D304A] font-mono text-[11px]"
                      style={{ padding: '12px 14px', borderRadius: '8px', marginBottom: '10px' }}
                    >
                      <div
                        className="flex justify-between text-[10px] text-[#8B9AB5] border-b border-[#1D304A]"
                        style={{ paddingBottom: '6px', marginBottom: '8px' }}
                      >
                        <span>P.U. CODE: {selectedItem.id}</span>
                        <span className="text-[#00F0FF] font-bold">DUAL OCR: {selectedItem.ocrScore}%</span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {selectedItem.votes.map((v) => (
                          <div key={v.party} className="flex justify-between items-center py-0.5">
                            <span className="font-bold text-[#F3F6FC]">{v.party}:</span>
                            <span
                              className="inline-flex items-center justify-end bg-[#0D1624] text-right font-black text-[#F5B72B] border border-white/10"
                              style={{
                                padding: '3px 10px',
                                borderRadius: '5px',
                                minWidth: '48px',
                                height: '24px',
                                lineHeight: 1,
                              }}
                            >
                              {v.votes}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      className="text-[10.5px] text-[#8B9AB5] flex items-center justify-between border-t border-[#1D304A]/60"
                      style={{ paddingTop: '8px' }}
                    >
                      <span>Accredited BVAS: 315</span>
                      <span className="font-semibold text-[#EEF2FA]">Total Votes: {selectedItem.votes.reduce((a, b) => a + b.votes, 0)}</span>
                    </div>
                  </div>

                  {/* Right: Forensic Verification Checklist */}
                  <div
                    className="bg-[#0D1624] border border-[#1D304A] flex flex-col justify-between"
                    style={{ padding: '16px 18px', borderRadius: '10px' }}
                  >
                    <div>
                      <div
                        className="text-[10.5px] font-bold text-[#8B9AB5] border-b border-[#1D304A] uppercase tracking-wider"
                        style={{ paddingBottom: '8px', marginBottom: '10px' }}
                      >
                        Forensic Authentication Checklist
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div className="flex items-center justify-between py-0.5">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 size={14} className="text-[#00E599] shrink-0" />
                            <span className="text-[#F3F6FC] text-xs">Agent Biometric Token</span>
                          </div>
                          <span
                            className="text-[10px] font-mono font-bold text-[#00E599]"
                            style={{ padding: '2px 6px', borderRadius: '4px', background: 'rgba(0,229,153,0.1)' }}
                          >
                            Matched
                          </span>
                        </div>

                        <div className="flex items-center justify-between py-0.5">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 size={14} className="text-[#00E599] shrink-0" />
                            <span className="text-[#F3F6FC] text-xs">GPS Geofence (14m radius)</span>
                          </div>
                          <span
                            className="text-[10px] font-mono font-bold text-[#00E599]"
                            style={{ padding: '2px 6px', borderRadius: '4px', background: 'rgba(0,229,153,0.1)' }}
                          >
                            Valid
                          </span>
                        </div>

                        <div className="flex items-center justify-between py-0.5">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 size={14} className="text-[#00E599] shrink-0" />
                            <span className="text-[#F3F6FC] text-xs">INEC IReV Form Hash</span>
                          </div>
                          <span
                            className="text-[10px] font-mono font-bold text-[#00E599]"
                            style={{ padding: '2px 6px', borderRadius: '4px', background: 'rgba(0,229,153,0.1)' }}
                          >
                            Matched
                          </span>
                        </div>

                        <div className="flex items-center justify-between py-0.5">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 size={14} className="text-[#00E599] shrink-0" />
                            <span className="text-[#F3F6FC] text-xs">Presiding Officer Stamp</span>
                          </div>
                          <span
                            className="text-[10px] font-mono font-bold text-[#00E599]"
                            style={{ padding: '2px 6px', borderRadius: '4px', background: 'rgba(0,229,153,0.1)' }}
                          >
                            Affixed
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Cryptographic SHA Stamp */}
                    <div
                      className="bg-[#111B2B] border border-[#1D304A] text-[10.5px] font-mono text-[#8B9AB5]"
                      style={{ padding: '10px 12px', borderRadius: '8px', marginTop: '12px' }}
                    >
                      <div className="text-[#53627A]">LEDGER SHA-256 HASH:</div>
                      <div className="text-[#00F0FF] truncate mt-0.5 font-bold">
                        {selectedItem.signatureHash || 'e84f2b9a1c0d481f9a882bb31c920ef135...'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div
                className="border-t border-[#1D304A] flex items-center justify-between"
                style={{ marginTop: '18px', paddingTop: '16px' }}
              >
                <div className="text-xs text-[#8B9AB5]">
                  {selectedItem.status === 'verified' ? (
                    <span className="text-[#00E599] flex items-center gap-1.5 font-bold">
                      <ShieldCheck size={16} />
                      <span>Cryptographically Sealed by Director</span>
                    </span>
                  ) : (
                    <span className="text-[#F5B72B] flex items-center gap-1.5 font-medium">
                      <Lock size={15} />
                      <span>Pending Director cryptographic sign-off</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="bg-[#162235] hover:bg-[#1D304A] text-[13px] font-medium text-[#8B9AB5] hover:text-[#F3F6FC] cursor-pointer transition-colors"
                    style={{ height: '38px', padding: '8px 18px', borderRadius: '8px' }}
                  >
                    Close
                  </button>

                  {selectedItem.status !== 'verified' ? (
                    <button
                      type="button"
                      onClick={handleSign}
                      disabled={isSigning}
                      className="btn-command-gold text-[13px] flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(245,183,43,0.3)]"
                      style={{ height: '38px', padding: '8px 20px', borderRadius: '8px' }}
                    >
                      <Sparkles size={15} />
                      <span>{isSigning ? 'Affixing Digital Seal…' : 'Affix Director Signature & Approve'}</span>
                    </button>
                  ) : (
                    <span
                      className="bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/40 text-[12px] font-semibold flex items-center gap-1.5 select-none"
                      style={{ height: '38px', padding: '8px 18px', borderRadius: '8px' }}
                    >
                      <Award size={15} />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
