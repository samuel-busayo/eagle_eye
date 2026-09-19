'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ChevronRight,
  ChevronLeft,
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
import {
  ABIA_NORTH_PUS,
  PollingUnitAuditItem,
  getPuEvidence,
  getAllAbiaNorthPUs,
  TOTAL_DISTRICT_POLLING_UNITS,
  TOTAL_DISTRICT_BALLOTS_TALLIED,
} from '@/lib/polling-units-data';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';

type FilterStatus = 'all' | 'reported' | 'verified' | 'delayed' | 'flagged';

function resolveLgaName(val: string | null): string {
  if (!val) return 'all';
  const clean = val.toLowerCase().replace('lga_', '');
  if (clean.includes('ohafia')) return 'Ohafia';
  if (clean.includes('bende')) return 'Bende';
  if (clean.includes('arochukwu')) return 'Arochukwu';
  if (clean.includes('isuikwuato')) return 'Isuikwuato';
  if (clean.includes('umunneochi')) return 'Umunneochi';
  return 'all';
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const urlLga = useMemo(() => {
    const raw =
      searchParams.get('lga') ||
      (searchParams.get('level') === 'lga' ? searchParams.get('id') : null) ||
      searchParams.get('id');
    return resolveLgaName(raw);
  }, [searchParams]);

  const [selectedStatus, setSelectedStatus] = useState<FilterStatus>('all');
  const [selectedLga, setSelectedLga] = useState<string>(urlLga);
  const [selectedWard, setSelectedWard] = useState<string | null>(searchParams.get('ward'));
  const [searchTerm, setSearchTerm] = useState('');
  const [pus, setPus] = useState<PollingUnitAuditItem[]>(() => getAllAbiaNorthPUs());
  const [selectedPu, setSelectedPu] = useState<PollingUnitAuditItem>(pus[0] || ABIA_NORTH_PUS[0]);
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Sync state if URL searchParams change
  useEffect(() => {
    if (urlLga !== 'all') {
      setSelectedLga(urlLga);
      setCurrentPage(1);
    }
    const wardParam = searchParams.get('ward');
    if (wardParam) {
      setSelectedWard(wardParam);
      setCurrentPage(1);
    }
  }, [urlLga, searchParams]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [jumpInput, setJumpInput] = useState('');

  const lgaOptions = useMemo(() => {
    return ['all', 'Ohafia', 'Bende', 'Arochukwu', 'Isuikwuato', 'Umunneochi'];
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

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredPus.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedPus = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredPus.slice(start, start + pageSize);
  }, [filteredPus, safePage, pageSize]);

  const paginationRange = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (safePage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (safePage >= totalPages - 3) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', safePage - 1, safePage, safePage + 1, '...', totalPages];
  }, [totalPages, safePage]);

  // Total votes & unit count per LGA for quick badges
  const lgaVoteTotals = useMemo(() => {
    const map: Record<string, { votes: number; units: number }> = {};
    pus.forEach((p) => {
      if (!map[p.lga]) map[p.lga] = { votes: 0, units: 0 };
      map[p.lga].votes += p.votes;
      map[p.lga].units += 1;
    });
    return map;
  }, [pus]);

  // Real-time aggregate collation statistics for the currently selected LGA (or District)
  const currentScopeStats = useMemo(() => {
    const scopePus = selectedLga === 'all' 
      ? pus 
      : pus.filter((p) => p.lga.toLowerCase() === selectedLga.toLowerCase());

    const totalVotes = scopePus.reduce((sum, p) => sum + p.votes, 0);
    const totalRegistered = scopePus.reduce((sum, p) => sum + p.registeredVoters, 0);
    const totalAccredited = scopePus.reduce((sum, p) => sum + p.bvasAccredited, 0);

    const partyMap: Record<string, { party: string; candidate: string; color: string; votes: number }> = {};
    scopePus.forEach((pu) => {
      pu.results.forEach((r) => {
        if (!partyMap[r.party]) {
          partyMap[r.party] = { party: r.party, candidate: r.candidate, color: r.color, votes: 0 };
        }
        partyMap[r.party].votes += r.votes;
      });
    });

    const partyTallies = Object.values(partyMap).sort((a, b) => b.votes - a.votes);
    const leader = partyTallies[0];
    const leaderPct = totalVotes > 0 && leader ? ((leader.votes / totalVotes) * 100).toFixed(1) : '0';

    const reportedCount = scopePus.filter((p) => p.status === 'reported' || p.status === 'verified').length;
    const reportingPct = scopePus.length > 0 ? ((reportedCount / scopePus.length) * 100).toFixed(1) : '100';

    return {
      scopeName: selectedLga === 'all' ? 'Abia North Senatorial District' : `${selectedLga} Local Government Area`,
      unitCount: scopePus.length,
      totalVotes,
      totalRegistered,
      totalAccredited,
      turnoutPct: totalRegistered > 0 ? ((totalVotes / totalRegistered) * 100).toFixed(1) : '0',
      leader,
      leaderPct,
      partyTallies,
      reportingPct,
    };
  }, [pus, selectedLga]);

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
    <div className="flex flex-col gap-8 sm:gap-9 max-w-[1920px] mx-auto pb-16 animate-command-fade">
      {/* Toast notification */}
      {notification && (
        <div 
          className="fixed bottom-6 right-6 z-[999999] bg-[#0E1A2B] border border-[#22C55E]/60 text-[#22C55E] text-xs font-bold rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2.5 animate-command-fade"
          style={{ padding: '12px 20px' }}
        >
          <CheckCircle2 size={16} />
          <span>{notification}</span>
        </div>
      )}

      {/* Top Command Banner */}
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
            <span className="pulse-dot-green" />
            <h2 className="text-xl font-black text-[#F3F6FC] tracking-wider uppercase">
              ABIA NORTH RESULTS AUDIT & COLLATION REGISTER
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8B9AB5] mt-2">
            Forensic polling unit tabulation, INEC Form EC8A verification, and multi-tier cryptographic audit trails.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <span 
            className="inline-flex items-center justify-center text-xs font-mono font-bold text-[#00E599] bg-[#00E599]/10 border border-[#00E599]/30 leading-normal"
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              minHeight: '44px',
            }}
          >
            ● 87.4% VERIFIED INGESTION
          </span>

          <button
            type="button"
            onClick={handleExportCsv}
            className="btn-command-gold text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(245,183,43,0.25)] transition-all hover:scale-[1.02]"
            style={{
              padding: '10px 20px',
              borderRadius: '10px',
              minHeight: '44px',
            }}
            title="Download CSV Audit Register"
          >
            <Download size={15} />
            <span>Export Official Register CSV</span>
          </button>
        </div>
      </div>

      {/* Breadcrumbs & Area Selector */}
      <div 
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 backdrop-blur shadow-lg border border-[#294362]/70"
        style={{
          padding: '20px 26px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(13, 22, 36, 0.95) 0%, rgba(9, 15, 26, 0.95) 100%)',
        }}
      >
        {/* Left: Interactive Breadcrumb Path */}
        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#8B9AB5] flex-wrap">
          <button
            type="button"
            onClick={() => {
              setSelectedLga('all');
              setSelectedWard(null);
              setCurrentPage(1);
              if (typeof window !== 'undefined') {
                window.history.replaceState(null, '', '/dashboard/results');
              }
            }}
            className={`transition-all cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs sm:text-[13px] font-mono font-bold tracking-wide ${
              selectedLga === 'all'
                ? 'bg-[#F5B72B]/15 text-[#F5B72B] border-[#F5B72B]/40 shadow-sm'
                : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] border-[#1D304A]'
            }`}
          >
            <span>ABIA NORTH (DISTRICT)</span>
          </button>

          {selectedLga !== 'all' && (
            <>
              <ChevronRight size={16} className="text-[#53627A] shrink-0" />
              <button
                type="button"
                onClick={() => setSelectedWard(null)}
                className={`transition-all cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs sm:text-[13px] font-mono font-bold tracking-wide ${
                  !selectedWard
                    ? 'bg-[#F5B72B]/15 text-[#F5B72B] border-[#F5B72B]/40 shadow-sm'
                    : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] border-[#1D304A]'
                }`}
              >
                <span>{selectedLga.toUpperCase()}</span>
              </button>
            </>
          )}

          {selectedWard && (
            <>
              <ChevronRight size={16} className="text-[#53627A] shrink-0" />
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]/40 text-xs sm:text-[13px] font-mono font-bold tracking-wide">
                {selectedWard.toUpperCase()}
              </span>
            </>
          )}
        </div>

        {/* Right: LGA Filter Pills with Live Vote Counts */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs">
          <span className="text-[11px] text-[#53627A] uppercase font-mono font-black tracking-wider mr-1.5">
            LGA:
          </span>
          {lgaOptions.map((lga) => {
            const isSelected = selectedLga === lga;
            const votes = lga === 'all' ? TOTAL_DISTRICT_BALLOTS_TALLIED : lgaVoteTotals[lga]?.votes ?? 0;
            const formattedVotes = votes >= 1000 ? `${(votes / 1000).toFixed(1)}k` : votes;

            return (
              <button
                key={lga}
                type="button"
                onClick={() => {
                  setSelectedLga(lga);
                  setSelectedWard(null);
                  setCurrentPage(1);
                  if (typeof window !== 'undefined') {
                    const newUrl = lga === 'all' ? '/dashboard/results' : `/dashboard/results?lga=${encodeURIComponent(lga)}`;
                    window.history.replaceState(null, '', newUrl);
                  }
                }}
                className={`inline-flex items-center gap-2 font-bold leading-normal transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#F5B72B] text-[#070B12] shadow-[0_0_16px_rgba(245,183,43,0.4)] font-black scale-[1.02]'
                    : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#162235] border border-[#1D304A]'
                }`}
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontSize: '12px',
                  minHeight: '38px',
                }}
              >
                <span>{lga === 'all' ? 'All LGAs' : lga}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                    isSelected ? 'bg-black/20 text-[#070B12] font-black' : 'bg-white/5 text-[#00E599]'
                  }`}
                >
                  {formattedVotes}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic LGA Live Tally & Collation Intelligence Banner */}
      <div
        className="command-card flex flex-col md:flex-row md:items-center justify-between gap-6 animate-command-fade"
        style={{
          padding: '24px 30px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, rgba(14, 23, 38, 0.98) 0%, rgba(9, 15, 26, 0.98) 100%)',
          borderLeft: '4px solid #F5B72B',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderRight: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 12px 32px -6px rgba(0,0,0,0.6)',
        }}
      >
        {/* Left: Scope title and large vote tally */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 lg:gap-8">
          <div>
            <div className="text-[11px] font-mono uppercase font-bold tracking-wider text-[#8B9AB5] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00E599] shadow-[0_0_8px_#00E599]" />
              <span>{currentScopeStats.scopeName}</span>
              <span className="text-[#53627A]">·</span>
              <span className="text-[#00F0FF]">LIVE COLLATION TALLY</span>
            </div>
            <div className="flex items-baseline gap-3 mt-1.5">
              <span className="text-3xl sm:text-4xl font-black font-mono-num text-[#F3F6FC] tracking-tight">
                {currentScopeStats.totalVotes.toLocaleString()}
              </span>
              <span className="text-xs text-[#00E599] font-mono font-black uppercase tracking-wider">
                Votes Tallied
              </span>
            </div>
            <div className="text-xs text-[#8B9AB5] mt-1 flex items-center gap-2">
              <span>{currentScopeStats.unitCount.toLocaleString()} Polling Units</span>
              <span className="text-[#53627A]">•</span>
              <span>{currentScopeStats.totalRegistered.toLocaleString()} registered voters ({currentScopeStats.turnoutPct}% turnout)</span>
            </div>
          </div>

          {/* Collation Transmission Progress */}
          <div className="border-l border-[#1D304A] pl-6 hidden sm:block">
            <div className="text-[10px] font-mono text-[#53627A] uppercase font-bold tracking-wider">
              Transmission Coverage
            </div>
            <div className="text-lg font-bold font-mono text-[#00F0FF] mt-0.5">
              {currentScopeStats.reportingPct}% Complete
            </div>
            <div className="text-[11px] text-[#8B9AB5] mt-0.5">
              All wards transmitting
            </div>
          </div>
        </div>

        {/* Right: Party Breakdown Bars in this LGA */}
        <div className="flex-1 max-w-md w-full">
          <div className="flex items-center justify-between text-xs mb-2 font-mono">
            <span className="text-[#8B9AB5] text-[11px]">
              Leading: <strong className="text-[#F3F6FC]">{currentScopeStats.leader?.party} ({currentScopeStats.leaderPct}%)</strong>
            </span>
            <span className="text-[#00E599] text-[11px] font-bold">
              {currentScopeStats.leader?.votes.toLocaleString()} votes
            </span>
          </div>

          {/* Multi-Party Stacked Bar */}
          <div className="w-full h-3 bg-[#0D1624] rounded-full overflow-hidden flex shadow-inner border border-[#1D304A]">
            {currentScopeStats.partyTallies.map((p) => {
              const pct = currentScopeStats.totalVotes > 0 ? (p.votes / currentScopeStats.totalVotes) * 100 : 0;
              return (
                <div
                  key={p.party}
                  style={{ width: `${pct}%`, backgroundColor: p.color }}
                  title={`${p.party}: ${p.votes.toLocaleString()} votes (${pct.toFixed(1)}%)`}
                  className="transition-all duration-300"
                />
              );
            })}
          </div>

          {/* Mini Legend */}
          <div className="flex items-center justify-between mt-2.5 text-[10px] font-mono text-[#8B9AB5]">
            {currentScopeStats.partyTallies.map((p) => {
              const pct = currentScopeStats.totalVotes > 0 ? ((p.votes / currentScopeStats.totalVotes) * 100).toFixed(1) : '0';
              return (
                <div key={p.party} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                  <span>
                    <strong className="text-[#F3F6FC]">{p.party}</strong>: {p.votes.toLocaleString()} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* State Filter Chips & Search Bar */}
      <div 
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0C1420] border border-[#1D304A] shadow-md"
        style={{ padding: '18px 24px' }}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSelectedStatus('all');
              setCurrentPage(1);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 leading-normal min-h-[40px] ${
              selectedStatus === 'all'
                ? 'bg-[#294362] text-[#F3F6FC] ring-2 ring-[#00F0FF]/60 shadow-md'
                : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] border border-[#1D304A]'
            }`}
          >
            <span>● ALL: {counts.all.toLocaleString()}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedStatus('reported');
              setCurrentPage(1);
            }}
            className={`status-pill status-pill-green transition-all cursor-pointer min-h-[40px] ${
              selectedStatus === 'reported' ? 'ring-2 ring-[#22C55E] scale-105 font-black' : 'opacity-85 hover:opacity-100'
            }`}
            style={{ padding: '8px 16px', fontSize: '11px' }}
          >
            ● REPORTED: {counts.reported.toLocaleString()}
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedStatus('verified');
              setCurrentPage(1);
            }}
            className={`status-pill status-pill-blue transition-all cursor-pointer min-h-[40px] ${
              selectedStatus === 'verified' ? 'ring-2 ring-[#3B82F6] scale-105 font-black' : 'opacity-85 hover:opacity-100'
            }`}
            style={{ padding: '8px 16px', fontSize: '11px' }}
          >
            ● VERIFIED: {counts.verified.toLocaleString()}
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedStatus('delayed');
              setCurrentPage(1);
            }}
            className={`status-pill status-pill-gold transition-all cursor-pointer min-h-[40px] ${
              selectedStatus === 'delayed' ? 'ring-2 ring-[#F5B72B] scale-105 font-black' : 'opacity-85 hover:opacity-100'
            }`}
            style={{ padding: '8px 16px', fontSize: '11px' }}
          >
            ● DELAYED: {counts.delayed.toLocaleString()}
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedStatus('flagged');
              setCurrentPage(1);
            }}
            className={`status-pill status-pill-red transition-all cursor-pointer min-h-[40px] ${
              selectedStatus === 'flagged' ? 'ring-2 ring-[#EF4444] scale-105 font-black' : 'opacity-85 hover:opacity-100'
            }`}
            style={{ padding: '8px 16px', fontSize: '11px' }}
          >
            ● FLAGGED: {counts.flagged.toLocaleString()}
          </button>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-3 text-[#53627A]" />
            <input
              type="text"
              placeholder="Search PU, Ward, or LGA…"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#0D1624] border border-[#294362] text-xs text-[#F3F6FC] placeholder-[#53627A] focus:outline-none focus:border-[#00F0FF] transition-colors min-h-[40px]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setCurrentPage(1);
                }}
                className="absolute right-3 top-2.5 text-xs text-[#53627A] hover:text-[#F3F6FC] cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Polling Units Table */}
      <div 
        className="command-card border-[#294362]/60 shadow-xl"
        style={{
          padding: '28px 32px',
          borderRadius: '18px',
          background: '#0C1420',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#1D304A]">
          <div className="flex items-center gap-2.5">
            <FileText size={18} className="text-[#F5B72B]" />
            <h3 className="section-title text-sm tracking-wider text-[#F3F6FC] font-black">
              POLLING UNIT RESULTS AUDIT REGISTER
            </h3>
            {selectedStatus !== 'all' && (
              <span 
                className="inline-flex items-center justify-center rounded-lg text-[11px] uppercase font-bold bg-[#162235] text-[#00F0FF] border border-[#1D304A] leading-normal"
                style={{ padding: '4px 12px' }}
              >
                Filtered: {selectedStatus}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-[#8B9AB5]">
            <span>
              Showing <strong className="text-[#F3F6FC] font-mono-num">{filteredPus.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filteredPus.length)}</strong> of{' '}
              <strong className="text-[#F3F6FC] font-mono-num">{filteredPus.length.toLocaleString()}</strong> units in register{' '}
              <span className="text-[#00F0FF] font-mono font-bold">(Page {safePage} of {totalPages})</span>
            </span>
          </div>
        </div>

        <div className="overflow-x-auto relative">
          <table className="tactical-table">
            <thead>
              <tr>
                <th className="sticky left-0 bg-[#0C1420] z-20 border-r border-[#1D304A]/70 shadow-[4px_0_10px_rgba(0,0,0,0.6)]">
                  PU Code
                </th>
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
                        setCurrentPage(1);
                      }}
                      className="ml-2 text-[#00F0FF] hover:underline font-bold"
                    >
                      Clear Filters
                    </button>
                  </td>
                </tr>
              ) : (
                paginatedPus.map((pu) => {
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
                      className={`cursor-pointer transition-colors group ${
                        pu.status === 'flagged'
                          ? 'bg-[#EF4444]/5 hover:bg-[#EF4444]/10 border-l-2 border-l-[#EF4444]'
                          : 'hover:bg-[#111B2B]'
                      }`}
                    >
                      {/* PU Code - Sticky left so it never disappears on horizontal scroll */}
                      <td 
                        className={`font-mono-num font-bold text-xs text-[#F5B72B] sticky left-0 z-10 border-r border-[#1D304A]/70 shadow-[4px_0_10px_rgba(0,0,0,0.6)] ${
                          pu.status === 'flagged' 
                            ? 'bg-[#151016]' 
                            : 'bg-[#0C1420] group-hover:bg-[#111B2B]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span>{pu.id}</span>
                          {pu.status === 'flagged' && (
                            <AlertTriangle size={12} className="text-[#EF4444] animate-pulse shrink-0" />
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
                      <td className="text-xs font-semibold text-[#F3F6FC]">
                        <div>{pu.lga}</div>
                        <div className="text-[10px] text-[#53627A] font-mono font-normal">LGA Area</div>
                      </td>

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

        {/* Luxury Pagination Controls Bar */}
        <div 
          className="mt-6 flex flex-col lg:flex-row items-center justify-between gap-4 pt-5 border-t border-[#1D304A]/80 select-none"
        >
          {/* Left: Summary and Page Size */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#8B9AB5]">
            <span>
              Showing <strong className="text-[#F3F6FC] font-mono-num">{filteredPus.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filteredPus.length)}</strong> of{' '}
              <strong className="text-[#F3F6FC] font-mono-num">{filteredPus.length.toLocaleString()}</strong> units
            </span>

            <div className="flex items-center gap-2 pl-3 border-l border-[#1D304A]">
              <span className="text-[11px] text-[#53627A] uppercase font-bold tracking-wider">Per page:</span>
              <div className="flex items-center gap-1">
                {[12, 24, 50].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setPageSize(size);
                      setCurrentPage(1);
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold transition-all cursor-pointer ${
                      pageSize === size
                        ? 'bg-[#F5B72B] text-[#070B12] shadow-sm font-black'
                        : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#162235] border border-[#1D304A]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Page Navigation Buttons and Jump Input */}
          <div className="flex flex-wrap items-center gap-2 justify-center">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                safePage <= 1
                  ? 'bg-[#0E1522]/50 text-[#404F69] border-[#1D304A]/40 cursor-not-allowed'
                  : 'bg-[#111B2B] text-[#F3F6FC] border-[#1D304A] hover:border-[#F5B72B]/50 hover:bg-[#162235] cursor-pointer'
              }`}
              style={{ minHeight: '36px' }}
            >
              <ChevronLeft size={14} />
              <span>Prev</span>
            </button>

            {/* Smart page numbers */}
            <div className="flex items-center gap-1 font-mono text-xs">
              {paginationRange.map((item, idx) => {
                if (typeof item === 'string') {
                  return (
                    <span key={`dots-${idx}`} className="px-1.5 text-[#53627A] font-bold">
                      …
                    </span>
                  );
                }
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCurrentPage(item)}
                    className={`min-w-[34px] h-[34px] px-2 rounded-lg flex items-center justify-center font-bold transition-all cursor-pointer ${
                      safePage === item
                        ? 'bg-[#F5B72B] text-[#070B12] shadow-[0_0_12px_rgba(245,183,43,0.35)] font-black'
                        : 'bg-[#111B2B] text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#162235] border border-[#1D304A]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                safePage >= totalPages
                  ? 'bg-[#0E1522]/50 text-[#404F69] border-[#1D304A]/40 cursor-not-allowed'
                  : 'bg-[#111B2B] text-[#F3F6FC] border-[#1D304A] hover:border-[#F5B72B]/50 hover:bg-[#162235] cursor-pointer'
              }`}
              style={{ minHeight: '36px' }}
            >
              <span>Next</span>
              <ChevronRight size={14} />
            </button>

            {/* Jump to page */}
            <div className="flex items-center gap-1.5 pl-3 border-l border-[#1D304A] text-xs text-[#8B9AB5]">
              <span className="text-[11px] text-[#53627A]">Go to:</span>
              <input
                type="number"
                min={1}
                max={totalPages}
                placeholder={String(safePage)}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const p = parseInt(jumpInput, 10);
                    if (!isNaN(p) && p >= 1 && p <= totalPages) {
                      setCurrentPage(p);
                      setJumpInput('');
                    }
                  }
                }}
                className="w-14 px-2 py-1 rounded bg-[#0D1624] border border-[#294362] text-xs font-mono text-[#F3F6FC] text-center focus:outline-none focus:border-[#00F0FF]"
                style={{ height: '34px' }}
              />
            </div>
          </div>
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

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[50vh] text-[#8B9AB5] font-mono text-sm">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-ping" />
            <span>Loading Results Collation Register...</span>
          </div>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
