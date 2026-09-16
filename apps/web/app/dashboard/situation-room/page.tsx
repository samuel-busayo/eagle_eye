'use client';

import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  BarChart3,
  Crown,
  AlertTriangle,
  ArrowRight,
  FileCheck,
  Send,
  Radio,
  Car,
  Clock,
  RefreshCw,
  Sparkles,
  Award,
} from 'lucide-react';
import { INITIAL_INCIDENTS, SAMPLE_EVIDENCE, IncidentItem } from '@/lib/mock-data';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';
import { IncidentTriageModal } from '@/components/situation-room/IncidentTriageModal';
import {
  VerificationInspectorModal,
  VerificationQueueItem,
} from '@/components/situation-room/VerificationInspectorModal';
import { CollationAuditModal } from '@/components/situation-room/CollationAuditModal';
import {
  ExecutiveDispatchModal,
  DispatchDetails,
} from '@/components/situation-room/ExecutiveDispatchModal';
import { TacticalRadarMap } from '@/components/situation-room/TacticalRadarMap';
import { ThreatLevelModal, ThreatLevel } from '@/components/situation-room/ThreatLevelModal';

const INITIAL_VERIFICATION_QUEUE: VerificationQueueItem[] = [
  {
    id: 'PU-0234',
    name: 'PU-0234 Asaga',
    ward: 'Ward 7 (Asaga/Ohafor)',
    lga: 'Ohafia',
    ocrScore: 96.4,
    status: 'pending',
    statusText: 'Human verification completed • Pending Director signature',
    timestamp: '12:41 PM',
    agent: 'Kalu Nnamdi (PO-4092)',
    votes: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 142 },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 87 },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 31 },
      { party: 'OTH', candidate: 'Other Parties', votes: 4 },
    ],
  },
  {
    id: 'PU-0187',
    name: 'PU-0187 Bende',
    ward: 'Ward 4 (Bende Central)',
    lga: 'Bende',
    ocrScore: 99.2,
    status: 'verified',
    statusText: 'Matched INEC IReV EC8A timestamp',
    timestamp: '12:39 PM',
    agent: 'Emeka Nwosu (PO-1104)',
    directorSigned: true,
    signatureHash: 'e84f2b9a1c0d481f9a882bb31c920ef135a901844b25f49e0cba883b519c9e01',
    votes: [
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 168 },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 82 },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 58 },
      { party: 'OTH', candidate: 'Other Parties', votes: 4 },
    ],
  },
  {
    id: 'PU-0142',
    name: 'PU-0142 Umuahia N',
    ward: 'Ward 3 (Urban I)',
    lga: 'Umuahia North',
    ocrScore: 98.8,
    status: 'verified',
    statusText: 'Geofence proximity validated within 14m',
    timestamp: '12:32 PM',
    agent: 'Chinyere Eze (PO-8812)',
    directorSigned: true,
    signatureHash: '3a88c42b0891d1e40a7b11c97a892b1f89345bc012df11e9a2b77c8801ea3429',
    votes: [
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 104 },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 52 },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 38 },
      { party: 'OTH', candidate: 'Other Parties', votes: 4 },
    ],
  },
  {
    id: 'PU-0091',
    name: 'PU-0091 Arochukwu',
    ward: 'Ward 8 (Ututu)',
    lga: 'Arochukwu',
    ocrScore: 91.5,
    status: 'pending',
    statusText: 'Dual OCR matched • Pending Supervisor sign-off',
    timestamp: '12:44 PM',
    agent: 'Uchenna Ibe (PO-5041)',
    votes: [
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 118 },
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 79 },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 41 },
      { party: 'OTH', candidate: 'Other Parties', votes: 3 },
    ],
  },
  {
    id: 'PU-0312',
    name: 'PU-0312 Isuikwuato',
    ward: 'Ward 2 (Amaba / Ovim)',
    lga: 'Isuikwuato',
    ocrScore: 95.1,
    status: 'pending',
    statusText: 'Form EC8A captured • Pending Director confirmation',
    timestamp: '12:08 PM',
    agent: 'Blessing Kanu (PO-2290)',
    votes: [
      { party: 'PDP', candidate: 'Mao Ohuabunwa', votes: 92 },
      { party: 'APC', candidate: 'Orji Uzor Kalu', votes: 64 },
      { party: 'LP', candidate: 'Nnamdi Iro Orji', votes: 26 },
      { party: 'OTH', candidate: 'Other Parties', votes: 3 },
    ],
  },
];

export default function SituationRoomPage() {
  // Operational State
  const [incidents, setIncidents] = useState<IncidentItem[]>(INITIAL_INCIDENTS);
  const [verificationQueue, setVerificationQueue] = useState<VerificationQueueItem[]>(INITIAL_VERIFICATION_QUEUE);
  const [threatLevel, setThreatLevel] = useState<ThreatLevel>('level_2');
  const [activeDispatch, setActiveDispatch] = useState<DispatchDetails | null>(null);
  const [selectedLga, setSelectedLga] = useState<string>('Ohafia');
  const [currentTime, setCurrentTime] = useState<string>('12:50:00 WAT');
  const [notification, setNotification] = useState<string | null>(null);

  // Modal Controls
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [isTriageOpen, setIsTriageOpen] = useState(false);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);
  const [isCollationOpen, setIsCollationOpen] = useState(false);
  const [isDispatchOpen, setIsDispatchOpen] = useState(false);
  const [isThreatModalOpen, setIsThreatModalOpen] = useState(false);

  // Real-time ticking clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(`${now.toLocaleTimeString([], { hour12: false })} WAT`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  // Incident Handlers
  const handleUpdateIncident = (id: string, updates: Partial<IncidentItem>) => {
    setIncidents((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...updates } : i))
    );
    showToast(`✓ Incident ${id} updated (${updates.status || 'Updated'})`);
  };

  const handleAddIncident = (newInc: IncidentItem) => {
    setIncidents((prev) => [newInc, ...prev]);
    showToast(`✓ Incident ${newInc.id} logged to situation triage`);
  };

  // Verification Handler
  const handleSignOff = (puId: string) => {
    const hash = '0x889F' + Math.random().toString(16).substring(2, 10).toUpperCase() + 'EA12';
    setVerificationQueue((prev) =>
      prev.map((item) =>
        item.id === puId
          ? {
              ...item,
              status: 'verified',
              statusText: 'Cryptographically verified & signed by Director',
              directorSigned: true,
              signatureHash: hash,
            }
          : item
      )
    );
    showToast(`✓ ${puId} cryptographically verified and signed by Director`);
  };

  // Dispatch Handler
  const handleConfirmDispatch = (details: DispatchDetails) => {
    setActiveDispatch(details);
    showToast(`🚨 ${details.unitCallsign} deployed to ${details.destination} (ETA ${details.etaMinutes}m)`);
  };

  // Dynamic counts
  const criticalCount = incidents.filter((i) => i.severity === 'Critical' && i.status !== 'Resolved').length;
  const pendingVerificationCount = verificationQueue.filter((i) => i.status === 'pending').length;

  return (
    <div className="flex flex-col gap-8 sm:gap-9 max-w-[1920px] mx-auto pb-16 animate-command-fade">
      {/* Toast Notification */}
      {notification && (
        <div 
          className="fixed bottom-6 right-6 z-[999999] bg-[#0E1A2B] border border-[#00F0FF]/60 text-[#00F0FF] text-xs font-bold rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2.5 animate-command-fade"
          style={{ padding: '12px 20px' }}
        >
          <Sparkles size={16} />
          <span>{notification}</span>
        </div>
      )}

      {/* Top Banner */}
      <div 
        className="command-card border-l-4 border-l-[#F5B72B] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        style={{
          padding: '28px 36px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, rgba(17, 27, 43, 0.95) 0%, rgba(10, 16, 26, 0.95) 100%)',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 12px 36px -8px rgba(0,0,0,0.5)',
        }}
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="pulse-dot-red" />
            <h2 className="text-xl font-black text-[#F3F6FC] tracking-wider uppercase">
              ABIA NORTH SITUATION ROOM — LIVE OPERATIONS
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8B9AB5] mt-2">
            Inter-agency election operations, discrepancy triage, and executive command.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          {/* Threat Level Badge (Clickable to switch) */}
          <button
            type="button"
            onClick={() => setIsThreatModalOpen(true)}
            className={`cursor-pointer transition-all hover:scale-105 inline-flex items-center gap-2 font-mono font-black text-xs uppercase tracking-wider ${
              threatLevel === 'level_3'
                ? 'status-pill-red'
                : threatLevel === 'level_2'
                ? 'status-pill-gold'
                : 'status-pill-green'
            }`}
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              minHeight: '44px',
            }}
            title="Click to view/change Operational Threat Level"
          >
            <span>●</span>
            <span>{threatLevel === 'level_3' ? 'LEVEL 3 CRITICAL LOCK' : threatLevel === 'level_2' ? 'LEVEL 2 HIGH ALERT' : 'LEVEL 1 ROUTINE'}</span>
          </button>

          <span 
            className="inline-flex items-center justify-center text-xs font-mono font-semibold text-[#8B9AB5] bg-[#111B2B] border border-[#1D304A] leading-normal"
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              minHeight: '44px',
            }}
          >
            OPS-SYNC #4029 • {currentTime}
          </span>
        </div>
      </div>

      {/* The 4 Operational Desks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
        {/* Desk 1: Incident Desk */}
        <div 
          className="command-card flex flex-col justify-between"
          style={{
            padding: '28px 30px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1D304A]">
              <div className="flex items-center gap-2.5 text-[#EF4444]">
                <ShieldAlert size={20} />
                <h3 className="section-title text-sm tracking-wider text-[#EF4444] font-black">
                  INCIDENT DESK
                </h3>
              </div>
              <span
                onClick={() => setIsTriageOpen(true)}
                className={`cursor-pointer hover:opacity-90 font-mono text-[11px] font-extrabold uppercase ${
                  criticalCount > 0
                    ? 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40'
                    : 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40'
                }`}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                }}
              >
                {criticalCount > 0 ? `${criticalCount} Critical` : '0 Critical'}
              </span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-5 leading-relaxed">
              Active operational disputes, delayed transmissions, and logistics friction.
            </p>

            <div className="space-y-3">
              {incidents.slice(0, 4).map((inc) => (
                <div
                  key={inc.id}
                  onClick={() => setIsTriageOpen(true)}
                  className={`transition-all duration-200 cursor-pointer flex flex-col justify-center ${
                    inc.status === 'Resolved'
                      ? 'border-[#22C55E]/40 opacity-70 bg-[#0E1724]'
                      : 'border-[#1D304A] hover:border-[#EF4444]/70 hover:bg-[#132034] bg-[#101A29]'
                  }`}
                  style={{
                    padding: '14px 18px',
                    borderRadius: '12px',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    minHeight: '68px',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-[#F3F6FC] tracking-wide">{inc.type}</span>
                    <span
                      className={`inline-flex items-center justify-center font-mono text-[11px] font-extrabold uppercase tracking-wider ${
                        inc.status === 'Resolved'
                          ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30'
                          : inc.severity === 'Critical'
                          ? 'bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30'
                          : 'bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/30'
                      }`}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        minHeight: '28px',
                        lineHeight: 1,
                      }}
                    >
                      {inc.status === 'Resolved' ? 'RESOLVED' : inc.severity}
                    </span>
                  </div>
                  <div className="text-[11.5px] text-[#8B9AB5] mt-1.5 flex items-center gap-1.5">
                    <span className="text-[#C5D1E5] font-medium">{inc.location}</span>
                    <span>•</span>
                    <span>{inc.lga}</span>
                    <span className="text-[#65799B]">({inc.time})</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsTriageOpen(true)}
            className="mt-5 w-full bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] text-xs font-bold text-[#F3F6FC] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
            style={{
              padding: '12px 20px',
              borderRadius: '12px',
              minHeight: '44px',
            }}
          >
            <span>Triage Active Incidents</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Desk 2: Verification Desk */}
        <div 
          className="command-card flex flex-col justify-between"
          style={{
            padding: '28px 30px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(59, 130, 246, 0.35)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1D304A]">
              <div className="flex items-center gap-2.5 text-[#3B82F6]">
                <CheckCircle2 size={20} />
                <h3 className="section-title text-sm tracking-wider text-[#3B82F6] font-black">
                  VERIFICATION DESK
                </h3>
              </div>
              <span
                onClick={() => setIsVerificationOpen(true)}
                className={`cursor-pointer hover:opacity-90 font-mono text-[11px] font-extrabold uppercase ${
                  pendingVerificationCount > 0
                    ? 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/40'
                    : 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40'
                }`}
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                }}
              >
                {pendingVerificationCount > 0 ? `${pendingVerificationCount} Pending` : 'All Verified'}
              </span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-5 leading-relaxed">
              Document AI dual OCR verification, agent cryptographic signatures, and biometric stamps.
            </p>

            <div className="space-y-3">
              {verificationQueue.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setIsVerificationOpen(true)}
                  className="bg-[#101A29] hover:bg-[#132034] border border-[#1D304A] hover:border-[#3B82F6]/70 transition-all duration-200 cursor-pointer flex flex-col justify-center"
                  style={{
                    padding: '14px 18px',
                    borderRadius: '12px',
                    minHeight: '68px',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-[#F3F6FC] tracking-wide">{item.name}</span>
                    <span
                      className={`inline-flex items-center justify-center font-mono text-[11px] font-extrabold uppercase tracking-wider ${
                        item.status === 'verified'
                          ? 'bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30'
                          : 'bg-[#3B82F6]/15 text-[#3B82F6] border border-[#3B82F6]/30'
                      }`}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '8px',
                        minHeight: '28px',
                        lineHeight: 1,
                      }}
                    >
                      {item.status === 'verified' ? 'VERIFIED' : `OCR: ${item.ocrScore}%`}
                    </span>
                  </div>
                  <div className="text-[11.5px] text-[#8A9BB8] mt-1.5 truncate leading-normal" title={item.statusText}>
                    {item.statusText}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsVerificationOpen(true)}
            className="mt-5 w-full bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] text-xs font-bold text-[#F3F6FC] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
            style={{
              padding: '12px 20px',
              borderRadius: '12px',
              minHeight: '44px',
            }}
          >
            <FileCheck size={15} />
            <span>Open Verification Queue</span>
          </button>
        </div>

        {/* Desk 3: Results & Collation Desk */}
        <div 
          className="command-card flex flex-col justify-between"
          style={{
            padding: '28px 30px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#1D304A]">
              <div className="flex items-center gap-2.5 text-[#10B981]">
                <BarChart3 size={20} />
                <h3 className="section-title text-sm tracking-wider text-[#10B981] font-black">
                  RESULTS DESK
                </h3>
              </div>
              <span
                onClick={() => setIsCollationOpen(true)}
                className="cursor-pointer hover:opacity-90 font-mono text-[11px] font-extrabold uppercase bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40"
                style={{
                  padding: '6px 14px',
                  borderRadius: '8px',
                }}
              >
                87.4% Collation
              </span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-5 leading-relaxed">
              Independent tabulation against official INEC ward collation EC8B return sheets.
            </p>

            <div className="space-y-3">
              <div
                onClick={() => {
                  setSelectedLga('Ohafia');
                  setIsCollationOpen(true);
                }}
                className="bg-[#101A29] hover:bg-[#132034] border border-[#EF4444]/40 hover:border-[#EF4444] transition-all duration-200 cursor-pointer flex justify-between items-center"
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  minHeight: '68px',
                }}
              >
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC] tracking-wide">Ohafia LGA Collation</div>
                  <div className="text-[11px] text-[#EF4444] font-medium mt-1">Discrepancy: +282 votes (5.84%)</div>
                </div>
                <span 
                  className="inline-flex items-center justify-center font-mono text-[11px] font-extrabold uppercase tracking-wider bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30"
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    minHeight: '28px',
                    lineHeight: 1,
                  }}
                >
                  Flagged
                </span>
              </div>

              <div
                onClick={() => {
                  setSelectedLga('Arochukwu');
                  setIsCollationOpen(true);
                }}
                className="bg-[#101A29] hover:bg-[#132034] border border-[#1D304A] hover:border-[#10B981]/60 transition-all duration-200 cursor-pointer flex justify-between items-center"
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  minHeight: '68px',
                }}
              >
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC] tracking-wide">Arochukwu LGA Collation</div>
                  <div className="text-[11px] text-[#22C55E] font-medium mt-1">Variance: 0.00% (Matched)</div>
                </div>
                <span 
                  className="inline-flex items-center justify-center font-mono text-[11px] font-extrabold uppercase tracking-wider bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30"
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    minHeight: '28px',
                    lineHeight: 1,
                  }}
                >
                  Reconciled
                </span>
              </div>

              <div
                onClick={() => {
                  setSelectedLga('Bende');
                  setIsCollationOpen(true);
                }}
                className="bg-[#101A29] hover:bg-[#132034] border border-[#1D304A] hover:border-[#10B981]/60 transition-all duration-200 cursor-pointer flex justify-between items-center"
                style={{
                  padding: '14px 18px',
                  borderRadius: '12px',
                  minHeight: '68px',
                }}
              >
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC] tracking-wide">Bende LGA Collation</div>
                  <div className="text-[11px] text-[#22C55E] font-medium mt-1">Variance: 0.00% (Matched)</div>
                </div>
                <span 
                  className="inline-flex items-center justify-center font-mono text-[11px] font-extrabold uppercase tracking-wider bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30"
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    minHeight: '28px',
                    lineHeight: 1,
                  }}
                >
                  Reconciled
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCollationOpen(true)}
            className="mt-5 w-full bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] text-xs font-bold text-[#F3F6FC] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
            style={{
              padding: '12px 20px',
              borderRadius: '12px',
              minHeight: '44px',
            }}
          >
            <span>Inspect Collation Audit</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Desk 4: Executive Command Desk (Full Width) */}
      <div 
        className="command-card relative overflow-hidden"
        style={{
          padding: '30px 34px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, rgba(13, 22, 36, 0.98) 0%, rgba(9, 15, 26, 0.98) 100%)',
          border: '1px solid rgba(245, 183, 43, 0.45)',
          boxShadow: '0 12px 36px -8px rgba(245, 183, 43, 0.12), 0 8px 32px rgba(0, 0, 0, 0.5)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-[#1D304A] gap-3">
          <div className="flex items-center gap-2.5 text-[#F5B72B]">
            <Crown size={22} />
            <h3 className="section-title text-sm tracking-wider text-[#F5B72B] font-black">
              EXECUTIVE DESK — STRATEGIC ACTION DIRECTIVE
            </h3>
          </div>

          {activeDispatch ? (
            <span 
              className="status-pill status-pill-blue flex items-center gap-2 font-mono font-bold text-xs"
              style={{ padding: '8px 18px', borderRadius: '10px' }}
            >
              <Car size={15} className="animate-bounce" />
              <span>{activeDispatch.unitCallsign} EN ROUTE (ETA {activeDispatch.etaMinutes}m)</span>
            </span>
          ) : (
            <span 
              className="status-pill status-pill-gold animate-pulse font-mono font-bold text-xs"
              style={{ padding: '8px 18px', borderRadius: '10px' }}
            >
              DIRECTOR ACTION REQUIRED
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-start gap-3 text-sm text-[#F3F6FC] leading-relaxed">
              <AlertTriangle size={20} className="text-[#F5B72B] shrink-0 mt-0.5" />
              <span>
                <strong>Ohafia Ward 7 (Asaga/Ohafor)</strong> requires verification following a
                reconciliation discrepancy of <strong className="text-[#EF4444]">5.84% (+282 votes)</strong> between field PU
                submissions and current ward collation sheets.
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#8B9AB5] pl-8 leading-relaxed">
              All 12 polling unit EC8A forms are cryptographically logged on the server. Dual OCR
              match confirms candidate scores. Legal counsel and field operations are on standby.
            </p>

            {/* Active Dispatch Feedback */}
            {activeDispatch && (
              <div 
                className="mt-3 pl-8 flex items-center gap-2 text-xs text-[#00F0FF] bg-[#00F0FF]/10 border border-[#00F0FF]/30 rounded-xl"
                style={{ padding: '10px 16px' }}
              >
                <Radio size={15} />
                <span>
                  Directive Dispatched: <strong>{activeDispatch.unitCallsign}</strong> • Comms active on {activeDispatch.radioFrequency}
                </span>
              </div>
            )}
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row gap-3 justify-end">
            <button
              type="button"
              onClick={() => setIsEvidenceOpen(true)}
              className="btn-command-ghost text-xs font-bold cursor-pointer transition-all hover:scale-[1.02]"
              style={{ padding: '12px 20px', borderRadius: '12px', minHeight: '44px' }}
            >
              View Full Evidence Dossier
            </button>

            <button
              type="button"
              onClick={() => setIsDispatchOpen(true)}
              className="btn-command-gold text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(245,183,43,0.3)] transition-all hover:scale-[1.02]"
              style={{ padding: '12px 22px', borderRadius: '12px', minHeight: '44px' }}
            >
              <Send size={15} />
              <span>
                {activeDispatch ? `Manage ${activeDispatch.unitCallsign}` : 'Dispatch Verification Team'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Tactical Radar Map */}
      <TacticalRadarMap
        activeDispatch={activeDispatch}
        selectedLga={selectedLga}
        onSelectLga={(lga) => {
          setSelectedLga(lga);
          setIsCollationOpen(true);
        }}
      />

      {/* Modals */}
      <IncidentTriageModal
        isOpen={isTriageOpen}
        onClose={() => setIsTriageOpen(false)}
        incidents={incidents}
        onUpdateIncident={handleUpdateIncident}
        onAddIncident={handleAddIncident}
        onOpenEvidence={() => {
          setIsTriageOpen(false);
          setIsEvidenceOpen(true);
        }}
      />

      <VerificationInspectorModal
        isOpen={isVerificationOpen}
        onClose={() => setIsVerificationOpen(false)}
        items={verificationQueue}
        onSignOff={handleSignOff}
      />

      <CollationAuditModal
        isOpen={isCollationOpen}
        onClose={() => setIsCollationOpen(false)}
        defaultLga={selectedLga}
      />

      <ExecutiveDispatchModal
        isOpen={isDispatchOpen}
        onClose={() => setIsDispatchOpen(false)}
        onConfirmDispatch={handleConfirmDispatch}
      />

      <ThreatLevelModal
        isOpen={isThreatModalOpen}
        onClose={() => setIsThreatModalOpen(false)}
        currentLevel={threatLevel}
        onSelectLevel={(lvl) => {
          setThreatLevel(lvl);
          showToast(`Operational Threat Posture set to ${lvl.toUpperCase()}`);
        }}
      />

      <ResultEvidenceModal
        isOpen={isEvidenceOpen}
        onClose={() => setIsEvidenceOpen(false)}
        evidence={SAMPLE_EVIDENCE}
      />
    </div>
  );
}
