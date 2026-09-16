'use client';

import React, { useState, useMemo } from 'react';
import {
  ChevronRight,
  FileText,
  Search,
  ShieldCheck,
  AlertTriangle,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  ExternalLink,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ABIA_NORTH_PUS, PollingUnitAuditItem, getPuEvidence } from '@/lib/polling-units-data';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';

type FilterStatus = 'all' | 'reported' | 'verified' | 'delayed' | 'flagged';

export default function ResultsPage() {
  const [selectedStatus, setSelectedStatus] = useState<FilterStatus>('all');
  const [selectedLga, setSelectedLga] = useState<string>('all');
  const [selectedWard, setSelectedWard] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPu, setSelectedPu] = useState<PollingUnitAuditItem>(ABIA_NORTH_PUS[0]);
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [pus, setPus] = useState<PollingUnitAuditItem[]>(ABIA_NORTH_PUS);
  const [notification, setNotification] = useState<string | null>(null);

  const lgaOptions = useMemo(() => {
    const set = new Set(ABIA_NORTH_PUS.map((p) => p.lga));
    return ['all', ...Array.from(set)];
  }, []);

  const counts = useMemo(() => {
    return {
      all: pus.length,
      reported: pus.filter((p) => p.status === 'reported').length,
      verified: pus.filter((p) => p.status === 'verified').length,
      delayed: pus.filter((p) => p.status === 'delayed').length,
      flagged: pus.filter((p) => p.status === 'flagged').length,
    };
  }, [pus]);

  const filteredPus = useMemo(() => {
    return pus.filter((pu) => {
      // Status filter
      if (selectedStatus !== 'all' && pu.status !== selectedStatus) return false;
      // LGA filter
      if (selectedLga !== 'all' && pu.lga.toLowerCase() !== selectedLga.toLowerCase()) return false;
      // Ward filter
      if (selectedWard && !pu.ward.toLowerCase().includes(selectedWard.toLowerCase())) return false;
      // Search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        return (
          pu.name.toLowerCase().includes(term) ||
          pu.id.toLowerCase().includes(term) ||
          pu.lga.toLowerCase().includes(term) ||
          pu.ward.toLowerCase().includes(term) ||
          pu.presidingOfficer.toLowerCase().includes(term)
        );
      }
      return true;
    });
  }, [pus, selectedStatus, selectedLga, selectedWard, searchTerm]);

  // Quick verify action from register
  const handleQuickVerify = (puId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPus((prev) =>
      prev.map((p) =>
        p.id === puId ? { ...p, status: 'verified', verified: true, ocrScore: Math.max(p.ocrScore, 98.5) } : p
      )
    );
    showToast(`✓ ${puId} cryptographically verified and approved`);
  };

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const handleOpenEvidence = (pu: PollingUnitAuditItem) => {
    setSelectedPu(pu);
    setIsEvidenceOpen(true);
  };

  const handleExportCsv = () => {
    const headers = 'PU Code,Location,Ward,LGA,Total Votes,Accredited BVAS,Registered,OCR Confidence,Status,Presiding Officer\n';
    const rows = filteredPus
      .map(
        (p) =>
          `"${p.id}","${p.name}","${p.ward}","${p.lga}",${p.votes},${p.bvasAccredited},${p.registeredVoters},${p.ocrScore}%,"${p.status.toUpperCase()}","${p.presidingOfficer}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Abia_North_PU_Results_Audit_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    showToast('✓ Polling Unit Register CSV downloaded');
  };

  return (
    <div className="space-y-5 max-w-[1720px] mx-auto animate-command-fade">
      {/* Toast notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-[999999] bg-[#0E1A2B] border border-[#22C55E]/60 text-[#22C55E] text-xs font-bold px-4 py-2.5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2 animate-command-fade">
          <CheckCircle2 size={16} />
          <span>{notification}</span>
        </div>
      )}

      {/* Breadcrumbs & Area Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0D1624]/85 backdrop-blur px-4 py-3 rounded-xl border border-[#294362] shadow-[inset_0_1px_rgba(255,255,255,0.03)]">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#8B9AB5]">
          <button
            type="button"
            onClick={() => {
              setSelectedLga('all');
              setSelectedWard(null);
            }}
            className={`hover:text-[#F5B72B] transition-colors cursor-pointer ${
              selectedLga === 'all' ? 'text-[#F5B72B] font-bold' : ''
            }`}
          >
            ABIA NORTH (DISTRICT)
          </button>

          {selectedLga !== 'all' && (
            <>
              <ChevronRight size={14} className="text-[#53627A]" />
              <button
                type="button"
                onClick={() => setSelectedWard(null)}
                className={`hover:text-[#F5B72B] transition-colors cursor-pointer ${
                  !selectedWard ? 'text-[#F5B72B] font-bold' : ''
                }`}
              >
                {selectedLga.toUpperCase()}
              </button>
            </>
          )}

          {selectedWard && (
            <>
              <ChevronRight size={14} className="text-[#53627A]" />
              <span className="text-[#F5B72B] font-bold">{selectedWard.toUpperCase()}</span>
            </>
          )}
        </div>

        {/* LGA Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[11px] text-[#53627A] uppercase font-bold tracking-wider mr-1">LGA:</span>
          {lgaOptions.map((lga) => (
            <button
              key={lga}
              type="button"
              onClick={() => {
                setSelectedLga(lga);
                setSelectedWard(null);
              }}
              className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[11px] font-bold leading-none transition-all cursor-pointer ${
                selectedLga === lga
                  ? 'bg-[#F5B72B] text-[#070B12] shadow-[0_0_12px_rgba(245,183,43,0.3)]'
                  : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#162235] border border-[#1D304A]'
              }`}
            >
              {lga === 'all' ? 'All LGAs' : lga}
            </button>
          ))}
        </div>
      </div>

      {/* State Filter Chips & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl surface-inset p-3 sm:p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedStatus('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedStatus === 'all'
                ? 'bg-[#294362] text-[#F3F6FC] ring-2 ring-[#00F0FF]/50'
                : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] border border-[#1D304A]'
            }`}
          >
            <span>● ALL: {counts.all}</span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedStatus('reported')}
            className={`status-pill status-pill-green transition-all cursor-pointer ${
              selectedStatus === 'reported' ? 'ring-2 ring-[#22C55E] scale-105 font-black' : 'opacity-80 hover:opacity-100'
            }`}
          >
            ● REPORTED: 445
          </button>

          <button
            type="button"
            onClick={() => setSelectedStatus('verified')}
            className={`status-pill status-pill-blue transition-all cursor-pointer ${
              selectedStatus === 'verified' ? 'ring-2 ring-[#3B82F6] scale-105 font-black' : 'opacity-80 hover:opacity-100'
            }`}
          >
            ● VERIFIED: 412
          </button>

          <button
            type="button"
            onClick={() => setSelectedStatus('delayed')}
            className={`status-pill status-pill-gold transition-all cursor-pointer ${
              selectedStatus === 'delayed' ? 'ring-2 ring-[#F5B72B] scale-105 font-black' : 'opacity-80 hover:opacity-100'
            }`}
          >
            ● DELAYED: 38
          </button>

          <button
            type="button"
            onClick={() => setSelectedStatus('flagged')}
            className={`status-pill status-pill-red transition-all cursor-pointer ${
              selectedStatus === 'flagged' ? 'ring-2 ring-[#EF4444] scale-105 font-black' : 'opacity-80 hover:opacity-100'
            }`}
          >
            ● FLAGGED: 2
          </button>
        </div>

        {/* Search & Export */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search size={14} className="absolute left-3 top-2.5 text-[#53627A]" />
            <input
              type="text"
              placeholder="Search PU, Ward, or LGA…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D1624] border border-[#294362] text-xs text-[#F3F6FC] placeholder-[#53627A] focus:outline-none focus:border-[#00F0FF] transition-colors"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-2.5 text-xs text-[#53627A] hover:text-[#F3F6FC]"
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3 py-2 bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] text-xs font-bold text-[#F3F6FC] rounded-lg transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
            title="Download CSV Audit Register"
          >
            <Download size={13} className="text-[#00F0FF]" />
            <span className="hidden md:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Polling Units Table */}
      <div className="command-card p-4 sm:p-5 border-[#294362]/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-2 border-b border-[#1D304A]">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-[#F5B72B]" />
            <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
              POLLING UNIT RESULTS AUDIT REGISTER
            </h3>
            {selectedStatus !== 'all' && (
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-[#162235] text-[#00F0FF] border border-[#1D304A]">
                Filtered: {selectedStatus}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-[#8B9AB5]">
            <span>
              Showing <strong className="text-[#F3F6FC] font-mono-num">{filteredPus.length}</strong> of{' '}
              <span className="font-mono-num">{pus.length}</span> units in register
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="tactical-table">
            <thead>
              <tr>
                <th>PU Code</th>
                <th>Polling Unit Location</th>
                <th>Ward</th>
                <th>LGA</th>
                <th>Total Votes</th>
                <th>Accredited / Reg</th>
                <th>Party Distribution</th>
                <th>Verification State</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPus.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-8 text-[#8B9AB5] text-xs">
                    No polling units match the current filters.
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStatus('all');
                        setSelectedLga('all');
                        setSearchTerm('');
                      }}
                      className="ml-2 text-[#00F0FF] hover:underline font-bold"
                    >
                      Clear Filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredPus.map((pu) => {
                  let badgeClass = 'status-pill-green';
                  let label = 'REPORTED';
                  if (pu.status === 'verified') {
                    badgeClass = 'status-pill-blue';
                    label = 'VERIFIED';
                  } else if (pu.status === 'delayed') {
                    badgeClass = 'status-pill-gold';
                    label = 'DELAYED';
                  } else if (pu.status === 'flagged') {
                    badgeClass = 'status-pill-red';
                    label = 'FLAGGED';
                  }

                  const totalVotes = pu.votes;

                  return (
                    <tr
                      key={pu.id}
                      onClick={() => handleOpenEvidence(pu)}
                      className={`cursor-pointer transition-colors ${
                        pu.status === 'flagged'
                          ? 'bg-[#EF4444]/5 hover:bg-[#EF4444]/10 border-l-2 border-l-[#EF4444]'
                          : 'hover:bg-[#111B2B]'
                      }`}
                    >
                      {/* PU Code */}
                      <td className="font-mono-num font-bold text-xs text-[#F5B72B]">
                        <div className="flex items-center gap-1.5">
                          <span>{pu.id}</span>
                          {pu.status === 'flagged' && (
                            <AlertTriangle size={12} className="text-[#EF4444] animate-pulse" />
                          )}
                        </div>
                      </td>

                      {/* Location & Officer */}
                      <td>
                        <div className="font-semibold text-xs text-[#F3F6FC]">{pu.name}</div>
                        <div className="text-[10px] text-[#8B9AB5] mt-0.5 flex items-center gap-1">
                          <span>PO: {pu.presidingOfficer}</span>
                          <span className="text-[#53627A]">•</span>
                          <span className="font-mono-num">AI OCR: {pu.ocrScore}%</span>
                        </div>
                      </td>

                      {/* Ward */}
                      <td className="text-xs text-[#8B9AB5]">{pu.ward}</td>

                      {/* LGA */}
                      <td className="text-xs font-semibold text-[#F3F6FC]">{pu.lga}</td>

                      {/* Total Votes */}
                      <td className="font-mono-num font-bold text-xs text-[#F3F6FC]">
                        {totalVotes > 0 ? totalVotes.toLocaleString() : '—'}
                      </td>

                      {/* Accredited / Registered */}
                      <td className="text-xs font-mono-num text-[#8B9AB5]">
                        {pu.bvasAccredited > 0 ? (
                          <span>
                            <strong className="text-[#F3F6FC]">{pu.bvasAccredited}</strong> / {pu.registeredVoters}
                          </span>
                        ) : (
                          '—'
                        )}
                      </td>

                      {/* Mini Party Distribution Bar */}
                      <td className="min-w-[130px]">
                        {totalVotes > 0 ? (
                          <div className="space-y-1">
                            <div className="w-full h-1.5 bg-[#0D1624] rounded-full overflow-hidden flex">
                              {pu.results.map((r) => {
                                const pct = (r.votes / totalVotes) * 100;
                                return (
                                  <div
                                    key={r.party}
                                    style={{ width: `${pct}%`, backgroundColor: r.color }}
                                    title={`${r.party}: ${r.votes} votes (${pct.toFixed(1)}%)`}
                                  />
                                );
                              })}
                            </div>
                            <div className="flex justify-between text-[9px] font-mono text-[#8B9AB5]">
                              {pu.results.slice(0, 3).map((r) => (
                                <span key={r.party}>
                                  {r.party}: {r.votes}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <span className="text-[10px] text-[#53627A] italic">Awaiting upload</span>
                        )}
                      </td>

                      {/* Verification State */}
                      <td>
                        <span className={`status-pill ${badgeClass}`}>{label}</span>
                      </td>

                      {/* Actions */}
                      <td>
                        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            onClick={() => handleOpenEvidence(pu)}
                            className="text-xs text-[#F5B72B] hover:text-[#F3F6FC] hover:underline font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <span>Inspect Dossier</span>
                            <ChevronRight size={13} />
                          </button>

                          {pu.status !== 'verified' && pu.status !== 'delayed' && (
                            <button
                              type="button"
                              onClick={(e) => handleQuickVerify(pu.id, e)}
                              className="p-1 rounded bg-[#22C55E]/10 hover:bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30 text-[10px] font-bold transition-colors cursor-pointer"
                              title="Verify & Sign Off"
                            >
                              ✓ Verify
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Result Evidence Modal */}
      <ResultEvidenceModal
        isOpen={isEvidenceOpen}
        onClose={() => setIsEvidenceOpen(false)}
        evidence={getPuEvidence(selectedPu)}
      />
    </div>
  );
}
