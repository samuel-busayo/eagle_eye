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
    <div className="space-y-5 max-w-[1720px] mx-auto animate-command-fade">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-[999999] bg-[#0E1A2B] border border-[#00F0FF]/60 text-[#00F0FF] text-xs font-bold px-4 py-2.5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2 animate-command-fade">
          <Sparkles size={16} />
          <span>{notification}</span>
        </div>
      )}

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

        <div className="flex items-center gap-2.5">
          {/* Threat Level Badge (Clickable to switch) */}
          <button
            type="button"
            onClick={() => setIsThreatModalOpen(true)}
            className={`status-pill cursor-pointer transition-all hover:scale-105 ${
              threatLevel === 'level_3'
                ? 'status-pill-red'
                : threatLevel === 'level_2'
                ? 'status-pill-gold'
                : 'status-pill-green'
            }`}
            title="Click to view/change Operational Threat Level"
          >
            ● {threatLevel === 'level_3' ? 'LEVEL 3 CRITICAL LOCK' : threatLevel === 'level_2' ? 'LEVEL 2 HIGH ALERT' : 'LEVEL 1 ROUTINE'}
          </button>

          <span className="text-xs font-mono text-[#8B9AB5] bg-[#111B2B] px-2.5 py-1 rounded border border-[#1D304A]">
            OPS-SYNC #4029 • {currentTime}
          </span>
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
              <span
                onClick={() => setIsTriageOpen(true)}
                className={`status-pill ${
                  criticalCount > 0 ? 'status-pill-red' : 'status-pill-green'
                } cursor-pointer hover:opacity-90`}
              >
                {criticalCount > 0 ? `${criticalCount} Critical` : '0 Critical'}
              </span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-3">
              Active operational disputes, delayed transmissions, and logistics friction.
            </p>

            <div className="space-y-2">
              {incidents.slice(0, 4).map((inc) => (
                <div
                  key={inc.id}
                  onClick={() => setIsTriageOpen(true)}
                  className={`p-2.5 rounded bg-[#111B2B] border transition-colors cursor-pointer ${
                    inc.status === 'Resolved'
                      ? 'border-[#22C55E]/40 opacity-70'
                      : 'border-[#1D304A] hover:border-[#EF4444]/60'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#F3F6FC]">{inc.type}</span>
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        inc.status === 'Resolved'
                          ? 'text-[#22C55E]'
                          : inc.severity === 'Critical'
                          ? 'text-[#EF4444]'
                          : 'text-[#F5B72B]'
                      }`}
                    >
                      {inc.status === 'Resolved' ? 'RESOLVED' : inc.severity}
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
            onClick={() => setIsTriageOpen(true)}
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
              <span
                onClick={() => setIsVerificationOpen(true)}
                className={`status-pill ${
                  pendingVerificationCount > 0 ? 'status-pill-blue' : 'status-pill-green'
                } cursor-pointer hover:opacity-90`}
              >
                {pendingVerificationCount > 0 ? `${pendingVerificationCount} Pending` : 'All Verified'}
              </span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-3">
              Document AI dual OCR verification, agent cryptographic signatures, and biometric stamps.
            </p>

            <div className="space-y-2">
              {verificationQueue.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setIsVerificationOpen(true)}
                  className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] hover:border-[#3B82F6]/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#F3F6FC]">{item.name}</span>
                    <span
                      className={`font-semibold text-[11px] ${
                        item.status === 'verified' ? 'text-[#22C55E]' : 'text-[#3B82F6]'
                      }`}
                    >
                      {item.status === 'verified' ? 'VERIFIED' : `OCR: ${item.ocrScore}%`}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#8B9AB5] mt-1 truncate">{item.statusText}</div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsVerificationOpen(true)}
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
              <span
                onClick={() => setIsCollationOpen(true)}
                className="status-pill status-pill-green cursor-pointer hover:opacity-90"
              >
                87.4% Collation
              </span>
            </div>

            <p className="text-xs text-[#8B9AB5] mb-3">
              Independent tabulation against official INEC ward collation EC8B return sheets.
            </p>

            <div className="space-y-2">
              <div
                onClick={() => {
                  setSelectedLga('Ohafia');
                  setIsCollationOpen(true);
                }}
                className="p-2.5 rounded bg-[#111B2B] border border-[#EF4444]/40 hover:border-[#EF4444] transition-colors cursor-pointer flex justify-between items-center"
              >
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC]">Ohafia LGA Collation</div>
                  <div className="text-[10px] text-[#EF4444]">Discrepancy: +282 votes (5.84%)</div>
                </div>
                <span className="status-pill status-pill-red text-[10px]">Flagged</span>
              </div>

              <div
                onClick={() => {
                  setSelectedLga('Arochukwu');
                  setIsCollationOpen(true);
                }}
                className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] hover:border-[#10B981]/60 transition-colors cursor-pointer flex justify-between items-center"
              >
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC]">Arochukwu LGA Collation</div>
                  <div className="text-[10px] text-[#22C55E]">Variance: 0.00% (Matched)</div>
                </div>
                <span className="status-pill status-pill-green text-[10px]">Reconciled</span>
              </div>

              <div
                onClick={() => {
                  setSelectedLga('Bende');
                  setIsCollationOpen(true);
                }}
                className="p-2.5 rounded bg-[#111B2B] border border-[#1D304A] hover:border-[#10B981]/60 transition-colors cursor-pointer flex justify-between items-center"
              >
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
            onClick={() => setIsCollationOpen(true)}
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

          {activeDispatch ? (
            <span className="status-pill status-pill-blue flex items-center gap-1.5">
              <Car size={13} className="animate-bounce" />
              <span>{activeDispatch.unitCallsign} EN ROUTE (ETA {activeDispatch.etaMinutes}m)</span>
            </span>
          ) : (
            <span className="status-pill status-pill-gold animate-pulse">DIRECTOR ACTION REQUIRED</span>
          )}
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

            {/* Active Dispatch Feedback */}
            {activeDispatch && (
              <div className="mt-2 pl-7 flex items-center gap-2 text-xs text-[#00F0FF]">
                <Radio size={13} />
                <span>
                  Directive Dispatched: <strong>{activeDispatch.unitCallsign}</strong> • Comms active on {activeDispatch.radioFrequency}
                </span>
              </div>
            )}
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
              onClick={() => setIsDispatchOpen(true)}
              className="btn-command-gold text-xs px-4 py-2 flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(245,183,43,0.3)]"
            >
              <Send size={13} />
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
