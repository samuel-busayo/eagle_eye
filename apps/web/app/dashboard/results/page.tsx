'use client';

import React, { useState } from 'react';
import { ChevronRight, FileText, Search, ShieldCheck, AlertTriangle } from 'lucide-react';
import { INITIAL_LGAS, INITIAL_TOP_WARDS, SAMPLE_EVIDENCE } from '@/lib/mock-data';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';

const MOCK_PUS = [
  { id: 'PU-0234', name: 'Community Primary School, Asaga II', ward: 'Ward 7', lga: 'Ohafia', status: 'flagged', votes: 264, verified: false },
  { id: 'PU-0187', name: 'Town Hall Bende Central', ward: 'Ward 4', lga: 'Bende', status: 'verified', votes: 312, verified: true },
  { id: 'PU-0142', name: 'Civic Centre Umuahia', ward: 'Ward 3', lga: 'Umuahia North', status: 'verified', votes: 198, verified: true },
  { id: 'PU-0098', name: 'Health Centre Arochukwu', ward: 'Ward 12', lga: 'Arochukwu', status: 'delayed', votes: 0, verified: false },
  { id: 'PU-0312', name: 'Village Square Amaba', ward: 'Ward 2', lga: 'Isuikwuato', status: 'reported', votes: 185, verified: true },
];

export default function ResultsPage() {
  const [drillLga, setDrillLga] = useState<string | null>(null);
  const [drillWard, setDrillWard] = useState<string | null>(null);
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPus = MOCK_PUS.filter((pu) =>
    pu.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pu.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pu.lga.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-5 max-w-[1720px] mx-auto animate-command-fade">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs font-semibold text-[#8B9AB5] bg-[#0D1624]/85 backdrop-blur px-4 py-3 rounded-xl border border-[#294362] shadow-[inset_0_1px_rgba(255,255,255,0.03)]">
        <button
          type="button"
          onClick={() => { setDrillLga(null); setDrillWard(null); }}
          className={`hover:text-[#F5B72B] cursor-pointer ${!drillLga ? 'text-[#F5B72B] font-bold' : ''}`}
        >
          ABIA NORTH (DISTRICT)
        </button>

        {drillLga && (
          <>
            <ChevronRight size={14} className="text-[#53627A]" />
            <button
              type="button"
              onClick={() => setDrillWard(null)}
              className={`hover:text-[#F5B72B] cursor-pointer ${drillLga && !drillWard ? 'text-[#F5B72B] font-bold' : ''}`}
            >
              {drillLga.toUpperCase()}
            </button>
          </>
        )}

        {drillWard && (
          <>
            <ChevronRight size={14} className="text-[#53627A]" />
            <span className="text-[#F5B72B] font-bold">{drillWard.toUpperCase()}</span>
          </>
        )}
      </div>

      {/* State Filter Chips */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl surface-inset p-3 sm:p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="status-pill status-pill-green">● REPORTED: 445</span>
          <span className="status-pill status-pill-blue">● VERIFIED: 412</span>
          <span className="status-pill status-pill-gold">● DELAYED: 38</span>
          <span className="status-pill status-pill-red">● FLAGGED: 2</span>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-2.5 text-[#53627A]" />
          <input
            type="text"
            placeholder="Search PU, Ward, or LGA…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D1624] border border-[#294362] text-xs text-[#F3F6FC] placeholder-[#53627A] focus:outline-none focus:border-[#00F0FF]"
          />
        </div>
      </div>

      {/* Polling Units Table */}
      <div className="command-card p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1D304A]">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-[#F5B72B]" />
            <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
              POLLING UNIT RESULTS AUDIT REGISTER
            </h3>
          </div>
          <span className="text-xs text-[#8B9AB5] font-mono-num">
            Showing {filteredPus.length} units
          </span>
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
                <th>Verification State</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPus.map((pu) => {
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

                return (
                  <tr
                    key={pu.id}
                    onClick={() => setIsEvidenceOpen(true)}
                    className="cursor-pointer hover:bg-[#111B2B]"
                  >
                    <td className="font-mono-num font-bold text-xs text-[#F5B72B]">
                      {pu.id}
                    </td>
                    <td className="font-semibold text-xs text-[#F3F6FC]">
                      {pu.name}
                    </td>
                    <td className="text-xs text-[#8B9AB5]">
                      {pu.ward}
                    </td>
                    <td className="text-xs text-[#8B9AB5]">
                      {pu.lga}
                    </td>
                    <td className="font-mono-num font-bold text-xs text-[#F3F6FC]">
                      {pu.votes > 0 ? pu.votes.toLocaleString() : '—'}
                    </td>
                    <td>
                      <span className={`status-pill ${badgeClass}`}>
                        {label}
                      </span>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsEvidenceOpen(true);
                        }}
                        className="text-xs text-[#F5B72B] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        Inspect Dossier →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Result Evidence Modal */}
      <ResultEvidenceModal
        isOpen={isEvidenceOpen}
        onClose={() => setIsEvidenceOpen(false)}
        evidence={SAMPLE_EVIDENCE}
      />
    </div>
  );
}
