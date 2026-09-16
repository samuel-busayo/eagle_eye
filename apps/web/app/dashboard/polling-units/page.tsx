'use client';

import React, { useState } from 'react';
import { Layers, MapPin, UserCheck, ShieldCheck } from 'lucide-react';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';

const POLLING_UNITS_DATA = [
  {
    id: 'PU-0234',
    name: 'Community Primary School, Asaga II',
    ward: 'Ward 7',
    lga: 'Ohafia',
    agent: 'Kalu Nnamdi',
    status: 'Flagged Discrepancy',
    registered: 650,
    accredited: 275,
  },
  {
    id: 'PU-0187',
    name: 'Town Hall Bende Central',
    ward: 'Ward 4',
    lga: 'Bende',
    agent: 'Emeka Nwosu',
    status: 'Verified',
    registered: 720,
    accredited: 320,
  },
  {
    id: 'PU-0142',
    name: 'Civic Centre Umuahia',
    ward: 'Ward 3',
    lga: 'Umuahia North',
    agent: 'Chinedu Eze',
    status: 'Verified',
    registered: 580,
    accredited: 210,
  },
  {
    id: 'PU-0098',
    name: 'Health Centre Arochukwu',
    ward: 'Ward 12',
    lga: 'Arochukwu',
    agent: 'Ifeanyi Okoro',
    status: 'Delayed',
    registered: 810,
    accredited: 0,
  },
  {
    id: 'PU-0312',
    name: 'Village Square Amaba',
    ward: 'Ward 2',
    lga: 'Isuikwuato',
    agent: 'Uche Chukwu',
    status: 'Verified',
    registered: 490,
    accredited: 190,
  },
];

export default function PollingUnitsPage() {
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);

  return (
    <div className="flex flex-col gap-8 sm:gap-9 max-w-[1920px] mx-auto animate-command-fade w-full min-w-0 pb-16">
      <div
        className="command-card rounded-2xl border-l-4 border-l-[#F5B72B] flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden select-none"
        style={{
          padding: '30px 36px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 24px rgba(245, 183, 43, 0.04)',
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-4 sm:gap-5">
            <div
              className="rounded-xl bg-[#F5B72B]/10 border border-[#F5B72B]/35 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '50px', height: '50px', borderRadius: '14px' }}
            >
              <Layers size={24} className="text-[#F5B72B]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                POLLING UNIT DIRECTORY & SENSOR NETWORK
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
                546 active field sensor nodes, device biometric status, and cryptographic transmission records.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="command-card select-none"
        style={{
          padding: '30px 34px',
          borderRadius: '18px',
          background: '#0C1420',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="border-b border-white/[0.08] text-[#8B9AB5] text-[10.5px] font-bold uppercase tracking-wider">
                <th style={{ padding: '14px 18px' }}>PU Code</th>
                <th style={{ padding: '14px 18px' }}>Polling Unit Venue</th>
                <th style={{ padding: '14px 18px' }}>Ward & LGA</th>
                <th style={{ padding: '14px 18px' }}>Assigned Field Agent</th>
                <th style={{ padding: '14px 18px' }}>Registered Voters</th>
                <th style={{ padding: '14px 18px' }}>Accredited</th>
                <th style={{ padding: '14px 18px' }}>Operational State</th>
                <th style={{ padding: '14px 18px' }}>Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {POLLING_UNITS_DATA.map((pu) => (
                <tr
                  key={pu.id}
                  onClick={() => setIsEvidenceOpen(true)}
                  className="cursor-pointer hover:bg-white/[0.04] transition-colors"
                >
                  <td style={{ padding: '16px 18px' }} className="font-mono-num font-bold text-xs text-[#F5B72B]">{pu.id}</td>
                  <td style={{ padding: '16px 18px' }} className="font-semibold text-xs text-[#F3F6FC]">{pu.name}</td>
                  <td style={{ padding: '16px 18px' }} className="text-xs text-[#8B9AB5]">
                    {pu.ward}, {pu.lga}
                  </td>
                  <td style={{ padding: '16px 18px' }} className="text-xs text-[#F3F6FC]">{pu.agent}</td>
                  <td style={{ padding: '16px 18px' }} className="font-mono-num text-xs text-[#8B9AB5]">
                    {pu.registered.toLocaleString()}
                  </td>
                  <td style={{ padding: '16px 18px' }} className="font-mono-num text-xs font-bold text-[#F3F6FC]">
                    {pu.accredited.toLocaleString()}
                  </td>
                  <td style={{ padding: '16px 18px' }}>
                    <span
                      className={`status-pill ${pu.status === 'Verified' ? 'status-pill-green' : pu.status === 'Delayed' ? 'status-pill-gold' : 'status-pill-red'}`}
                    >
                      {pu.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 18px' }}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEvidenceOpen(true);
                      }}
                      className="text-xs font-bold transition-colors cursor-pointer select-none inline-flex items-center gap-1.5"
                      style={{
                        height: '32px',
                        padding: '6px 14px',
                        borderRadius: '7px',
                        background: 'rgba(245, 183, 43, 0.12)',
                        border: '1px solid rgba(245, 183, 43, 0.35)',
                        color: '#F5B72B',
                      }}
                    >
                      Inspect PU →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ResultEvidenceModal isOpen={isEvidenceOpen} onClose={() => setIsEvidenceOpen(false)} />
    </div>
  );
}
