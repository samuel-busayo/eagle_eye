'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Brain,
  Cpu,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  AlertCircle,
  ShieldCheck,
  RefreshCw,
  FileText,
  Target,
  Sparkles,
  MapPin,
  ChevronRight,
  Zap,
  Layers,
  ArrowUpRight,
  Search,
  CheckCircle2,
  Lock,
  Radio,
} from 'lucide-react';
import { fetchSummary, fetchWards } from '@/lib/api';
import { AnimatedNumber } from '@/components/shared/AnimatedNumber';
import { ResultEvidenceModal } from '@/components/results/ResultEvidenceModal';
import { SAMPLE_EVIDENCE } from '@/lib/mock-data';

interface AnomalyItem {
  id: string;
  lga: string;
  ward: string;
  pu?: string;
  type: 'critical' | 'warning' | 'verified';
  title: string;
  variance: string;
  detail: string;
  status: string;
}

export default function IntelligencePage() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeSignalFilter, setActiveSignalFilter] = useState<'all' | 'critical' | 'warning' | 'verified'>('all');
  const [selectedEvidence, setSelectedEvidence] = useState(SAMPLE_EVIDENCE);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);

  // Live data states
  const [summaryData, setSummaryData] = useState<any>(null);
  const [wardsData, setWardsData] = useState<any[]>([]);

  const loadData = useCallback(async () => {
    try {
      const [sum, w] = await Promise.all([fetchSummary('district'), fetchWards()]);
      if (sum) setSummaryData(sum);
      if (w?.wards) setWardsData(w.wards);
    } catch {
      // Fallback gracefully
    }
  }, []);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 6000);
    return () => clearInterval(interval);
  }, [loadData]);

  const handleRecompute = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      loadData();
      setIsRefreshing(false);
    }, 900);
  };

  // Compute live intelligence values
  const reportingPct = summaryData?.reportingPct ?? 68.4;
  const reportingPUs = summaryData?.reportingPUs ?? 374;
  const totalPUs = summaryData?.totalPUs ?? 546;
  const totalVotes = summaryData?.totalVotes ?? 175176;

  const tallies = summaryData?.tallies || [
    { party: { short_code: 'APC', name: 'All Progressives Congress', color_hex: '#16a34a' }, percentage: 48.2, votes: 84434 },
    { party: { short_code: 'PDP', name: 'Peoples Democratic Party', color_hex: '#dc2626' }, percentage: 40.1, votes: 70245 },
    { party: { short_code: 'LP', name: 'Labour Party', color_hex: '#0d9488' }, percentage: 8.5, votes: 14889 },
    { party: { short_code: 'NNPP', name: 'New Nigeria Peoples Party', color_hex: '#7c3aed' }, percentage: 3.2, votes: 5608 },
  ];

  const leader = tallies[0] || tallies[0];
  const runnerUp = tallies[1] || tallies[1];
  const marginVotes = Math.max(0, (leader?.votes || 0) - (runnerUp?.votes || 0));

  const anomalySignals: AnomalyItem[] = [
    {
      id: 'ano-1',
      lga: 'Ohafia',
      ward: 'Ward 7 (Ebem)',
      pu: 'PU-0234',
      type: 'critical',
      title: 'Tally Discrepancy & Over-Voting Risk',
      variance: '+5.84% variance detected',
      detail: 'Accredited BVAS total (320) does not match total ballots in collation envelope (339). Document AI flagged manual alteration on EC8A.',
      status: 'Under Investigation',
    },
    {
      id: 'ano-2',
      lga: 'Arochukwu',
      ward: 'Ward 12 (Abam)',
      type: 'warning',
      title: 'Transmission Network Black Spot',
      variance: 'Collation delayed 48m',
      detail: 'Cellular uplink degraded across 4 polling units. Ground observers utilizing satellite burst transceivers for ballot hash upload.',
      status: 'Observer Dispatched',
    },
    {
      id: 'ano-3',
      lga: 'Umunneochi',
      ward: 'Ward 3 (Isuochi)',
      type: 'warning',
      title: 'Turnout Velocity Anomaly',
      variance: '-7.2% below baseline',
      detail: 'Voter queues cleared earlier than projected. Potential voter intimidation reported in adjacent border polling units.',
      status: 'Security Alert Sent',
    },
    {
      id: 'ano-4',
      lga: 'Bende',
      ward: 'Ward 3 (Item)',
      type: 'verified',
      title: 'Accreditation Hash Strict Match',
      variance: '100% Cryptographic Match',
      detail: 'EC8A PU sheet, BVAS biometric log, and Document AI OCR cross-check verified with zero statistical variance.',
      status: 'Audited & Signed',
    },
    {
      id: 'ano-5',
      lga: 'Isuikwuato',
      ward: 'Ward 10 (Uturu)',
      type: 'verified',
      title: 'Collation Transit Checkpoint Cleared',
      variance: 'On Schedule (Velocity 98%)',
      detail: 'Ward collation officer escorted by joint security patrol. All ballot boxes sealed with tamper-evident serial QR tags.',
      status: 'Audited & Signed',
    },
    {
      id: 'ano-6',
      lga: 'Ohafia',
      ward: 'Ward 2 (Ania)',
      type: 'critical',
      title: 'Late Collation Form Alteration Flag',
      variance: 'Signature mismatch on EC8B',
      detail: 'Supervising collation officer signature variance flagged by automated neural signature comparison.',
      status: 'Escalated to Director',
    },
  ];

  const filteredSignals = anomalySignals.filter((item) => {
    if (activeSignalFilter === 'all') return true;
    return item.type === activeSignalFilter;
  });

  const strategicRecommendations = [
    {
      priority: 'CRITICAL',
      color: '#FF4D6D',
      title: 'Station Senior Legal Observers at Ohafia LGA Collation Hub',
      desc: 'Given the 5.84% discrepancy in Ward 7 and signature mismatch in Ward 2, dispatch senior election counsel to observe final tally signoff.',
      action: 'Dispatch Counsel',
    },
    {
      priority: 'HIGH',
      color: '#F5B72B',
      title: 'Deploy Satellite Uplink Relay to Arochukwu Ward 12',
      desc: 'Establish alternative data bridge for the remaining 4 delayed polling units before the collation deadline cutoff.',
      action: 'Activate Relay',
    },
    {
      priority: 'TACTICAL',
      color: '#00F0FF',
      title: 'Execute Targeted Voter Mobilization in Umunneochi Swing Wards',
      desc: 'Activate local canvassing reserves in Isuochi to counter the 7.2% below-baseline turnout deficit.',
      action: 'Surge Canvassers',
    },
  ];

  return (
    <div className="flex flex-col gap-8 sm:gap-9 max-w-[1920px] mx-auto animate-command-fade w-full min-w-0 pb-16">
      {/* ── Top Command Banner ── */}
      <div
        className="command-card rounded-2xl border-l-4 border-l-[#F5B72B] flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
        style={{
          padding: '30px 36px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 24px rgba(245, 183, 43, 0.04)',
        }}
      >
        {/* Ambient glow accent */}
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(245,183,43,0.06) 0%, transparent 70%)' }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-4 sm:gap-5">
            <div
              className="rounded-xl bg-[#F5B72B]/10 border border-[#F5B72B]/35 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '50px', height: '50px', borderRadius: '14px' }}
            >
              <Brain size={24} className="text-[#F5B72B]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                CAMPAIGN INTELLIGENCE SYNTHESIS & PREDICTIVE RADAR
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
                Real-time predictive turnout models, automated anomaly detection, and tactical decision advisory for Abia North.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={handleRecompute}
            disabled={isRefreshing}
            className="inline-flex items-center justify-center bg-[#0C1420] hover:bg-[#111C2E] border border-white/15 hover:border-[#F5B72B]/60 text-[#EEF2FA] hover:text-white transition-all cursor-pointer shadow-md select-none"
            style={{
              padding: '12px 28px',
              minHeight: '46px',
              borderRadius: '10px',
              gap: '12px',
              fontSize: '13.5px',
              fontWeight: 600,
              lineHeight: 1.4,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.06)',
            }}
          >
            <RefreshCw size={15} className={`text-[#F5B72B] shrink-0 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span className="whitespace-nowrap">{isRefreshing ? 'Computing Models...' : 'Re-calculate Models'}</span>
          </button>
          <Link
            href="/dashboard/campaign"
            className="inline-flex items-center justify-center bg-[#00F0FF]/10 hover:bg-[#00F0FF]/20 border border-[#00F0FF]/35 hover:border-[#00F0FF]/60 text-[#00F0FF] transition-all cursor-pointer shadow-md select-none"
            style={{
              padding: '12px 22px',
              minHeight: '46px',
              borderRadius: '10px',
              gap: '10px',
              fontSize: '13px',
              fontWeight: 700,
              lineHeight: 1.4,
            }}
          >
            <Radio size={15} className="shrink-0 text-[#00F0FF]" />
            <span className="whitespace-nowrap">Campaign & Sentiment →</span>
          </Link>
          <span
            className="status-pill status-pill-gold inline-flex items-center justify-center shrink-0 select-none"
            style={{
              padding: '12px 24px',
              minHeight: '46px',
              borderRadius: '10px',
              gap: '10px',
              fontSize: '12.5px',
              fontWeight: 700,
              lineHeight: 1.4,
              letterSpacing: '0.04em',
            }}
          >
            <Cpu size={15} className="shrink-0 text-[#F5B72B]" />
            <span className="whitespace-nowrap">AI MODEL v3.4 ACTIVE</span>
          </span>
        </div>
      </div>

      {/* ── Row 1: Executive Situation Brief & Win Probability Models ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
        {/* Executive Situation Brief (7 cols) */}
        <div
          className="lg:col-span-7 command-card flex flex-col justify-between"
          style={{
            padding: '32px 36px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-[#F5B72B]" />
                <h3 className="text-xs sm:text-[13.5px] font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  Executive Situation Brief
                </h3>
              </div>
              <span
                className="inline-flex items-center justify-center text-[10.5px] font-mono-num font-bold bg-[#F5B72B]/10 text-[#F5B72B] border border-[#F5B72B]/30 leading-normal select-none"
                style={{ padding: '7px 18px', borderRadius: '8px' }}
              >
                LIVE TELEMETRY
              </span>
            </div>

            {/* Inner narrative box with luxurious, spacious padding */}
            <div
              className="rounded-2xl bg-[#080E1A] border border-[#1D304A] text-[13.5px] sm:text-[14px] text-[#F3F6FC] shadow-inner"
              style={{
                padding: '28px 32px',
                borderRadius: '16px',
                lineHeight: 1.8,
                boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.45)',
              }}
            >
              <p className="mb-5 leading-relaxed">
                With{' '}
                <strong className="text-[#00F0FF] font-mono-num bg-[#00F0FF]/10 px-1.5 py-0.5 rounded border border-[#00F0FF]/25">
                  {reportingPct}%
                </strong>{' '}
                of polling units reporting across Abia North (
                <span className="text-[#8A9BB8] font-mono-num">
                  {reportingPUs} of {totalPUs} PUs collated
                </span>
                ),{' '}
                <strong className="text-[#00E599] font-bold">
                  {leader?.party?.short_code} ({leader?.party?.name})
                </strong>{' '}
                maintains a lead of{' '}
                <strong className="text-[#00E599] font-mono-num">{leader?.percentage}%</strong> (
                {leader?.votes?.toLocaleString()} votes) to {runnerUp?.party?.short_code}&apos;s{' '}
                <strong className="text-[#F5B72B] font-mono-num">{runnerUp?.percentage}%</strong> (
                {runnerUp?.votes?.toLocaleString()} votes), representing an active margin of{' '}
                <strong className="text-[#00F0FF] font-mono-num bg-[#00F0FF]/10 px-2 py-0.5 rounded border border-[#00F0FF]/30">
                  +{marginVotes.toLocaleString()} votes
                </strong>
                .
              </p>

              <p
                className="text-[#94A3B8] mb-0 leading-relaxed"
                style={{
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingTop: '20px',
                }}
              >
                Turnout in <strong className="text-[#EEF2FA]">Ohafia LGA</strong> is currently tracking 4.2% below
                pre-election polling baselines. High risk of collation delay has been flagged in{' '}
                <strong className="text-[#EEF2FA]">Arochukwu Ward 12</strong> due to local cellular transmission
                degradation.
              </p>
            </div>
          </div>

          {/* 3 Metrics tiles with generous height and padding */}
          <div className="grid grid-cols-3 gap-5 pt-7 mt-7 border-t border-white/10 text-center">
            <div
              className="rounded-xl bg-white/[0.025] border border-white/10 flex flex-col justify-center shadow-sm"
              style={{ padding: '20px 22px', borderRadius: '14px', minHeight: '96px' }}
            >
              <div className="text-[11px] text-[#8A9BB8] uppercase font-bold tracking-wider mb-2">Ballots Tallied</div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#EEF2FA] font-mono-num leading-none">
                <AnimatedNumber value={totalVotes} />
              </div>
            </div>
            <div
              className="rounded-xl bg-white/[0.025] border border-white/10 flex flex-col justify-center shadow-sm"
              style={{ padding: '20px 22px', borderRadius: '14px', minHeight: '96px' }}
            >
              <div className="text-[11px] text-[#8A9BB8] uppercase font-bold tracking-wider mb-2">Reporting PUs</div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#00F0FF] font-mono-num leading-none">
                <AnimatedNumber value={reportingPUs} /> / {totalPUs}
              </div>
            </div>
            <div
              className="rounded-xl bg-white/[0.025] border border-white/10 flex flex-col justify-center shadow-sm"
              style={{ padding: '20px 22px', borderRadius: '14px', minHeight: '96px' }}
            >
              <div className="text-[11px] text-[#8A9BB8] uppercase font-bold tracking-wider mb-2">Lead Margin</div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-black text-[#00E599] font-mono-num leading-none">
                +<AnimatedNumber value={marginVotes} />
              </div>
            </div>
          </div>
        </div>

        {/* Win Probability & Predictive Turnout Deck (5 cols) */}
        <div
          className="lg:col-span-5 command-card flex flex-col justify-between"
          style={{
            padding: '32px 36px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <Target size={20} className="text-[#00F0FF]" />
                <h3 className="text-xs sm:text-[13.5px] font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  AI Projected Win Probability
                </h3>
              </div>
              <span
                className="text-[11px] font-mono-num font-bold text-[#00E599] bg-[#00E599]/10 border border-[#00E599]/30 leading-normal select-none"
                style={{ padding: '7px 16px', borderRadius: '8px' }}
              >
                94.2% Confidence
              </span>
            </div>

            {/* Candidate Probabilities */}
            <div className="space-y-6 mb-7">
              <div>
                <div className="flex justify-between text-xs sm:text-[13.5px] font-bold mb-2.5">
                  <span className="text-[#00E599]">{leader?.party?.short_code || 'APC'} (Projected Winner)</span>
                  <span className="text-[#00E599] font-mono-num text-sm sm:text-base">79.4% Probability</span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-[#1E293B] overflow-hidden p-0.5 border border-white/10">
                  <div
                    className="h-full rounded-full bg-[#00E599] shadow-[0_0_14px_#00E599]"
                    style={{ width: '79.4%', transition: 'width 1s ease-out' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs sm:text-[13.5px] font-bold mb-2.5">
                  <span className="text-[#F5B72B]">{runnerUp?.party?.short_code || 'PDP'} (Challenger)</span>
                  <span className="text-[#F5B72B] font-mono-num text-sm sm:text-base">18.2% Probability</span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-[#1E293B] overflow-hidden p-0.5 border border-white/10">
                  <div
                    className="h-full rounded-full bg-[#F5B72B]"
                    style={{ width: '18.2%', transition: 'width 1s ease-out' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs sm:text-[13.5px] font-bold mb-2.5">
                  <span className="text-[#8A9BB8]">LP & Other Parties</span>
                  <span className="text-[#8A9BB8] font-mono-num text-sm sm:text-base">2.4% Probability</span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-[#1E293B] overflow-hidden p-0.5 border border-white/10">
                  <div className="h-full rounded-full bg-[#3B82F6]" style={{ width: '2.4%' }} />
                </div>
              </div>
            </div>
          </div>

          <div
            className="rounded-xl bg-[#080E1A] border border-white/10 flex items-center justify-between text-xs mt-auto shadow-inner"
            style={{ padding: '22px 26px', borderRadius: '16px' }}
          >
            <div>
              <div className="text-[11px] uppercase font-bold text-[#8A9BB8] tracking-wider mb-1.5">
                Projected Electorate Turnout
              </div>
              <div className="text-base sm:text-lg lg:text-xl font-black text-[#EEF2FA] font-mono-num">
                68.4% Final Turnout
              </div>
            </div>
            <span
              className="inline-flex items-center justify-center text-[11.5px] font-bold text-[#00E599] bg-[#00E599]/15 border border-[#00E599]/30 leading-normal select-none"
              style={{ padding: '9px 18px', borderRadius: '8px' }}
            >
              +3.2% vs 2023 Election
            </span>
          </div>
        </div>
      </div>

      {/* ── Row 2: Anomaly Detection Signals & Statistical Discrepancy Feed ── */}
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10 mb-7">
          <div className="flex items-center gap-4">
            <div
              className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '44px', height: '44px', borderRadius: '12px' }}
            >
              <AlertTriangle size={20} className="text-[#EF4444]" />
            </div>
            <div>
              <h3 className="text-xs sm:text-[14px] font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                Statistical Anomaly Detection Signals
              </h3>
              <p className="text-xs sm:text-[12.5px] text-[#8A9BB8] mt-1">
                Automated cross-check of BVAS scans, collation forms, and velocity metrics
              </p>
            </div>
          </div>

          {/* Filter Tabs with proper segmented controls */}
          <div
            className="flex items-center gap-2 rounded-xl bg-[#070D18] border border-white/15 shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] shrink-0"
            style={{ padding: '6px 8px', borderRadius: '12px' }}
          >
            {(['all', 'critical', 'warning', 'verified'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSignalFilter(tab)}
                className={`inline-flex items-center justify-center min-w-[72px] rounded-lg text-xs font-bold tracking-wider uppercase transition-all cursor-pointer select-none ${
                  activeSignalFilter === tab
                    ? 'bg-[#F5B72B] text-[#070B12] shadow-[0_0_14px_rgba(245,183,43,0.4)] ring-1 ring-[#F5B72B]/80 font-black'
                    : 'text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/[0.08]'
                }`}
                style={{ height: '38px', padding: '0 18px', borderRadius: '8px', lineHeight: '1.4' }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSignals.map((item) => {
            const isCrit = item.type === 'critical';
            const isWarn = item.type === 'warning';
            const borderColor = isCrit
              ? 'border-[#EF4444]/40 hover:border-[#EF4444]'
              : isWarn
                ? 'border-[#F5B72B]/40 hover:border-[#F5B72B]'
                : 'border-[#10B981]/40 hover:border-[#10B981]';
            const badgeColor = isCrit
              ? 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30'
              : isWarn
                ? 'bg-[#F5B72B]/15 text-[#F5B72B] border-[#F5B72B]/30'
                : 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30';

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (item.pu) {
                    setSelectedEvidence({
                      ...SAMPLE_EVIDENCE,
                      puId: item.pu,
                      lgaName: item.lga,
                    });
                    setIsEvidenceModalOpen(true);
                  }
                }}
                className={`rounded-xl bg-[#080E1A] border ${borderColor} transition-all cursor-pointer group flex flex-col justify-between hover:bg-[#0C1420] hover:shadow-xl`}
                style={{ padding: '24px 26px', borderRadius: '16px', minHeight: '225px' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-xs sm:text-[13.5px] font-bold text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors">
                      {item.lga} • {item.ward}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center text-[10.5px] font-black uppercase border leading-normal select-none ${badgeColor}`}
                      style={{ padding: '6px 14px', borderRadius: '7px' }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h4 className="text-[13.5px] sm:text-[14px] font-bold text-[#D1D9E6] leading-snug mb-2.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-[12.5px] text-[#8A9BB8] leading-relaxed mb-4">{item.detail}</p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-auto border-t border-white/10 text-xs">
                  <span className="font-mono-num font-bold text-[#F5B72B] text-xs sm:text-[13px]">
                    {item.variance}
                  </span>
                  <span
                    className="text-[#00F0FF] flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform bg-[#00F0FF]/10 border border-[#00F0FF]/25 font-bold select-none"
                    style={{ padding: '6px 14px', borderRadius: '8px', fontSize: '11.5px' }}
                  >
                    <span>Inspect</span>
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Row 3: Strategic Command Advisory & LGA Battleground Matrix ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
        {/* Strategic Command Directives (6 cols) */}
        <div
          className="lg:col-span-6 command-card flex flex-col justify-between"
          style={{
            padding: '32px 36px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <Sparkles size={20} className="text-[#00E599]" />
                <h3 className="text-xs sm:text-[13.5px] font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  Strategic Directives for Campaign Director
                </h3>
              </div>
              <span
                className="inline-flex items-center justify-center text-[11px] font-bold text-[#00E599] bg-[#00E599]/10 border border-[#00E599]/30 leading-normal select-none"
                style={{ padding: '7px 18px', borderRadius: '8px' }}
              >
                3 ACTIVE ACTIONS
              </span>
            </div>

            <div className="space-y-4">
              {strategicRecommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#080E1A] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
                  style={{ padding: '24px 26px', borderRadius: '16px' }}
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <span
                      className="inline-flex items-center justify-center text-[10.5px] font-black uppercase leading-normal select-none"
                      style={{
                        background: `${rec.color}20`,
                        color: rec.color,
                        border: `1px solid ${rec.color}40`,
                        padding: '6px 14px',
                        borderRadius: '7px',
                      }}
                    >
                      {rec.priority}
                    </span>
                    <button
                      type="button"
                      onClick={() => alert(`Directive dispatched: ${rec.action}`)}
                      className="inline-flex items-center justify-center text-xs sm:text-[12.5px] font-bold bg-[#162235] hover:bg-[#1D304A] text-[#00F0FF] border border-[#00F0FF]/30 transition-all cursor-pointer leading-normal shadow-sm select-none"
                      style={{ padding: '9px 22px', minHeight: '38px', borderRadius: '8px' }}
                    >
                      {rec.action}
                    </button>
                  </div>
                  <h4 className="text-sm sm:text-[14.5px] font-bold text-[#EEF2FA] leading-snug mb-2">{rec.title}</h4>
                  <p className="text-xs sm:text-[12.5px] text-[#8A9BB8] leading-relaxed mb-0">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LGA Battleground Risk & Collation Posture (6 cols) */}
        <div
          className="lg:col-span-6 command-card flex flex-col justify-between"
          style={{
            padding: '32px 36px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-[#00F0FF]" />
                <h3 className="text-xs sm:text-[13.5px] font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  LGA Collation Posture & Risk Index
                </h3>
              </div>
              <span
                className="text-[11px] font-bold text-[#8A9BB8] bg-white/[0.04] border border-white/10 select-none"
                style={{ padding: '7px 16px', borderRadius: '8px' }}
              >
                5 LGA Nodes
              </span>
            </div>

            <div className="space-y-3.5">
              {[
                { lga: 'Bende', status: 'Healthy Lead', risk: 'Low', pct: 90.7, leader: 'APC (+12.4%)', color: '#00E599' },
                {
                  lga: 'Arochukwu',
                  status: 'Transmission Backpressure',
                  risk: 'Medium',
                  pct: 72.4,
                  leader: 'APC (+6.1%)',
                  color: '#F5B72B',
                },
                {
                  lga: 'Ohafia',
                  status: 'Audit Flag Raised (Ward 7)',
                  risk: 'Critical',
                  pct: 64.2,
                  leader: 'APC (+2.8%)',
                  color: '#FF4D6D',
                },
                {
                  lga: 'Isuikwuato',
                  status: 'Steady Collation',
                  risk: 'Low',
                  pct: 81.9,
                  leader: 'PDP (+4.2%)',
                  color: '#00E599',
                },
                {
                  lga: 'Umunneochi',
                  status: 'Turnout Velocity Deficit',
                  risk: 'Medium',
                  pct: 68.5,
                  leader: 'PDP (+1.9%)',
                  color: '#F5B72B',
                },
              ].map((node) => (
                <div
                  key={node.lga}
                  className="rounded-xl bg-[#080E1A] border border-white/10 flex items-center justify-between hover:border-[#00F0FF]/30 transition-all text-xs shadow-sm"
                  style={{ padding: '18px 24px', borderRadius: '14px', minHeight: '72px' }}
                >
                  <div>
                    <div className="font-bold text-[#EEF2FA] text-sm sm:text-[14.5px]">{node.lga} LGA</div>
                    <div className="text-xs text-[#8A9BB8] mt-1">{node.status}</div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono-num font-bold text-[#00F0FF] text-sm sm:text-[14.5px]">{node.leader}</div>
                    <div className="text-xs font-semibold mt-1" style={{ color: node.color }}>
                      Risk: {node.risk}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Evidence Inspection Modal ── */}
      <ResultEvidenceModal
        isOpen={isEvidenceModalOpen}
        onClose={() => setIsEvidenceModalOpen(false)}
        evidence={selectedEvidence}
      />
    </div>
  );
}
