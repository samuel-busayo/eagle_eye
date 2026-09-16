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
        <div className="flex items-center justify-between pb-3 border-b border-[#1D304A]">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#8B9AB5] text-[11px] uppercase font-bold">Queue:</span>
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
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 min-h-[440px]">
          {/* Left: Queue List */}
          <div className="md:col-span-4 space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {items.map((item) => {
              const isSel = item.id === selectedItem?.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isSel
                      ? 'bg-[#18263D] border-[#3B82F6] shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                      : 'bg-[#111B2B] border-[#1D304A] hover:border-[#294362]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-bold text-[#F3F6FC]">{item.id}</span>
                    <span
                      className={`inline-flex items-center justify-center font-mono text-[10px] font-bold px-2.5 py-1 rounded-md leading-none ${
                        item.status === 'verified'
                          ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/40'
                          : 'bg-[#F5B72B]/10 text-[#F5B72B] border border-[#F5B72B]/40'
                      }`}
                    >
                      {item.status === 'verified' ? 'VERIFIED' : `OCR: ${item.ocrScore}%`}
                    </span>
                  </div>

                  <div className="text-[11px] font-semibold text-[#F3F6FC] truncate">{item.name}</div>
                  <div className="text-[10px] text-[#8B9AB5] mt-1 truncate">
                    {item.ward} • {item.lga}
                  </div>

                  <div className="mt-2 pt-1.5 border-t border-[#1D304A]/60 flex items-center justify-between text-[10px]">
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
            <div className="md:col-span-8 bg-[#111B2B] border border-[#1D304A] rounded-xl p-4 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                {/* Header of selected unit */}
                <div className="flex items-start justify-between pb-3 border-b border-[#1D304A]">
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Left: EC8A Form OCR Scan representation */}
                  <div className="bg-[#0D1624] border border-[#1D304A] rounded-lg p-3 space-y-2 relative overflow-hidden">
                    <div className="flex items-center justify-between text-[10px] font-bold text-[#8B9AB5] border-b border-[#1D304A] pb-1">
                      <span>INEC FORM EC8A(I) SCAN</span>
                      <span className="text-[#22C55E]">STAMP VALID</span>
                    </div>

                    {/* Simulated Form graphic */}
                    <div className="p-2.5 rounded bg-[#162235] border border-[#1D304A] space-y-1.5 font-mono text-[11px]">
                      <div className="flex justify-between text-[10px] text-[#8B9AB5] border-b border-[#1D304A] pb-1">
                        <span>P.U. CODE: {selectedItem.id}</span>
                        <span className="text-[#00F0FF]">DUAL OCR: {selectedItem.ocrScore}%</span>
                      </div>
                      {selectedItem.votes.map((v) => (
                        <div key={v.party} className="flex justify-between items-center py-0.5">
                          <span className="font-bold text-[#F3F6FC]">{v.party}:</span>
                          <span className="bg-[#0D1624] px-2 py-0.5 rounded text-right font-black text-[#F5B72B] min-w-[40px]">
                            {v.votes}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="text-[10px] text-[#8B9AB5] flex items-center justify-between pt-1">
                      <span>Accredited BVAS: 315</span>
                      <span>Total Votes: {selectedItem.votes.reduce((a, b) => a + b.votes, 0)}</span>
                    </div>
                  </div>

                  {/* Right: Forensic Verification Checklist */}
                  <div className="bg-[#0D1624] border border-[#1D304A] rounded-lg p-3 space-y-2">
                    <div className="text-[10px] font-bold text-[#8B9AB5] border-b border-[#1D304A] pb-1 uppercase">
                      Forensic Authentication Checklist
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                          <span className="text-[#F3F6FC] text-[11px]">Agent Biometric Token</span>
                        </div>
                        <span className="text-[10px] text-[#22C55E] font-mono">Matched</span>
                      </div>

                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                          <span className="text-[#F3F6FC] text-[11px]">GPS Geofence (14m radius)</span>
                        </div>
                        <span className="text-[10px] text-[#22C55E] font-mono">Valid</span>
                      </div>

                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                          <span className="text-[#F3F6FC] text-[11px]">INEC IReV Form Hash</span>
                        </div>
                        <span className="text-[10px] text-[#22C55E] font-mono">Matched</span>
                      </div>

                      <div className="flex items-center justify-between py-0.5">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-[#22C55E]" />
                          <span className="text-[#F3F6FC] text-[11px]">Presiding Officer Stamp</span>
                        </div>
                        <span className="text-[10px] text-[#22C55E] font-mono">Affixed</span>
                      </div>
                    </div>

                    {/* Cryptographic SHA Stamp */}
                    <div className="p-2 rounded bg-[#111B2B] border border-[#1D304A] text-[10px] font-mono text-[#8B9AB5]">
                      <div className="text-[#53627A]">LEDGER SHA-256 HASH:</div>
                      <div className="text-[#00F0FF] truncate mt-0.5">
                        {selectedItem.signatureHash || 'e84f2b9a1c0d481f9a882bb31c920ef135...'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-3 border-t border-[#1D304A] flex items-center justify-between">
                <div className="text-xs text-[#8B9AB5]">
                  {selectedItem.status === 'verified' ? (
                    <span className="text-[#22C55E] flex items-center gap-1.5 font-bold">
                      <ShieldCheck size={15} />
                      <span>Cryptographically Sealed by Director</span>
                    </span>
                  ) : (
                    <span className="text-[#F5B72B] flex items-center gap-1.5">
                      <Lock size={14} />
                      <span>Pending Director cryptographic sign-off</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3 py-2 rounded-lg bg-[#162235] hover:bg-[#1D304A] text-xs font-bold text-[#8B9AB5] hover:text-[#F3F6FC] cursor-pointer"
                  >
                    Close
                  </button>

                  {selectedItem.status !== 'verified' ? (
                    <button
                      type="button"
                      onClick={handleSign}
                      disabled={isSigning}
                      className="btn-command-gold text-xs px-4 py-2 flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(245,183,43,0.3)]"
                    >
                      <Sparkles size={14} />
                      <span>{isSigning ? 'Affixing Digital Seal…' : 'Affix Director Signature & Approve'}</span>
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 rounded-lg bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/40 text-xs font-bold flex items-center gap-1">
                      <Award size={14} />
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
