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
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              POLLING UNIT DIRECTORY & SENSOR NETWORK
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            512 active field sensor nodes, device biometric status, and cryptographic transmission
            records.
          </p>
        </div>
      </div>

      <div className="command-card p-4">
        <div className="overflow-x-auto">
          <table className="tactical-table">
            <thead>
              <tr>
                <th>PU Code</th>
                <th>Polling Unit Venue</th>
                <th>Ward & LGA</th>
                <th>Assigned Field Agent</th>
                <th>Registered Voters</th>
                <th>Accredited</th>
                <th>Operational State</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {POLLING_UNITS_DATA.map((pu) => (
                <tr
                  key={pu.id}
                  onClick={() => setIsEvidenceOpen(true)}
                  className="cursor-pointer hover:bg-[#111B2B]"
                >
                  <td className="font-mono-num font-bold text-xs text-[#F5B72B]">{pu.id}</td>
                  <td className="font-semibold text-xs text-[#F3F6FC]">{pu.name}</td>
                  <td className="text-xs text-[#8B9AB5]">
                    {pu.ward}, {pu.lga}
                  </td>
                  <td className="text-xs text-[#F3F6FC]">{pu.agent}</td>
                  <td className="font-mono-num text-xs text-[#8B9AB5]">
                    {pu.registered.toLocaleString()}
                  </td>
                  <td className="font-mono-num text-xs font-bold text-[#F3F6FC]">
                    {pu.accredited.toLocaleString()}
                  </td>
                  <td>
                    <span
                      className={`status-pill ${pu.status === 'Verified' ? 'status-pill-green' : pu.status === 'Delayed' ? 'status-pill-gold' : 'status-pill-red'}`}
                    >
                      {pu.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEvidenceOpen(true);
                      }}
                      className="text-xs text-[#F5B72B] hover:underline font-semibold cursor-pointer"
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
