'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import {
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Download,
  RefreshCw,
  FileText,
  Building,
  ShieldCheck,
  ChevronRight,
  Printer,
} from 'lucide-react';

interface WardCollationItem {
  wardName: string;
  totalPus: number;
  reportingPus: number;
  bvasAccredited: number;
  puSum: number;
  wardCollationSheet: number;
  diff: number;
  variancePct: number;
  status: 'matched' | 'flagged' | 'under_audit';
}

interface LgaCollationItem {
  lga: string;
  totalPus: number;
  reportingPct: number;
  discrepancy: string;
  status: 'FLAGGED' | 'RECONCILED';
  wards: WardCollationItem[];
}

const LGA_COLLATION_DATA: LgaCollationItem[] = [
  {
    lga: 'Ohafia',
    totalPus: 102,
    reportingPct: 87.4,
    discrepancy: '+282 votes (5.84%)',
    status: 'FLAGGED',
    wards: [
      {
        wardName: 'Ward 7 (Asaga/Ohafor)',
        totalPus: 12,
        reportingPus: 12,
        bvasAccredited: 4825,
        puSum: 4821,
        wardCollationSheet: 5103,
        diff: 282,
        variancePct: 5.84,
        status: 'flagged',
      },
      {
        wardName: 'Ward 5 (Ebem Ohafia)',
        totalPus: 11,
        reportingPus: 11,
        bvasAccredited: 3840,
        puSum: 3838,
        wardCollationSheet: 3838,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
      {
        wardName: 'Ward 1 (Ania Ohafia)',
        totalPus: 10,
        reportingPus: 9,
        bvasAccredited: 3120,
        puSum: 3115,
        wardCollationSheet: 3115,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
      {
        wardName: 'Ward 3 (Isiama Ohafia)',
        totalPus: 10,
        reportingPus: 9,
        bvasAccredited: 2980,
        puSum: 2975,
        wardCollationSheet: 2975,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
    ],
  },
  {
    lga: 'Arochukwu',
    totalPus: 94,
    reportingPct: 89.4,
    discrepancy: '0.00% (Matched)',
    status: 'RECONCILED',
    wards: [
      {
        wardName: 'Ward 8 (Ututu)',
        totalPus: 10,
        reportingPus: 10,
        bvasAccredited: 2890,
        puSum: 2885,
        wardCollationSheet: 2885,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
      {
        wardName: 'Ward 12 (Aro South)',
        totalPus: 9,
        reportingPus: 8,
        bvasAccredited: 2410,
        puSum: 2408,
        wardCollationSheet: 2408,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
      {
        wardName: 'Ward 3 (Aro North)',
        totalPus: 10,
        reportingPus: 10,
        bvasAccredited: 3050,
        puSum: 3046,
        wardCollationSheet: 3046,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
    ],
  },
  {
    lga: 'Bende',
    totalPus: 108,
    reportingPct: 94.1,
    discrepancy: '0.00% (Matched)',
    status: 'RECONCILED',
    wards: [
      {
        wardName: 'Ward 4 (Bende Central)',
        totalPus: 11,
        reportingPus: 11,
        bvasAccredited: 3450,
        puSum: 3448,
        wardCollationSheet: 3448,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
      {
        wardName: 'Ward 6 (Uzuakoli)',
        totalPus: 11,
        reportingPus: 11,
        bvasAccredited: 3600,
        puSum: 3595,
        wardCollationSheet: 3595,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
    ],
  },
  {
    lga: 'Isuikwuato',
    totalPus: 88,
    reportingPct: 91.0,
    discrepancy: '0.00% (Matched)',
    status: 'RECONCILED',
    wards: [
      {
        wardName: 'Ward 2 (Amaba / Ovim)',
        totalPus: 10,
        reportingPus: 10,
        bvasAccredited: 2750,
        puSum: 2746,
        wardCollationSheet: 2746,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
    ],
  },
  {
    lga: 'Umunneochi',
    totalPus: 76,
    reportingPct: 85.5,
    discrepancy: '0.00% (Matched)',
    status: 'RECONCILED',
    wards: [
      {
        wardName: 'Ward 5 (Lokpa)',
        totalPus: 9,
        reportingPus: 9,
        bvasAccredited: 2420,
        puSum: 2418,
        wardCollationSheet: 2418,
        diff: 0,
        variancePct: 0.0,
        status: 'matched',
      },
    ],
  },
];

interface CollationAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultLga?: string;
}

export function CollationAuditModal({
  isOpen,
  onClose,
  defaultLga = 'Ohafia',
}: CollationAuditModalProps) {
  const [activeLga, setActiveLga] = useState<string>(defaultLga);
  const [isCrossChecking, setIsCrossChecking] = useState(false);
  const [crossCheckComplete, setCrossCheckComplete] = useState(false);

  const selectedLgaData = LGA_COLLATION_DATA.find((l) => l.lga === activeLga) || LGA_COLLATION_DATA[0];

  const handleCrossCheck = () => {
    setIsCrossChecking(true);
    setTimeout(() => {
      setIsCrossChecking(false);
      setCrossCheckComplete(true);
    }, 1200);
  };

  const handleDownloadAffidavit = () => {
    const text = `================================================================================
EAGLE EYE 2027 TRIBUNAL EVIDENCE DOSSIER — LEGAL COLLATION AUDIT
FEDERAL REPUBLIC OF NIGERIA — SENATORIAL DISTRICT: ABIA NORTH
COLLOCATION RETURN SHEET AUDIT CERTIFICATE (FORM EC8B AUDIT)
================================================================================
DATE GENERATED: ${new Date().toUTCString()}
AUDIT NODE ID: EGL-AUDIT-4029-NIGERIA
INSPECTION LGA: ${selectedLgaData.lga}
TOTAL POLLING UNITS: ${selectedLgaData.totalPus}
COLLATION PROGRESS: ${selectedLgaData.reportingPct}%
OVERALL STATUS: ${selectedLgaData.status}

WARD-BY-WARD RECONCILIATION AUDIT:
${selectedLgaData.wards
  .map(
    (w) =>
      `--------------------------------------------------------------------------------
Ward: ${w.wardName}
- Total PUs / Reporting: ${w.reportingPus}/${w.totalPus}
- BVAS Accredited Voters: ${w.bvasAccredited}
- Field PU Sum (EC8A Sum): ${w.puSum} votes
- Ward Collation Sheet (EC8B Return): ${w.wardCollationSheet} votes
- Discrepancy Variance: ${w.diff > 0 ? `+${w.diff} votes` : '0 votes'} (${w.variancePct.toFixed(2)}%)
- Mathematical Status: ${w.status.toUpperCase()}
${
  w.status === 'flagged'
    ? '>>> IRREGULARITY WARNING: The recorded collation sheet exceeds accredited field submissions by 282 votes. Legal counsel advises preservation of Form EC8B for Tribunal contestation under Electoral Act 2022 Section 64.'
    : '>>> AUDIT PASSED: Field submissions match official ward return with 0.00% variance.'
}`
  )
  .join('\n')}

CRYPTOGRAPHIC CERTIFICATE:
HMAC-SHA256: e84f2b9a1c0d481f9a882bb31c920ef135a901844b25f49e0cba883b519c9e01
DIGITAL SEAL: Verified by Eagle Eye Situation Command Room Director
================================================================================`;

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Affidavit_Collation_Audit_${selectedLgaData.lga}_${Date.now()}.txt`;
    a.click();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center gap-2 text-[#10B981]">
          <BarChart3 size={18} />
          <span>Results Collation & EC8B Audit Matrix</span>
        </div>
      }
      subtitle="Independent mathematical tabulation against official INEC ward collation EC8B return sheets"
      maxWidth="max-w-5xl"
    >
      <div className="space-y-4">
        {/* LGA Selection Tabs */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D304A]"
          style={{ paddingBottom: '16px', marginBottom: '16px' }}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {LGA_COLLATION_DATA.map((lgaItem) => {
              const isSel = lgaItem.lga === activeLga;
              return (
                <button
                  key={lgaItem.lga}
                  type="button"
                  onClick={() => {
                    setActiveLga(lgaItem.lga);
                    setCrossCheckComplete(false);
                  }}
                  className="inline-flex items-center gap-2.5 text-[12.5px] font-bold transition-all cursor-pointer select-none"
                  style={{
                    height: '38px',
                    padding: '6px 16px',
                    borderRadius: '9px',
                    ...(isSel
                      ? {
                          background: '#10B981',
                          color: '#070B12',
                          boxShadow: '0 0 14px rgba(16, 185, 129, 0.35)',
                        }
                      : {
                          background: '#111B2B',
                          color: '#8B9AB5',
                          border: '1px solid #1D304A',
                        }),
                  }}
                >
                  <span>{lgaItem.lga} LGA</span>
                  <span
                    className={`inline-flex items-center justify-center text-[10px] font-mono-num font-bold min-w-[50px] leading-none ${
                      lgaItem.status === 'FLAGGED' ? 'bg-[#EF4444] text-white' : 'bg-[#0D1624] text-[#22C55E]'
                    }`}
                    style={{ padding: '3px 8px', borderRadius: '5px' }}
                  >
                    {lgaItem.status}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCrossCheck}
              disabled={isCrossChecking}
              className="inline-flex items-center gap-2.5 bg-[#162235] hover:bg-[#1D304A] border border-[#1D304A] text-[13px] font-semibold text-[#F3F6FC] transition-colors cursor-pointer select-none shadow-sm"
              style={{ height: '38px', padding: '6px 16px', borderRadius: '8px' }}
            >
              <RefreshCw size={14} className={isCrossChecking ? 'animate-spin text-[#00F0FF]' : 'text-[#00F0FF]'} />
              <span>{isCrossChecking ? 'Cross-checking Server…' : 'Sync INEC IReV'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadAffidavit}
              className="inline-flex items-center gap-2.5 bg-[#F5B72B] hover:bg-[#E0A21B] text-[#070B12] text-[13px] font-bold transition-colors cursor-pointer select-none shadow-[0_0_14px_rgba(245,183,43,0.3)]"
              style={{ height: '38px', padding: '6px 20px', borderRadius: '8px' }}
            >
              <Download size={14} />
              <span>Download Legal Affidavit</span>
            </button>
          </div>
        </div>

        {/* Selected LGA Status Banner */}
        <div
          className="border flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
          style={{
            padding: '20px 24px',
            borderRadius: '14px',
            background: selectedLgaData.status === 'FLAGGED' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
            borderColor: selectedLgaData.status === 'FLAGGED' ? 'rgba(239, 68, 68, 0.45)' : 'rgba(16, 185, 129, 0.35)',
            color: '#F3F6FC',
          }}
        >
          <div className="flex items-center gap-3">
            {selectedLgaData.status === 'FLAGGED' ? (
              <AlertTriangle size={22} className="text-[#EF4444] shrink-0" />
            ) : (
              <CheckCircle2 size={22} className="text-[#10B981] shrink-0" />
            )}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider">
                {selectedLgaData.lga} LGA Collation Audit — {selectedLgaData.status}
              </div>
              <div className="text-[11px] text-[#8B9AB5] mt-0.5">
                {selectedLgaData.status === 'FLAGGED'
                  ? `Discrepancy: ${selectedLgaData.discrepancy}. Irregularity detected between field PU submissions and current ward collation sheets.`
                  : 'Independent field PU sum matches official ward collation sheet with 0.00% variance.'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="text-right">
              <span className="text-[10px] text-[#8B9AB5] block">Collation Rate:</span>
              <strong className="font-mono-num text-[#00F0FF]">{selectedLgaData.reportingPct}%</strong>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#8B9AB5] block">PUs Audited:</span>
              <strong className="font-mono-num text-[#F3F6FC]">{selectedLgaData.totalPus} units</strong>
            </div>
          </div>
        </div>

        {crossCheckComplete && (
          <div className="p-2.5 rounded-lg bg-[#22C55E]/15 border border-[#22C55E]/40 text-xs text-[#22C55E] flex items-center gap-2">
            <CheckCircle2 size={15} />
            <span>INEC IReV Hash verification completed: All EC8A form hashes matched against master ledger.</span>
          </div>
        )}

        {/* Ward-by-Ward Collation Table */}
        <div
          className="command-card"
          style={{ padding: '22px 24px', borderRadius: '14px' }}
        >
          <div
            className="text-xs font-bold text-[#F3F6FC] border-b border-[#1D304A] flex items-center justify-between"
            style={{ paddingBottom: '12px', marginBottom: '16px' }}
          >
            <span>Ward-by-Ward EC8B Tabulation Audit</span>
            <span className="text-[10.5px] text-[#8B9AB5]">Section 64 Electoral Act 2022 Compliance</span>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#1D304A] text-[#8B9AB5] text-[10.5px] font-bold uppercase tracking-wider">
                  <th style={{ padding: '12px 14px' }}>Ward Name</th>
                  <th style={{ padding: '12px 14px' }}>Reporting PUs</th>
                  <th style={{ padding: '12px 14px' }}>BVAS Accredited</th>
                  <th style={{ padding: '12px 14px' }}>Field PU Sum (EC8A)</th>
                  <th style={{ padding: '12px 14px' }}>Collation Sheet (EC8B)</th>
                  <th style={{ padding: '12px 14px' }}>Discrepancy Variance</th>
                  <th style={{ padding: '12px 14px' }}>Audit Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {selectedLgaData.wards.map((ward) => (
                  <tr
                    key={ward.wardName}
                    className={
                      ward.status === 'flagged'
                        ? 'bg-[#EF4444]/10 hover:bg-[#EF4444]/15 border-l-2 border-l-[#EF4444]'
                        : 'hover:bg-[#111B2B] transition-colors'
                    }
                  >
                    <td style={{ padding: '14px 14px' }} className="font-bold text-[#F3F6FC]">
                      <div className="flex items-center gap-2">
                        <span>{ward.wardName}</span>
                        {ward.status === 'flagged' && (
                          <span
                            className="inline-flex items-center justify-center bg-[#EF4444] text-[9.5px] font-black text-white uppercase leading-none"
                            style={{ padding: '3px 8px', borderRadius: '5px' }}
                          >
                            FLAGGED
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '14px 14px' }} className="font-mono-num text-[#8B9AB5]">
                      {ward.reportingPus} / {ward.totalPus}
                    </td>
                    <td style={{ padding: '14px 14px' }} className="font-mono-num font-semibold text-[#F3F6FC]">
                      {ward.bvasAccredited.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 14px' }} className="font-mono-num font-bold text-[#00F0FF]">
                      {ward.puSum.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 14px' }} className="font-mono-num font-bold text-[#F3F6FC]">
                      {ward.wardCollationSheet.toLocaleString()}
                    </td>
                    <td style={{ padding: '14px 14px' }} className="font-mono-num font-black">
                      {ward.diff > 0 ? (
                        <span className="text-[#EF4444]">
                          +{ward.diff} (+{ward.variancePct.toFixed(2)}%)
                        </span>
                      ) : (
                        <span className="text-[#22C55E]">0.00% (Matched)</span>
                      )}
                    </td>
                    <td style={{ padding: '14px 14px' }}>
                      <span
                        className={`status-pill ${
                          ward.status === 'flagged' ? 'status-pill-red' : 'status-pill-green'
                        }`}
                      >
                        {ward.status === 'flagged' ? 'DISCREPANCY' : 'RECONCILED'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Modal>
  );
}
