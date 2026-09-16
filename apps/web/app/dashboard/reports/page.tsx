'use client';

import React from 'react';
import { FileText, Download, Printer } from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    {
      title: 'Abia North Interim Collation Summary',
      date: 'Tue 11 Mar 2027 12:00 PM',
      size: '2.4 MB',
      type: 'PDF',
    },
    {
      title: 'Ohafia Ward 7 Discrepancy Evidence Dossier',
      date: 'Tue 11 Mar 2027 12:41 PM',
      size: '4.8 MB',
      type: 'PDF (Signed)',
    },
    {
      title: 'Field Agent Turnout & Check-In Log',
      date: 'Tue 11 Mar 2027 11:30 AM',
      size: '1.1 MB',
      type: 'CSV',
    },
    {
      title: 'Certified EC8A Photographic Evidence Archive',
      date: 'Tue 11 Mar 2027 12:30 PM',
      size: '142 MB',
      type: 'ZIP',
    },
  ];

  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex items-center justify-between border-l-4 border-l-[#F5B72B]">
        <div>
          <div className="flex items-center gap-2">
            <FileText size={20} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              EXECUTIVE REPORTS & LEGAL AUDIT EXPORTS
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Court-admissible forensic election audit packages, certified tabulation summaries, and
            incident dossiers.
          </p>
        </div>
      </div>

      <div className="command-card p-4">
        <div className="space-y-3">
          {reports.map((rep, idx) => (
            <div
              key={idx}
              className="p-3 rounded bg-[#111B2B] border border-[#1D304A] flex items-center justify-between hover:border-[#F5B72B]/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[#162235] text-[#F5B72B] flex items-center justify-center font-bold text-xs">
                  {rep.type.split(' ')[0]}
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F3F6FC]">{rep.title}</div>
                  <div className="text-[11px] text-[#8B9AB5]">
                    {rep.date} • {rep.size}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn-command-ghost flex items-center gap-1.5 text-xs cursor-pointer"
              >
                <Download size={13} />
                <span>Export</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
