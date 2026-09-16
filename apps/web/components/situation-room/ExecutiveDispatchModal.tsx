'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import {
  Send,
  ShieldAlert,
  Car,
  Radio,
  UserCheck,
  Clock,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  Compass,
} from 'lucide-react';

export interface DispatchDetails {
  unitCallsign: string;
  unitType: string;
  leadOfficer: string;
  vehicle: string;
  radioFrequency: string;
  destination: string;
  etaMinutes: number;
  missionMandate: string;
  dispatchedAt: string;
}

interface ExecutiveDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmDispatch: (details: DispatchDetails) => void;
}

export const RAPID_UNITS = [
  {
    callsign: 'Unit Echo-4',
    type: 'Tactical & Legal Rapid Response',
    leadOfficer: 'Capt. E. Kalu (NBA Observer on-board)',
    vehicle: 'Toyota Hilux 4WD (Reg: AB-492-UMA)',
    frequency: 'VHF Ch. 4 (154.200 MHz Encrypted)',
    eta: 14,
  },
  {
    callsign: 'Unit Alpha-1',
    type: 'Mobile Forensic Audit Unit',
    leadOfficer: 'Engr. D. Okoro (Lead Systems Auditor)',
    vehicle: 'Ford Ranger 4x4 (Reg: AB-108-BND)',
    frequency: 'VHF Ch. 2 (152.800 MHz Encrypted)',
    eta: 18,
  },
  {
    callsign: 'Unit Bravo-2',
    type: 'Security Escort & Rapid Extraction',
    leadOfficer: 'Insp. M. Chibuzor (Inter-Agency Police Detachment)',
    vehicle: 'Armoured Toyota Land Cruiser (Reg: POL-992-AB)',
    frequency: 'VHF Ch. 1 (150.150 MHz Tactical)',
    eta: 22,
  },
];

export function ExecutiveDispatchModal({
  isOpen,
  onClose,
  onConfirmDispatch,
}: ExecutiveDispatchModalProps) {
  const [selectedCallsign, setSelectedCallsign] = useState('Unit Echo-4');
  const [destination, setDestination] = useState('Ohafia Ward 7 Collation Centre (Asaga/Ohafor)');
  const [missionMandate, setMissionMandate] = useState(
    'Physical EC8A Form Retabulation & Presiding Officer Deposition'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedUnit = RAPID_UNITS.find((u) => u.callsign === selectedCallsign) || RAPID_UNITS[0];

  const handleDispatch = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      onConfirmDispatch({
        unitCallsign: selectedUnit.callsign,
        unitType: selectedUnit.type,
        leadOfficer: selectedUnit.leadOfficer,
        vehicle: selectedUnit.vehicle,
        radioFrequency: selectedUnit.frequency,
        destination,
        etaMinutes: selectedUnit.eta,
        missionMandate,
        dispatchedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setIsSubmitting(false);
      onClose();
    }, 600);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-[#F5B72B]">
          <Send size={18} />
          <span>Executive Directive — Dispatch Rapid Response Unit</span>
        </div>
      }
      subtitle="Authorized field deployment of legal observers, technical auditors, and inter-agency security"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4">
        {/* Discrepancy Context Warning */}
        <div
          className="bg-[#F5B72B]/10 border border-[#F5B72B]/40 text-xs text-[#F3F6FC] flex items-start gap-3"
          style={{ padding: '16px 20px', borderRadius: '12px' }}
        >
          <AlertTriangle size={18} className="text-[#F5B72B] shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            Target Operation: <strong>Ohafia Ward 7 Collation Discrepancy (+282 votes / 5.84%)</strong>.
            Authorized under Campaign Operations Emergency Protocol Level 2.
          </div>
        </div>

        {/* Rapid Response Team Selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#8B9AB5] mb-2.5">
            Select Rapid Response Detachment
          </label>
          <div className="grid grid-cols-1 gap-3">
            {RAPID_UNITS.map((unit) => {
              const isSel = unit.callsign === selectedCallsign;
              return (
                <div
                  key={unit.callsign}
                  onClick={() => setSelectedCallsign(unit.callsign)}
                  className={`border transition-all cursor-pointer ${
                    isSel
                      ? 'bg-[#18263D] border-[#F5B72B] shadow-[0_0_15px_rgba(245,183,43,0.2)]'
                      : 'bg-[#111B2B] border-[#1D304A] hover:border-[#294362]'
                  }`}
                  style={{ padding: '16px 18px', borderRadius: '12px' }}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-[#F3F6FC] flex items-center gap-2">
                      <Car size={15} className={isSel ? 'text-[#F5B72B]' : 'text-[#8B9AB5]'} />
                      <span>{unit.callsign}</span>
                    </span>
                    <span
                      className="text-[10px] font-mono-num font-bold text-[#00E599]"
                      style={{
                        padding: '2px 8px',
                        borderRadius: '5px',
                        background: 'rgba(0, 229, 153, 0.1)',
                        border: '1px solid rgba(0, 229, 153, 0.25)',
                      }}
                    >
                      ETA ~{unit.eta} MINS
                    </span>
                  </div>

                  <div className="text-[11.5px] text-[#8B9AB5]">{unit.type}</div>

                  <div
                    className="border-t border-[#1D304A]/60 grid grid-cols-2 gap-2 text-[10.5px] text-[#8B9AB5]"
                    style={{ marginTop: '12px', paddingTop: '10px' }}
                  >
                    <div>Lead: <strong className="text-[#F3F6FC]">{unit.leadOfficer}</strong></div>
                    <div>Vehicle: <span className="text-[#F3F6FC]">{unit.vehicle}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission Parameters */}
        <div
          className="space-y-4 bg-[#0D1624] border border-[#1D304A] text-xs"
          style={{ padding: '20px 22px', borderRadius: '14px' }}
        >
          <div>
            <label className="block text-[11px] text-[#8B9AB5] mb-1.5">Target Collation Center</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-[#111B2B] border border-[#294362] rounded-lg px-3.5 py-2.5 text-xs text-[#F3F6FC] outline-none transition-colors focus:border-[#00F0FF]"
            />
          </div>

          <div>
            <label className="block text-[11px] text-[#8B9AB5] mb-1.5">Mission Mandate & Rules of Engagement</label>
            <select
              value={missionMandate}
              onChange={(e) => setMissionMandate(e.target.value)}
              className="w-full bg-[#111B2B] border border-[#294362] rounded-lg px-3.5 py-2.5 text-xs text-[#F3F6FC] outline-none transition-colors focus:border-[#00F0FF]"
            >
              <option value="Physical EC8A Form Retabulation & Presiding Officer Deposition">
                Physical EC8A Form Retabulation & Presiding Officer Deposition
              </option>
              <option value="Form EC40G Irregularity Protest Filing with Electoral Officer">
                Form EC40G Irregularity Protest Filing with Electoral Officer
              </option>
              <option value="Security Escort & Collation Perimeter Protection">
                Security Escort & Collation Perimeter Protection
              </option>
              <option value="Forensic BVAS Hardware Audit & Screen Video Record">
                Forensic BVAS Hardware Audit & Screen Video Record
              </option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1.5 text-[11px]">
            <div className="flex items-center gap-1.5 text-[#8B9AB5]">
              <Radio size={13} className="text-[#00F0FF]" />
              <span>Frequency:</span>
              <strong className="text-[#F3F6FC]">{selectedUnit.frequency}</strong>
            </div>
            <div className="flex items-center gap-1.5 text-[#8B9AB5]">
              <Clock size={13} className="text-[#F5B72B]" />
              <span>Est. Transit:</span>
              <strong className="text-[#F3F6FC] font-mono-num">{selectedUnit.eta} minutes</strong>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-3 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg bg-[#162235] hover:bg-[#1D304A] text-xs font-bold text-[#8B9AB5] hover:text-[#F3F6FC] cursor-pointer transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDispatch}
            disabled={isSubmitting}
            className="btn-command-gold text-xs px-5 py-2.5 flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(245,183,43,0.3)]"
          >
            <Send size={14} />
            <span>{isSubmitting ? 'Transmitting Deployment Order…' : 'Authorize Field Dispatch'}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
}
