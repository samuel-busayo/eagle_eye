'use client';

import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, Filter, CheckCircle2 } from 'lucide-react';
import { INITIAL_INCIDENTS } from '@/lib/mock-data';
import { Badge } from '@/components/shared/Badge';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';

export default function IncidentsPage() {
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  const filtered = INITIAL_INCIDENTS.filter((inc) =>
    filterSeverity === 'all' ? true : inc.severity.toLowerCase() === filterSeverity.toLowerCase()
  );

  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      {/* Header Banner */}
      <div className="command-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 border-l-[#EF4444]">
        <div>
          <div className="flex items-center gap-2">
            <ShieldAlert size={20} className="text-[#EF4444]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              ACTIVE INCIDENTS & DISCREPANCY REGISTER
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Real-time tracking of transmission bottlenecks, ballot variances, and collation
            challenges.
          </p>
        </div>

        {/* Severity Filter */}
        <div className="flex items-center gap-1.5 bg-[#111B2B] p-1 rounded border border-[#1D304A]">
          {['all', 'critical', 'major', 'minor'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilterSeverity(s)}
              className={`px-2.5 py-1 rounded text-[11px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                filterSeverity === s
                  ? 'bg-[#162235] text-[#F5B72B] border border-[#1D304A]'
                  : 'text-[#8B9AB5] hover:text-[#F3F6FC]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Incidents Table */}
      <div className="command-card p-4">
        <div className="overflow-x-auto">
          <table className="tactical-table">
            <thead>
              <tr>
                <th>Incident ID</th>
                <th>Classification</th>
                <th>Location Details</th>
                <th>LGA</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Logged Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inc) => (
                <tr
                  key={inc.id}
                  onClick={() => setIsEvidenceOpen(true)}
                  className="cursor-pointer hover:bg-[#111B2B]"
                >
                  <td className="font-mono-num font-bold text-xs text-[#F5B72B]">{inc.id}</td>
                  <td className="font-semibold text-xs text-[#F3F6FC]">{inc.type}</td>
                  <td className="text-xs text-[#8B9AB5]">
                    {inc.location} — {inc.description}
                  </td>
                  <td className="text-xs text-[#8B9AB5]">{inc.lga}</td>
                  <td>
                    <Badge
                      variant={
                        inc.severity === 'Critical'
                          ? 'critical'
                          : inc.severity === 'Major'
                            ? 'major'
                            : 'minor'
                      }
                    />
                  </td>
                  <td>
                    <Badge
                      variant={
                        inc.status === 'Open'
                          ? 'open'
                          : inc.status === 'Investigating'
                            ? 'investigating'
                            : 'monitoring'
                      }
                    />
                  </td>
                  <td className="font-mono-num text-[11px] text-[#53627A]">{inc.time}</td>
                  <td>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEvidenceOpen(true);
                      }}
                      className="text-xs text-[#F5B72B] hover:underline font-semibold cursor-pointer"
                    >
                      Investigate →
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
