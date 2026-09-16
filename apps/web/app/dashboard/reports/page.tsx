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
              <FileText size={24} className="text-[#F5B72B]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                EXECUTIVE REPORTS & LEGAL AUDIT EXPORTS
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
                Court-admissible forensic election audit packages, certified tabulation summaries, and incident dossiers.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="command-card rounded-2xl"
        style={{
          padding: '32px 36px',
          borderRadius: '18px',
          background: '#0C1420',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div className="flex flex-col gap-4">
          {reports.map((rep, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#080E1A] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:border-[#F5B72B]/50 transition-colors shadow-sm"
              style={{ padding: '22px 26px', borderRadius: '14px' }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="rounded-xl bg-[#162235] text-[#F5B72B] flex items-center justify-center font-bold text-xs shrink-0 border border-white/10 shadow-inner"
                  style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                >
                  {rep.type.split(' ')[0]}
                </div>
                <div>
                  <div className="text-sm sm:text-[14.5px] font-bold text-[#F3F6FC]">{rep.title}</div>
                  <div className="text-xs text-[#8A9BB8] mt-1">
                    {rep.date} • {rep.size}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn-command-ghost inline-flex items-center justify-center gap-2.5 rounded-lg text-xs sm:text-[13px] font-semibold leading-normal cursor-pointer self-start sm:self-auto shrink-0 shadow-sm"
                style={{ padding: '10px 22px', minHeight: '40px', borderRadius: '8px' }}
              >
                <Download size={15} />
                <span>Export Dossier</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
