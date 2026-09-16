'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Megaphone,
  Radio,
  Users,
  Globe,
  Target,
  Heart,
  MessageSquare,
  ThumbsDown,
  TrendingUp,
  TrendingDown,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Send,
  Zap,
  Clock,
  Filter,
  Shield,
  Layers,
  Sparkles,
  ArrowRight,
  Activity,
  Compass,
} from 'lucide-react';
import { INITIAL_CAMPAIGN_PERFORMANCE } from '@/lib/mock-data';

export default function CampaignPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-[#8B9AB5]">Loading Campaign & Sentiment Intel...</div>}>
      <CampaignSentimentContent />
    </Suspense>
  );
}

interface LgaSentimentDetail {
  id: string;
  name: string;
  sentiment: number;
  status: 'Critical Help Needed' | 'Battleground' | 'Favorable Lead' | 'Stronghold';
  urgency: 'critical' | 'warning' | 'healthy';
  d: string;
  labelX: number;
  labelY: number;
  fillColor: string;
  strokeColor: string;
  volunteersActive: number;
  volunteersTarget: number;
  swingPUs: number;
  turnoutVariance: string;
  topGrievance: string;
  vulnerabilityDetail: string;
  recommendedActions: string[];
  actionBtnText: string;
  dispatchedFeedback: string;
}

const LGA_SENTIMENT_DATA: LgaSentimentDetail[] = [
  {
    id: 'lga_umunneochi',
    name: 'Umunneochi',
    sentiment: 58.7,
    status: 'Critical Help Needed',
    urgency: 'critical',
    d: 'M 70,55 L 175,35 L 205,100 L 140,150 L 60,110 Z',
    labelX: 130,
    labelY: 90,
    fillColor: 'rgba(255, 77, 109, 0.22)',
    strokeColor: '#FF4D6D',
    volunteersActive: 2760,
    volunteersTarget: 3500,
    swingPUs: 24,
    turnoutVariance: '-7.4% below baseline turnout',
    topGrievance: 'Inter-communal market access disputes & rural feeder road neglect.',
    vulnerabilityDetail:
      'Opposition capitalizing on delayed transit infrastructure. 4 border wards (Isuochi I & II) show declining enthusiasm and high undecided voter share (31%). Immediate boots-on-the-ground required.',
    recommendedActions: [
      'Surge 35 rapid-canvassing field workers into Isuochi market hubs.',
      'Broadcast targeted radio commitments on regional agrarian transit subsidies.',
      'Deploy localized voter escort transport to counter remote polling distance.',
    ],
    actionBtnText: 'Deploy Emergency Canvassers',
    dispatchedFeedback: '35 Reserve Canvassers Deployed to Umunneochi',
  },
  {
    id: 'lga_ohafia',
    name: 'Ohafia',
    sentiment: 63.5,
    status: 'Battleground',
    urgency: 'warning',
    d: 'M 265,50 L 375,60 L 415,130 L 330,150 L 270,120 Z',
    labelX: 335,
    labelY: 95,
    fillColor: 'rgba(245, 183, 43, 0.22)',
    strokeColor: '#F5B72B',
    volunteersActive: 3100,
    volunteersTarget: 3400,
    swingPUs: 21,
    turnoutVariance: '-4.2% below baseline turnout',
    topGrievance: 'Disinformation regarding polling unit relocations in Ebem Ward 7.',
    vulnerabilityDetail:
      'Audited variance of 5.84% in Ward 7 has sparked opposition social media rumors. Electorate confidence wavering in youth demographic. Requires rapid public factual clarification.',
    recommendedActions: [
      'Air official INEC accreditation clarification across Vision FM Abia North.',
      'Place legal observers at Ebem collation center for public transparency.',
      'Engage traditional youth councils with certified PVC verification data.',
    ],
    actionBtnText: 'Schedule Radio Rebuttal & Fact-Check',
    dispatchedFeedback: 'Clarification Broadcast Scheduled on Vision FM',
  },
  {
    id: 'lga_isuikwuato',
    name: 'Isuikwuato',
    sentiment: 61.9,
    status: 'Battleground',
    urgency: 'warning',
    d: 'M 175,35 L 265,50 L 270,120 L 205,100 Z',
    labelX: 220,
    labelY: 75,
    fillColor: 'rgba(245, 183, 43, 0.20)',
    strokeColor: '#F5B72B',
    volunteersActive: 2650,
    volunteersTarget: 3000,
    swingPUs: 17,
    turnoutVariance: '-1.8% variance',
    topGrievance: 'Fertilizer subsidy voucher distribution delays among farmers.',
    vulnerabilityDetail:
      'Uturu Ward 10 is competitive with strong PDP mobilization among agrarian workers. High concentration of swing voters awaiting economic guarantees.',
    recommendedActions: [
      'Deliver emergency agrarian input pledge via local cooperative unions.',
      'Mobilize student union leaders at Abia State University (Uturu campus).',
      'Deploy 20 motorcade sound-trucks for afternoon get-out-the-vote push.',
    ],
    actionBtnText: 'Dispatch Agrarian Outreach Unit',
    dispatchedFeedback: 'Agrarian Advisory Field Unit Dispatched',
  },
  {
    id: 'lga_arochukwu',
    name: 'Arochukwu',
    sentiment: 68.2,
    status: 'Favorable Lead',
    urgency: 'healthy',
    d: 'M 330,150 L 415,130 L 455,220 L 385,260 L 295,235 Z',
    labelX: 375,
    labelY: 195,
    fillColor: 'rgba(0, 229, 153, 0.18)',
    strokeColor: '#00E599',
    volunteersActive: 2890,
    volunteersTarget: 2900,
    swingPUs: 12,
    turnoutVariance: '+2.1% above baseline',
    topGrievance: 'Cellular network black spots causing transmission delays in Ward 12.',
    vulnerabilityDetail:
      'Solid lead across Aro North and Ututu wards. Bottleneck is collation transport and communication dead zones near Abam river crossings.',
    recommendedActions: [
      'Provide backup satellite uplinks to Ward 12 collation officers.',
      'Station standby four-wheel drive retrieval vehicles at river crossings.',
      'Maintain continuous party agent presence at ward collation desk.',
    ],
    actionBtnText: 'Deploy Satellite Comms Bridge',
    dispatchedFeedback: 'Satellite Uplink Bridge Activated in Ward 12',
  },
  {
    id: 'lga_bende',
    name: 'Bende',
    sentiment: 71.4,
    status: 'Stronghold',
    urgency: 'healthy',
    d: 'M 140,150 L 270,120 L 330,150 L 295,235 L 160,230 Z',
    labelX: 230,
    labelY: 175,
    fillColor: 'rgba(0, 229, 153, 0.24)',
    strokeColor: '#00E599',
    volunteersActive: 3420,
    volunteersTarget: 3300,
    swingPUs: 8,
    turnoutVariance: '+4.8% above baseline',
    topGrievance: 'Voter queue congestion in high-density polling units.',
    vulnerabilityDetail:
      'Dominant party favorability across Item, Alayi, and Igbere wards. Key operational priority is queue management and ballot protection.',
    recommendedActions: [
      'Distribute water and crowd relief packs to long voting queues.',
      'Ensure prompt biometric verification without polling agent interference.',
      'Prepare celebratory rally coordination teams for post-collation.',
    ],
    actionBtnText: 'Deploy Queue Support Logistics',
    dispatchedFeedback: 'Crowd Support & Relief Packs Dispatched',
  },
];

function CampaignSentimentContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') as 'campaign' | 'sentiment' | 'unified') || 'sentiment';
  const [activeTab, setActiveTab] = useState<'campaign' | 'sentiment' | 'unified'>(initialTab);
  const [selectedLgaId, setSelectedLgaId] = useState<string>('lga_umunneochi'); // Default to area needing most help
  const [dispatchedActions, setDispatchedActions] = useState<Record<string, boolean>>({});
  const [socialFeedFilter, setSocialFeedFilter] = useState<'all' | 'positive' | 'neutral' | 'negative'>('all');

  const campaignData = INITIAL_CAMPAIGN_PERFORMANCE;
  const currentLga = LGA_SENTIMENT_DATA.find((l) => l.id === selectedLgaId) || LGA_SENTIMENT_DATA[0];

  const handleActionDispatch = (lgaId: string) => {
    setDispatchedActions((prev) => ({ ...prev, [lgaId]: true }));
    setTimeout(() => {
      setDispatchedActions((prev) => ({ ...prev, [lgaId]: false }));
    }, 4500);
  };

  const sentimentStats = {
    netScore: '+52.0',
    positive: { pct: 64.8, change: '+3.1%', count: '38,420 mentions' },
    neutral: { pct: 22.4, change: '±0.0%', count: '13,290 mentions' },
    negative: { pct: 12.8, change: '-1.4%', count: '7,590 mentions' },
  };

  const liveSocialFeed = [
    {
      source: 'Grassroots Radio Call-in',
      channel: 'Vision FM Abia North',
      time: '2 mins ago',
      lga: 'Umunneochi LGA',
      lgaId: 'lga_umunneochi',
      text: 'Callers in Isuochi demanding clarification on rural road repair timeline. Opposition agents active on phone lines.',
      sentiment: 'Negative' as const,
      polarityScore: '-64',
    },
    {
      source: 'Community Youth WhatsApp',
      channel: 'Ohafia Progressive Forum',
      time: '8 mins ago',
      lga: 'Ohafia LGA',
      lgaId: 'lga_ohafia',
      text: 'Rumors circulating about PU-0234 results. Local coordinator urges party legal team to show verified INEC stamp.',
      sentiment: 'Neutral' as const,
      polarityScore: '-15',
    },
    {
      source: 'Social Media Pulse',
      channel: 'X / Twitter #AbiaNorthDecides',
      time: '14 mins ago',
      lga: 'Bende LGA',
      lgaId: 'lga_bende',
      text: 'Tremendous turnout in Item Ward 3! Voters praise orderly collation and transparent counting by INEC ad-hoc staff.',
      sentiment: 'Positive' as const,
      polarityScore: '+88',
    },
    {
      source: 'Field Dispatch Sentinel',
      channel: 'Arochukwu Volunteer Network',
      time: '21 mins ago',
      lga: 'Arochukwu LGA',
      lgaId: 'lga_arochukwu',
      text: 'Ututu agricultural cooperative confirms unanimous endorsement of candidate economic manifesto. 98% turnout expected.',
      sentiment: 'Positive' as const,
      polarityScore: '+82',
    },
    {
      source: 'Market Guild Assembly',
      channel: 'Uturu Traders Association',
      time: '32 mins ago',
      lga: 'Isuikwuato LGA',
      lgaId: 'lga_isuikwuato',
      text: 'Traders association awaiting candidate pledge on grain transit tariffs before making collective voting declaration.',
      sentiment: 'Neutral' as const,
      polarityScore: '+5',
    },
  ];

  const filteredFeed = liveSocialFeed.filter((item) => {
    if (socialFeedFilter === 'all') return true;
    return item.sentiment.toLowerCase() === socialFeedFilter;
  });

  return (
    <div className="space-y-5 max-w-[1720px] mx-auto animate-command-fade pb-20">
      {/* ── Top Header Banner with View Tabs ── */}
      <div className="command-card p-5 border-l-4 border-l-[#00F0FF] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center">
              <Radio size={18} className="text-[#00F0FF]" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                PUBLIC SENTIMENT & GROUND OPERATIONS RADAR
              </h2>
              <p className="text-xs text-[#8B9AB5] mt-0.5">
                Interactive geographic sentiment mapping, localized voter perception, and real-time intervention directives.
              </p>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center bg-[#0C1420] p-1 rounded-xl border border-white/10 shrink-0 gap-1 shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab('sentiment')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'sentiment'
                ? 'bg-[#00F0FF] text-black shadow-[0_0_12px_rgba(0,240,255,0.35)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/5'
            }`}
          >
            <Radio size={13} />
            <span>Sentiment Radar</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('campaign')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'campaign'
                ? 'bg-[#F5B72B] text-black shadow-[0_0_12px_rgba(245,183,43,0.35)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/5'
            }`}
          >
            <Megaphone size={13} />
            <span>Campaign Operations</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('unified')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'unified'
                ? 'bg-white text-black shadow-[0_0_12px_rgba(255,255,255,0.25)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/5'
            }`}
          >
            <Sparkles size={13} />
            <span>Unified View</span>
          </button>
        </div>
      </div>

      {/* ── High-Level Metric Strip ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="command-card p-4 space-y-1.5 border-l-2 border-l-[#00E599]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#00E599] uppercase tracking-wider flex items-center gap-1.5">
              <Heart size={14} />
              <span>Positive Perception</span>
            </span>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#00E599]/15 text-[#00E599]">
              {sentimentStats.positive.change}
            </span>
          </div>
          <div className="text-3xl font-black text-[#F3F6FC] font-mono-num">{sentimentStats.positive.pct}%</div>
          <div className="text-[11px] text-[#8A9BB8]">{sentimentStats.positive.count}</div>
        </div>

        <div className="command-card p-4 space-y-1.5 border-l-2 border-l-[#00F0FF]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#00F0FF] uppercase tracking-wider flex items-center gap-1.5">
              <Radio size={14} />
              <span>Net Public Mood Score</span>
            </span>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#00F0FF]/15 text-[#00F0FF]">
              FAVORABLE
            </span>
          </div>
          <div className="text-3xl font-black text-[#00F0FF] font-mono-num">{sentimentStats.netScore}</div>
          <div className="text-[11px] text-[#8A9BB8]">Strong lead in Bende & Arochukwu</div>
        </div>

        <div className="command-card p-4 space-y-1.5 border-l-2 border-l-[#F5B72B]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#F5B72B] uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare size={14} />
              <span>Neutral / Swing Electorate</span>
            </span>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#F5B72B]/15 text-[#F5B72B]">
              82 SWING PUs
            </span>
          </div>
          <div className="text-3xl font-black text-[#F3F6FC] font-mono-num">{sentimentStats.neutral.pct}%</div>
          <div className="text-[11px] text-[#8A9BB8]">Critical conversion target in Umunneochi & Ohafia</div>
        </div>

        <div className="command-card p-4 space-y-1.5 border-l-2 border-l-[#FF4D6D]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#FF4D6D] uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle size={14} />
              <span>Most Vulnerable Area</span>
            </span>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#FF4D6D]/15 text-[#FF4D6D]">
              HELP NEEDED
            </span>
          </div>
          <div className="text-3xl font-black text-[#FF4D6D] font-mono-num">Umunneochi</div>
          <div className="text-[11px] text-[#8A9BB8]">58.7% favorability (-7.4% turnout risk)</div>
        </div>
      </div>

      {/* ── INTERACTIVE GEOGRAPHIC SENTIMENT & VULNERABILITY MAP (The core user request) ── */}
      <div className="command-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center">
              <Compass size={14} className="text-[#00F0FF]" />
            </div>
            <div>
              <h3 className="text-xs font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                Geographic Sentiment & Strategic Help Radar
              </h3>
              <p className="text-[10.5px] text-[#8A9BB8]">
                Click any LGA territory on the map to pinpoint localized vulnerabilities, voter grievances, and immediate directives.
              </p>
            </div>
          </div>

          {/* Map Legend */}
          <div className="flex items-center gap-3 text-[10px] font-bold uppercase">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#00E599] shadow-[0_0_6px_#00E599]" />
              <span className="text-[#00E599]">Favorable (65%+)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#F5B72B] shadow-[0_0_6px_#F5B72B]" />
              <span className="text-[#F5B72B]">Battleground (60-65%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF4D6D] shadow-[0_0_6px_#FF4D6D]" />
              <span className="text-[#FF4D6D]">Help Needed (&lt;60%)</span>
            </div>
          </div>
        </div>

        {/* Map + Deep Tactical Detail Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Map (7 cols) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#070D18] border border-white/10 p-4 relative overflow-hidden flex flex-col justify-between min-h-[380px]">
            {/* Map Header Overlay */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-1.5 bg-[#0C1420]/90 px-3 py-1 rounded-lg border border-white/10 text-xs">
                <MapPin size={13} className="text-[#00F0FF]" />
                <span className="text-[#EEF2FA] font-bold">Abia North Senatorial District</span>
              </div>
              <span className="text-[10px] text-[#8A9BB8] font-mono-num">
                Selected: <strong className="text-[#00F0FF]">{currentLga.name} LGA</strong>
              </span>
            </div>

            {/* SVG Interactive Territories */}
            <div className="w-full flex items-center justify-center my-2">
              <svg viewBox="0 0 490 280" className="w-full max-h-[300px] select-none">
                <defs>
                  <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00F0FF" floodOpacity="0.8" />
                  </filter>
                  <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#FF4D6D" floodOpacity="0.8" />
                  </filter>
                  <radialGradient id="radar-pulse" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Territories */}
                {LGA_SENTIMENT_DATA.map((lga) => {
                  const isSelected = lga.id === selectedLgaId;
                  const isUrgent = lga.urgency === 'critical';

                  return (
                    <g
                      key={lga.id}
                      onClick={() => setSelectedLgaId(lga.id)}
                      className="cursor-pointer transition-all duration-300 group"
                    >
                      <path
                        d={lga.d}
                        fill={lga.fillColor}
                        stroke={isSelected ? '#00F0FF' : lga.strokeColor}
                        strokeWidth={isSelected ? 3 : 1.5}
                        filter={isSelected ? 'url(#glow-cyan)' : undefined}
                        className="transition-all duration-300 hover:brightness-130"
                      />

                      {/* Radar Beacon if Selected or Urgent */}
                      {isUrgent && (
                        <circle
                          cx={lga.labelX}
                          cy={lga.labelY - 14}
                          r="12"
                          fill="url(#radar-pulse)"
                          className="animate-ping"
                        />
                      )}

                      {/* Text Label */}
                      <text
                        x={lga.labelX}
                        y={lga.labelY}
                        textAnchor="middle"
                        className="text-[11px] font-black uppercase tracking-wider fill-[#EEF2FA] pointer-events-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
                      >
                        {lga.name}
                      </text>
                      <text
                        x={lga.labelX}
                        y={lga.labelY + 13}
                        textAnchor="middle"
                        className="text-[9.5px] font-mono-num font-bold pointer-events-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
                        fill={lga.strokeColor}
                      >
                        {lga.sentiment}%
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick LGA Selector Buttons underneath map */}
            <div className="grid grid-cols-5 gap-1.5 z-10 pt-2 border-t border-white/5">
              {LGA_SENTIMENT_DATA.map((lga) => {
                const isSelected = lga.id === selectedLgaId;
                return (
                  <button
                    key={lga.id}
                    type="button"
                    onClick={() => setSelectedLgaId(lga.id)}
                    className={`py-1.5 px-2 rounded-lg text-[10px] font-bold uppercase transition-all truncate ${
                      isSelected
                        ? 'bg-[#00F0FF] text-black shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                        : 'bg-[#0C1420] text-[#8A9BB8] hover:text-white hover:bg-white/5 border border-white/5'
                    }`}
                  >
                    {lga.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Deep Localized Tactical Directives Card (5 cols) */}
          <div className="lg:col-span-5 command-card p-5 space-y-4 border border-white/10 bg-[#0C1420]/95">
            {/* Header with Urgency Badge */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-black text-[#EEF2FA] tracking-wide">{currentLga.name} LGA</span>
                  <span
                    className={`text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full border ${
                      currentLga.urgency === 'critical'
                        ? 'bg-[#FF4D6D]/15 text-[#FF4D6D] border-[#FF4D6D]/30'
                        : currentLga.urgency === 'warning'
                        ? 'bg-[#F5B72B]/15 text-[#F5B72B] border-[#F5B72B]/30'
                        : 'bg-[#00E599]/15 text-[#00E599] border-[#00E599]/30'
                    }`}
                  >
                    {currentLga.status}
                  </span>
                </div>
                <div className="text-[11px] text-[#8A9BB8] mt-0.5">Localized Intelligence & Directive Plan</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-black font-mono-num text-[#00F0FF]">{currentLga.sentiment}%</div>
                <div className="text-[9px] text-[#8A9BB8]">Favorability Score</div>
              </div>
            </div>

            {/* Turnout Risk & Swing Stats */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-[#111B2B] border border-white/5">
                <div className="text-[10px] text-[#8A9BB8] uppercase font-bold">Turnout Trajectory</div>
                <div
                  className={`text-xs font-bold mt-0.5 ${
                    currentLga.urgency === 'critical'
                      ? 'text-[#FF4D6D]'
                      : currentLga.urgency === 'warning'
                      ? 'text-[#F5B72B]'
                      : 'text-[#00E599]'
                  }`}
                >
                  {currentLga.turnoutVariance}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-[#111B2B] border border-white/5">
                <div className="text-[10px] text-[#8A9BB8] uppercase font-bold">High-Swing Units</div>
                <div className="text-xs font-bold text-[#F5B72B] mt-0.5">{currentLga.swingPUs} Polling Units</div>
              </div>
            </div>

            {/* The Vulnerability / Why it needs help */}
            <div className="p-3.5 rounded-xl bg-[#111B2B] border border-white/10 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#FF4D6D] uppercase tracking-wider">
                <AlertTriangle size={13} />
                <span>Primary Vulnerability & Grievance</span>
              </div>
              <p className="text-xs text-[#EEF2FA] font-medium leading-relaxed">{currentLga.vulnerabilityDetail}</p>
            </div>

            {/* Strategic Action Plan: What to do */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#00F0FF] flex items-center gap-1.5">
                <Zap size={13} />
                <span>Tactical Directives for Field Desk</span>
              </div>

              <div className="space-y-1.5">
                {currentLga.recommendedActions.map((action, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-lg bg-[#111B2B]/60 border border-white/5 flex items-start gap-2 text-xs"
                  >
                    <CheckCircle2 size={13} className="text-[#00E599] shrink-0 mt-0.5" />
                    <span className="text-[#D1D9E6] leading-snug">{action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Action Dispatch Button */}
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => handleActionDispatch(currentLga.id)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  dispatchedActions[currentLga.id]
                    ? 'bg-[#00E599] text-black shadow-[0_0_15px_#00E599]'
                    : 'bg-[#00F0FF] hover:bg-[#38F2FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                }`}
              >
                {dispatchedActions[currentLga.id] ? (
                  <>
                    <CheckCircle2 size={15} />
                    <span>{currentLga.dispatchedFeedback}</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>{currentLga.actionBtnText}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Live Grassroots Listening Feed with Filters ── */}
      <div className="command-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Radio size={16} className="text-[#00E599]" />
            <div>
              <h3 className="text-xs font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                Live Grassroots Electorate Pulse & Media Monitoring
              </h3>
              <p className="text-[10px] text-[#8A9BB8]">Real-time social feeds, radio call-ins, and agent dispatches</p>
            </div>
          </div>

          {/* Social Filter Tabs */}
          <div className="flex items-center bg-[#0C1420] p-1 rounded-lg border border-white/10 shrink-0 text-xs gap-1">
            {(['all', 'positive', 'neutral', 'negative'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSocialFeedFilter(tab)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-all ${
                  socialFeedFilter === tab
                    ? 'bg-[#00F0FF] text-black font-black shadow-[0_0_8px_rgba(0,240,255,0.3)]'
                    : 'text-[#8A9BB8] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredFeed.map((item, idx) => {
            const isPos = item.sentiment === 'Positive';
            const isNeg = item.sentiment === 'Negative';
            const badgeBg = isPos ? 'bg-[#00E599]/15 text-[#00E599]' : isNeg ? 'bg-[#FF4D6D]/15 text-[#FF4D6D]' : 'bg-[#F5B72B]/15 text-[#F5B72B]';

            return (
              <div
                key={idx}
                onClick={() => setSelectedLgaId(item.lgaId)}
                className="p-3.5 rounded-xl bg-[#0C1420]/80 border border-white/5 hover:border-[#00F0FF]/40 transition-all flex flex-col justify-between space-y-2.5 cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#00F0FF] text-[11px]">{item.source}</span>
                    <span className="text-[10px] text-[#506080] flex items-center gap-1">
                      <Clock size={10} />
                      <span>{item.time}</span>
                    </span>
                  </div>
                  <div className="text-[10px] text-[#8A9BB8] mt-0.5">{item.channel}</div>

                  <p className="text-[#D1D9E6] text-xs leading-relaxed mt-2">{item.text}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10.5px]">
                  <span className="font-semibold text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors">
                    {item.lga}
                  </span>
                  <span className={`px-2 py-0.5 rounded font-bold uppercase text-[9px] ${badgeBg}`}>
                    Polarity: {item.polarityScore}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
