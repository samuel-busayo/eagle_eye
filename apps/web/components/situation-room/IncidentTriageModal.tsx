'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin,
  User,
  PlusCircle,
  FileCheck,
  Send,
  Radio,
  ExternalLink,
} from 'lucide-react';
import { IncidentItem } from '@/lib/mock-data';

interface IncidentTriageModalProps {
  isOpen: boolean;
  onClose: () => void;
  incidents: IncidentItem[];
  onUpdateIncident: (id: string, updates: Partial<IncidentItem>) => void;
  onAddIncident: (newInc: IncidentItem) => void;
  onOpenEvidence: (puId?: string) => void;
}

export function IncidentTriageModal({
  isOpen,
  onClose,
  incidents,
  onUpdateIncident,
  onAddIncident,
  onOpenEvidence,
}: IncidentTriageModalProps) {
  const [selectedId, setSelectedId] = useState<string>(incidents[0]?.id || '');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [triageNote, setTriageNote] = useState('');

  // Form state for new incident
  const [newType, setNewType] = useState('Reconciliation flag');
  const [newLocation, setNewLocation] = useState('');
  const [newLga, setNewLga] = useState('Ohafia');
  const [newSeverity, setNewSeverity] = useState<'Critical' | 'Major' | 'Minor'>('Major');
  const [newDesc, setNewDesc] = useState('');

  const selectedIncident = incidents.find((i) => i.id === selectedId) || incidents[0];

  const filtered = incidents.filter((i) => {
    if (filterSeverity === 'all') return true;
    if (filterSeverity === 'Resolved') return i.status === 'Resolved';
    return i.severity === filterSeverity && i.status !== 'Resolved';
  });

  const handleStatusChange = (status: 'Open' | 'Investigating' | 'Resolved') => {
    if (!selectedIncident) return;
    onUpdateIncident(selectedIncident.id, { status });
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocation.trim() || !newDesc.trim()) return;

    const newInc: IncidentItem = {
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      type: newType,
      location: newLocation.trim(),
      lga: newLga,
      severity: newSeverity,
      status: 'Open',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      description: newDesc.trim(),
    };

    onAddIncident(newInc);
    setSelectedId(newInc.id);
    setIsAddingNew(false);
    setNewLocation('');
    setNewDesc('');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-[#EF4444]">
          <ShieldAlert size={18} />
          <span>Incident Triage & Operational Response Desk</span>
        </div>
      }
      subtitle="Inter-agency incident tracking, ground officer telemetry, and rapid escalation protocol"
      maxWidth="max-w-5xl"
    >
      <div className="space-y-4">
        {/* Filter bar & Actions */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D304A]"
          style={{ paddingBottom: '14px', marginBottom: '16px' }}
        >
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#8B9AB5] text-[11px] uppercase font-bold mr-1">Filter:</span>
            {['all', 'Critical', 'Major', 'Minor', 'Resolved'].map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setFilterSeverity(sev)}
                className="inline-flex items-center justify-center text-xs font-bold transition-all cursor-pointer select-none"
                style={{
                  height: '32px',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  ...(filterSeverity === sev
                    ? {
                        background: '#EF4444',
                        color: '#FFFFFF',
                        boxShadow: '0 0 10px rgba(239, 68, 68, 0.35)',
                      }
                    : {
                        background: '#111B2B',
                        color: '#8B9AB5',
                        border: '1px solid #1D304A',
                      }),
                }}
              >
                {sev}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsAddingNew(!isAddingNew)}
            className="bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] text-xs font-bold text-[#F3F6FC] transition-colors flex items-center gap-2 cursor-pointer select-none"
            style={{ height: '32px', padding: '6px 14px', borderRadius: '8px' }}
          >
            <PlusCircle size={14} className="text-[#00F0FF]" />
            <span>{isAddingNew ? 'View Triage List' : 'Log Field Incident'}</span>
          </button>
        </div>

        {/* New Incident Form */}
        {isAddingNew ? (
          <form onSubmit={handleAddSubmit} className="bg-[#111B2B] border border-[#1D304A] rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#1D304A] pb-2">
              <h4 className="text-xs font-bold text-[#F3F6FC] uppercase tracking-wider">
                Log New Field Operational Incident
              </h4>
              <span className="text-[10px] text-[#8B9AB5]">Direct Command Entry</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-[#8B9AB5] mb-1">Incident Type</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="w-full bg-[#0D1624] border border-[#294362] rounded-lg px-3.5 py-2.5 text-xs text-[#F3F6FC]"
                >
                  <option value="Reconciliation flag">Reconciliation flag</option>
                  <option value="Delayed submission">Delayed submission</option>
                  <option value="Low reporting">Low reporting</option>
                  <option value="Data mismatch">Data mismatch</option>
                  <option value="BVAS hardware fault">BVAS hardware fault</option>
                  <option value="Security disruption">Security disruption</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-[#8B9AB5] mb-1">LGA</label>
                <select
                  value={newLga}
                  onChange={(e) => setNewLga(e.target.value)}
                  className="w-full bg-[#0D1624] border border-[#294362] rounded-lg px-3.5 py-2.5 text-xs text-[#F3F6FC]"
                >
                  <option value="Ohafia">Ohafia</option>
                  <option value="Arochukwu">Arochukwu</option>
                  <option value="Bende">Bende</option>
                  <option value="Isuikwuato">Isuikwuato</option>
                  <option value="Umunneochi">Umunneochi</option>
                  <option value="Umuahia North">Umuahia North</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-[#8B9AB5] mb-1">Severity</label>
                <select
                  value={newSeverity}
                  onChange={(e) => setNewSeverity(e.target.value as any)}
                  className="w-full bg-[#0D1624] border border-[#294362] rounded-lg px-3.5 py-2.5 text-xs text-[#F3F6FC]"
                >
                  <option value="Critical">Critical</option>
                  <option value="Major">Major</option>
                  <option value="Minor">Minor</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] text-[#8B9AB5] mb-1">Location / Polling Unit / Ward</label>
              <input
                type="text"
                placeholder="e.g. PU-0105 • Ward 5 (Ebem Ohafia)"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full bg-[#0D1624] border border-[#294362] rounded-lg px-3.5 py-2.5 text-xs text-[#F3F6FC]"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] text-[#8B9AB5] mb-1">Description & Telemetry</label>
              <textarea
                rows={2}
                placeholder="Describe the discrepancy, packet transmission status, or observer notice..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full bg-[#0D1624] border border-[#294362] rounded-lg px-3.5 py-2.5 text-xs text-[#F3F6FC]"
                required
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#8B9AB5] hover:text-[#F3F6FC] transition-colors leading-normal"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] text-white text-[13px] font-bold transition-colors cursor-pointer leading-normal shadow-sm"
              >
                Log Incident to Triage
              </button>
            </div>
          </form>
        ) : (
          /* Split View: List on left, Dossier on right */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 min-h-[420px]">
            {/* Left list: 5 cols */}
            <div className="md:col-span-5 space-y-3 max-h-[500px] overflow-y-auto pr-1 custom-scrollbar">
              {filtered.map((inc) => {
                const isSel = inc.id === selectedIncident?.id;
                let sevColor = 'text-[#EF4444] border-[#EF4444]/40';
                if (inc.severity === 'Major') sevColor = 'text-[#F5B72B] border-[#F5B72B]/40';
                if (inc.severity === 'Minor') sevColor = 'text-[#3B82F6] border-[#3B82F6]/40';

                return (
                  <div
                    key={inc.id}
                    onClick={() => setSelectedId(inc.id)}
                    className={`border transition-all cursor-pointer ${
                      isSel
                        ? 'bg-[#18263D] border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.15)]'
                        : 'bg-[#111B2B] border-[#1D304A] hover:border-[#294362]'
                    }`}
                    style={{ padding: '14px 16px', borderRadius: '12px' }}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-[#F3F6FC]">{inc.type}</span>
                      <span
                        className={`inline-flex items-center justify-center font-mono text-[11px] uppercase font-black leading-none border ${sevColor}`}
                        style={{ padding: '6px 14px', borderRadius: '7px', minHeight: '28px' }}
                      >
                        {inc.severity}
                      </span>
                    </div>

                    <div className="text-[11.5px] text-[#8B9AB5]">
                      {inc.location} • {inc.lga}
                    </div>

                    <div
                      className="flex items-center justify-between border-t border-[#1D304A]/60 text-[10px]"
                      style={{ marginTop: '10px', paddingTop: '8px' }}
                    >
                      <span className="text-[#53627A] font-mono">{inc.time}</span>
                      <span
                        className={`font-semibold ${
                          inc.status === 'Resolved'
                            ? 'text-[#22C55E]'
                            : inc.status === 'Investigating'
                            ? 'text-[#F5B72B]'
                            : 'text-[#EF4444]'
                        }`}
                      >
                        ● {inc.status || 'Open'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Dossier: 7 cols */}
            {selectedIncident && (
              <div
                className="md:col-span-7 bg-[#111B2B] border border-[#1D304A] flex flex-col justify-between"
                style={{ padding: '22px 24px', borderRadius: '14px' }}
              >
                <div className="space-y-4">
                  <div
                    className="flex items-start justify-between border-b border-[#1D304A]"
                    style={{ paddingBottom: '12px' }}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-black text-[#F3F6FC]">{selectedIncident.type}</h4>
                        <span className="font-mono text-xs text-[#53627A]">{selectedIncident.id}</span>
                      </div>
                      <p className="text-xs text-[#8B9AB5] mt-0.5">
                        {selectedIncident.location} • {selectedIncident.lga}
                      </p>
                    </div>

                    <span
                      className={`status-pill ${
                        selectedIncident.status === 'Resolved'
                          ? 'status-pill-green'
                          : selectedIncident.severity === 'Critical'
                          ? 'status-pill-red'
                          : 'status-pill-gold'
                      }`}
                    >
                      {selectedIncident.status || 'Open'}
                    </span>
                  </div>

                  {/* Diagnostic Details */}
                  <div
                    className="bg-[#0D1624] border border-[#1D304A]"
                    style={{ padding: '16px 18px', borderRadius: '10px' }}
                  >
                    <div
                      className="text-[10.5px] font-bold uppercase tracking-wider text-[#8B9AB5]"
                      style={{ marginBottom: '8px' }}
                    >
                      Technical Discrepancy & Ground Telemetry
                    </div>
                    <p className="text-xs text-[#F3F6FC] leading-relaxed">
                      {selectedIncident.description ||
                        'Discrepancy identified between field agent physical return sheet and initial ward collation entry.'}
                    </p>
                  </div>

                  {/* Telemetry metadata */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div
                      className="bg-[#162235] border border-[#1D304A]"
                      style={{ padding: '12px 14px', borderRadius: '8px' }}
                    >
                      <span className="text-[10px] text-[#8B9AB5] block mb-1">Time Flagged:</span>
                      <span className="font-mono-num font-bold text-[#F3F6FC] text-[13px]">{selectedIncident.time}</span>
                    </div>
                    <div
                      className="bg-[#162235] border border-[#1D304A]"
                      style={{ padding: '12px 14px', borderRadius: '8px' }}
                    >
                      <span className="text-[10px] text-[#8B9AB5] block mb-1">Severity Tier:</span>
                      <span className="font-bold text-[#EF4444] text-[13px]">{selectedIncident.severity}</span>
                    </div>
                  </div>

                  {/* Action log note */}
                  <div>
                    <label className="block text-[11px] text-[#8B9AB5] mb-1.5">Triage Resolution Note</label>
                    <input
                      type="text"
                      placeholder="Add observer resolution or note..."
                      value={triageNote}
                      onChange={(e) => setTriageNote(e.target.value)}
                      className="w-full bg-[#0D1624] border border-[#294362] rounded px-3 py-1.5 text-xs text-[#F3F6FC]"
                    />
                  </div>
                </div>

                {/* Triage Decision Buttons */}
                <div className="mt-4 pt-3.5 border-t border-[#1D304A] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenEvidence(selectedIncident.puId)}
                    className="px-4 py-2.5 rounded-lg bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] text-[13px] font-semibold text-[#00F0FF] transition-colors flex items-center gap-2 cursor-pointer leading-normal shadow-sm"
                  >
                    <FileCheck size={14} />
                    <span>View Evidence Sheet</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleStatusChange('Investigating')}
                      className="px-4 py-2.5 rounded-lg bg-[#F5B72B]/15 hover:bg-[#F5B72B]/25 text-[#F5B72B] border border-[#F5B72B]/40 text-[13px] font-semibold transition-colors cursor-pointer leading-normal"
                    >
                      Mark Investigating
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStatusChange('Resolved')}
                      className="px-4 py-2.5 rounded-lg bg-[#22C55E]/15 hover:bg-[#22C55E]/25 text-[#22C55E] border border-[#22C55E]/40 text-[13px] font-semibold transition-colors cursor-pointer flex items-center gap-2 leading-normal shadow-sm"
                    >
                      <CheckCircle2 size={14} />
                      <span>Resolve Incident</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
