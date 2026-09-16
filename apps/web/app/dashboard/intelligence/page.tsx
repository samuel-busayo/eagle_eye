'use client';

import React, { useState, useEffect, useCallback } from 'react';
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
    <div className="space-y-5 max-w-[1720px] mx-auto animate-command-fade pb-16">
      {/* ── Top Command Banner ── */}
      <div className="command-card p-5 border-l-4 border-l-[#F5B72B] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F5B72B]/10 border border-[#F5B72B]/30 flex items-center justify-center">
              <Brain size={18} className="text-[#F5B72B]" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                CAMPAIGN INTELLIGENCE SYNTHESIS & PREDICTIVE RADAR
              </h2>
              <p className="text-xs text-[#8B9AB5] mt-0.5">
                Real-time predictive turnout models, automated anomaly detection, and tactical decision advisory for Abia North.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleRecompute}
            disabled={isRefreshing}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0C1420] border border-white/10 hover:border-[#F5B72B]/50 text-xs font-bold text-[#EEF2FA] transition-all cursor-pointer"
          >
            <RefreshCw size={13} className={`text-[#F5B72B] ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Computing Models...' : 'Re-calculate Models'}</span>
          </button>
          <span className="status-pill status-pill-gold flex items-center gap-1.5">
            <Cpu size={12} />
            <span>AI MODEL v3.4 ACTIVE</span>
          </span>
        </div>
      </div>

      {/* ── Row 1: Executive Situation Brief & Win Probability Models ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Executive Situation Brief (7 cols) */}
        <div className="lg:col-span-7 command-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3.5">
              <div className="flex items-center gap-2">
                <FileText size={15} className="text-[#F5B72B]" />
                <h3 className="text-xs font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  Executive Situation Brief
                </h3>
              </div>
              <span className="text-[9px] font-mono-num font-bold px-2 py-0.5 rounded bg-[#F5B72B]/10 text-[#F5B72B] border border-[#F5B72B]/20">
                LIVE TELEMETRY
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#0C1420]/80 border border-[#1D304A] space-y-3 text-xs text-[#F3F6FC] leading-relaxed">
              <p>
                With <strong className="text-[#00F0FF] font-mono-num">{reportingPct}%</strong> of polling units
                reporting across Abia North (<span className="text-[#8A9BB8] font-mono-num">{reportingPUs} of {totalPUs} PUs collated</span>),{' '}
                <strong className="text-[#00E599] font-bold">
                  {leader?.party?.short_code} ({leader?.party?.name})
                </strong>{' '}
                maintains a lead of{' '}
                <strong className="text-[#00E599] font-mono-num">{leader?.percentage}%</strong> ({leader?.votes?.toLocaleString()} votes) to{' '}
                {runnerUp?.party?.short_code}&apos;s{' '}
                <strong className="text-[#F5B72B] font-mono-num">{runnerUp?.percentage}%</strong> ({runnerUp?.votes?.toLocaleString()} votes), representing an active margin of{' '}
                <strong className="text-[#00F0FF] font-mono-num">+{marginVotes.toLocaleString()} votes</strong>.
              </p>

              <p className="text-[#8B9AB5] pt-2 border-t border-white/5">
                Turnout in <strong className="text-[#EEF2FA]">Ohafia LGA</strong> is currently tracking 4.2% below pre-election polling baselines. High risk of collation delay has been flagged in <strong className="text-[#EEF2FA]">Arochukwu Ward 12</strong> due to local cellular transmission degradation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 mt-2 border-t border-white/5 text-center">
            <div className="p-2 rounded-lg bg-white/[0.02]">
              <div className="text-[10px] text-[#8A9BB8] uppercase font-bold">Ballots Tallied</div>
              <div className="text-lg font-black text-[#EEF2FA] font-mono-num">
                <AnimatedNumber value={totalVotes} />
              </div>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.02]">
              <div className="text-[10px] text-[#8A9BB8] uppercase font-bold">Reporting PUs</div>
              <div className="text-lg font-black text-[#00F0FF] font-mono-num">
                <AnimatedNumber value={reportingPUs} /> / {totalPUs}
              </div>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.02]">
              <div className="text-[10px] text-[#8A9BB8] uppercase font-bold">Lead Margin</div>
              <div className="text-lg font-black text-[#00E599] font-mono-num">
                +<AnimatedNumber value={marginVotes} />
              </div>
            </div>
          </div>
        </div>

        {/* Win Probability & Predictive Turnout Deck (5 cols) */}
        <div className="lg:col-span-5 command-card p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3.5">
              <div className="flex items-center gap-2">
                <Target size={15} className="text-[#00F0FF]" />
                <h3 className="text-xs font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  AI Projected Win Probability
                </h3>
              </div>
              <span className="text-[9px] font-mono-num font-bold text-[#00E599]">94.2% Confidence</span>
            </div>

            {/* Candidate Probabilities */}
            <div className="space-y-3 mb-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#00E599]">{leader?.party?.short_code || 'APC'} (Projected Winner)</span>
                  <span className="text-[#00E599] font-mono-num">79.4% Probability</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#1E293B] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#00E599] shadow-[0_0_8px_#00E599]"
                    style={{ width: '79.4%', transition: 'width 1s ease-out' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#F5B72B]">{runnerUp?.party?.short_code || 'PDP'} (Challenger)</span>
                  <span className="text-[#F5B72B] font-mono-num">18.2% Probability</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#1E293B] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#F5B72B]"
                    style={{ width: '18.2%', transition: 'width 1s ease-out' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#8A9BB8]">LP & Other Parties</span>
                  <span className="text-[#8A9BB8] font-mono-num">2.4% Probability</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#1E293B] overflow-hidden">
                  <div className="h-full rounded-full bg-[#3B82F6]" style={{ width: '2.4%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#0C1420]/80 border border-white/5 flex items-center justify-between text-xs">
            <div>
              <div className="text-[10px] uppercase font-bold text-[#8A9BB8]">Projected Electorate Turnout</div>
              <div className="text-sm font-black text-[#EEF2FA] font-mono-num mt-0.5">68.4% Final Turnout</div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#00E599]/15 text-[#00E599]">
              +3.2% vs 2023 Election
            </span>
          </div>
        </div>
      </div>

      {/* ── Row 2: Anomaly Detection Signals & Statistical Discrepancy Feed ── */}
      <div className="command-card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center justify-center">
              <AlertTriangle size={13} className="text-[#EF4444]" />
            </div>
            <div>
              <h3 className="text-xs font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                Statistical Anomaly Detection Signals
              </h3>
              <p className="text-[10px] text-[#8A9BB8]">Automated cross-check of BVAS scans, collation forms, and velocity metrics</p>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center bg-[#0C1420] p-0.5 rounded-lg border border-white/10 shrink-0">
            {(['all', 'critical', 'warning', 'verified'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSignalFilter(tab)}
                className={`px-2.5 py-1 text-[10px] font-bold rounded transition-all uppercase ${
                  activeSignalFilter === tab
                    ? 'bg-[#F5B72B] text-black shadow-[0_0_8px_rgba(245,183,43,0.3)]'
                    : 'text-[#8A9BB8] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSignals.map((item) => {
            const isCrit = item.type === 'critical';
            const isWarn = item.type === 'warning';
            const borderColor = isCrit ? 'border-[#EF4444]/40 hover:border-[#EF4444]' : isWarn ? 'border-[#F5B72B]/40 hover:border-[#F5B72B]' : 'border-[#10B981]/40 hover:border-[#10B981]';
            const badgeColor = isCrit ? 'bg-[#EF4444]/15 text-[#EF4444]' : isWarn ? 'bg-[#F5B72B]/15 text-[#F5B72B]' : 'bg-[#10B981]/15 text-[#10B981]';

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
                className={`p-3.5 rounded-xl bg-[#0C1420]/80 border ${borderColor} space-y-2 transition-all cursor-pointer group flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors">
                      {item.lga} • {item.ward}
                    </span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${badgeColor}`}>
                      {item.status}
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-[#D1D9E6]">{item.title}</h4>
                  <p className="text-[11px] text-[#8A9BB8] mt-1 leading-relaxed">{item.detail}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px]">
                  <span className="font-mono-num font-bold text-[#F5B72B]">{item.variance}</span>
                  <span className="text-[#00F0FF] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                    <span>Inspect</span>
                    <ArrowUpRight size={11} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Row 3: Strategic Command Advisory & LGA Battleground Matrix ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Strategic Command Directives (6 cols) */}
        <div className="lg:col-span-6 command-card p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-[#00E599]" />
              <h3 className="text-xs font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                Strategic Directives for Campaign Director
              </h3>
            </div>
            <span className="text-[9px] font-bold text-[#00E599] bg-[#00E599]/10 px-2 py-0.5 rounded">
              3 ACTIVE ACTIONS
            </span>
          </div>

          <div className="space-y-3">
            {strategicRecommendations.map((rec, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#0C1420]/70 border border-white/5 space-y-2 hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded"
                    style={{ background: `${rec.color}20`, color: rec.color }}
                  >
                    {rec.priority}
                  </span>
                  <button
                    type="button"
                    onClick={() => alert(`Directive dispatched: ${rec.action}`)}
                    className="text-[10.5px] font-bold px-2.5 py-1 rounded bg-[#162235] hover:bg-[#1D304A] text-[#00F0FF] border border-[#00F0FF]/30 transition-all cursor-pointer"
                  >
                    {rec.action}
                  </button>
                </div>
                <h4 className="text-xs font-bold text-[#EEF2FA]">{rec.title}</h4>
                <p className="text-[11px] text-[#8A9BB8] leading-relaxed">{rec.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* LGA Battleground Risk & Collation Posture (6 cols) */}
        <div className="lg:col-span-6 command-card p-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-[#00F0FF]" />
              <h3 className="text-xs font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                LGA Collation Posture & Risk Index
              </h3>
            </div>
            <span className="text-[10px] text-[#8A9BB8]">5 LGA Nodes</span>
          </div>

          <div className="space-y-2.5">
            {[
              { lga: 'Bende', status: 'Healthy Lead', risk: 'Low', pct: 90.7, leader: 'APC (+12.4%)', color: '#00E599' },
              { lga: 'Arochukwu', status: 'Transmission Backpressure', risk: 'Medium', pct: 72.4, leader: 'APC (+6.1%)', color: '#F5B72B' },
              { lga: 'Ohafia', status: 'Audit Flag Raised (Ward 7)', risk: 'Critical', pct: 64.2, leader: 'APC (+2.8%)', color: '#FF4D6D' },
              { lga: 'Isuikwuato', status: 'Steady Collation', risk: 'Low', pct: 81.9, leader: 'PDP (+4.2%)', color: '#00E599' },
              { lga: 'Umunneochi', status: 'Turnout Velocity Deficit', risk: 'Medium', pct: 68.5, leader: 'PDP (+1.9%)', color: '#F5B72B' },
            ].map((node) => (
              <div
                key={node.lga}
                className="p-3 rounded-lg bg-[#0C1420]/60 border border-white/5 flex items-center justify-between hover:border-[#00F0FF]/30 transition-all text-xs"
              >
                <div>
                  <div className="font-bold text-[#EEF2FA]">{node.lga} LGA</div>
                  <div className="text-[10.5px] text-[#8A9BB8]">{node.status}</div>
                </div>

                <div className="text-right">
                  <div className="font-mono-num font-bold text-[#00F0FF]">{node.leader}</div>
                  <div className="text-[10px] font-semibold" style={{ color: node.color }}>
                    Risk: {node.risk}
                  </div>
                </div>
              </div>
            ))}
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
