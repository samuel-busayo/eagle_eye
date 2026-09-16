'use client';

import React from 'react';
import { Modal } from '@/components/shared/Modal';
import { ShieldAlert, ShieldCheck, AlertOctagon, Check } from 'lucide-react';

export type ThreatLevel = 'level_1' | 'level_2' | 'level_3';

interface ThreatLevelModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLevel: ThreatLevel;
  onSelectLevel: (level: ThreatLevel) => void;
}

export function ThreatLevelModal({
  isOpen,
  onClose,
  currentLevel,
  onSelectLevel,
}: ThreatLevelModalProps) {
  const levels = [
    {
      id: 'level_1' as ThreatLevel,
      label: 'LEVEL 1 — ROUTINE VIGILANCE',
      pillClass: 'status-pill-green',
      borderClass: 'border-[#22C55E]/40',
      description: 'Standard election day collation. All field agents reporting normally with low variance (< 1.5%). Routine statistical monitoring active.',
      protocols: ['Standard hourly batch sync', 'Automatic OCR validation', 'Standard field agent rotation'],
    },
    {
      id: 'level_2' as ThreatLevel,
      label: 'LEVEL 2 — HIGH ALERT (ACTIVE)',
      pillClass: 'status-pill-gold',
      borderClass: 'border-[#F5B72B]/50',
      description: 'Contested polling units or ward discrepancies detected (> 2.5% variance). Rapid response units on 15-minute standby. Mandatory Director sign-off on contentious forms.',
      protocols: ['Real-time socket discrepancy broadcast', 'Priority verification queue', 'Rapid response unit warm standby', 'Cryptographic signature enforcement'],
    },
    {
      id: 'level_3' as ThreatLevel,
      label: 'LEVEL 3 — CRITICAL INTER-AGENCY LOCK',
      pillClass: 'status-pill-red',
      borderClass: 'border-[#EF4444]/60',
      description: 'Systemic over-reporting, violence, or collation disruption in multiple wards. Full legal team deployment. Immediate Form EC40G filing with INEC REC.',
      protocols: ['All rapid units deployed to contested collation centers', 'Legal injunction filings drafted', 'Biometric log forensic freeze', 'Inter-agency police escort active'],
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-[#F5B72B]">
          <ShieldAlert size={18} />
          <span>Operational Threat Posture & Escalation Protocols</span>
        </div>
      }
      subtitle="Abia North Situation Room Standard Operating Procedures (SOP)"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-3">
        <p className="text-xs text-[#8B9AB5]">
          Select the active threat tier to automatically adjust alert thresholds, field communication rules, and rapid response detachment readiness.
        </p>

        <div className="space-y-3.5">
          {levels.map((lvl) => {
            const isSel = currentLevel === lvl.id;
            return (
              <div
                key={lvl.id}
                onClick={() => {
                  onSelectLevel(lvl.id);
                  onClose();
                }}
                className={`border transition-all cursor-pointer ${
                  isSel
                    ? `bg-[#18263D] ${lvl.borderClass} shadow-[0_0_20px_rgba(0,0,0,0.4)]`
                    : 'bg-[#111B2B] border-[#1D304A] hover:border-[#294362]'
                }`}
                style={{ padding: '18px 20px', borderRadius: '14px' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`status-pill ${lvl.pillClass} font-black`}>{lvl.label}</span>
                  {isSel && (
                    <span
                      className="text-xs font-bold text-[#00F0FF] flex items-center gap-1.5"
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'rgba(0, 240, 255, 0.1)',
                        border: '1px solid rgba(0, 240, 255, 0.25)',
                      }}
                    >
                      <Check size={14} />
                      <span>Active SOP</span>
                    </span>
                  )}
                </div>

                <p className="text-[12.5px] text-[#F3F6FC] leading-relaxed mb-3">{lvl.description}</p>

                <div
                  className="border-t border-[#1D304A]/60 flex flex-wrap gap-2"
                  style={{ paddingTop: '12px' }}
                >
                  {lvl.protocols.map((p, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center bg-[#0D1624] text-[11px] text-[#8B9AB5] border border-[#1D304A] leading-normal"
                      style={{ padding: '4px 12px', borderRadius: '6px' }}
                    >
                      • {p}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
