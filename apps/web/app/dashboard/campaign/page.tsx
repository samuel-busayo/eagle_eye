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
    <div className="flex flex-col gap-8 sm:gap-9 max-w-[1920px] mx-auto animate-command-fade w-full min-w-0 pb-16">
      {/* ── Top Header Banner with View Tabs ── */}
      <div
        className="command-card rounded-2xl border-l-4 border-l-[#00F0FF] flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
        style={{
          padding: '30px 36px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 24px rgba(0, 240, 255, 0.04)',
        }}
      >
        {/* Ambient glow accent */}
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)' }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-4 sm:gap-5">
            <div
              className="rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/35 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '50px', height: '50px', borderRadius: '14px' }}
            >
              <Radio size={24} className="text-[#00F0FF]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                PUBLIC SENTIMENT & GROUND OPERATIONS RADAR
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
                Interactive geographic sentiment mapping, localized voter perception, and real-time intervention directives.
              </p>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div
          className="relative z-10 flex items-center bg-[#070D18] rounded-xl border border-white/15 shrink-0 gap-2 shadow-inner"
          style={{ padding: '6px 8px', borderRadius: '12px' }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('sentiment')}
            className={`inline-flex items-center gap-2.5 rounded-lg text-xs sm:text-[12.5px] font-bold tracking-wide uppercase transition-all cursor-pointer select-none ${
              activeTab === 'sentiment'
                ? 'bg-[#00F0FF] text-[#060B14] shadow-[0_0_14px_rgba(0,240,255,0.4)] ring-1 ring-[#00F0FF]/80 font-black'
                : 'text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/[0.08]'
            }`}
            style={{ height: '40px', padding: '0 18px', borderRadius: '8px', lineHeight: '1.4' }}
          >
            <Radio size={14} />
            <span>Sentiment Radar</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('campaign')}
            className={`inline-flex items-center gap-2.5 rounded-lg text-xs sm:text-[12.5px] font-bold tracking-wide uppercase transition-all cursor-pointer select-none ${
              activeTab === 'campaign'
                ? 'bg-[#F5B72B] text-[#060B14] shadow-[0_0_14px_rgba(245,183,43,0.4)] ring-1 ring-[#F5B72B]/80 font-black'
                : 'text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/[0.08]'
            }`}
            style={{ height: '40px', padding: '0 18px', borderRadius: '8px', lineHeight: '1.4' }}
          >
            <Megaphone size={14} />
            <span>Campaign Operations</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('unified')}
            className={`inline-flex items-center gap-2.5 rounded-lg text-xs sm:text-[12.5px] font-bold tracking-wide uppercase transition-all cursor-pointer select-none ${
              activeTab === 'unified'
                ? 'bg-white text-[#060B14] shadow-[0_0_14px_rgba(255,255,255,0.4)] ring-1 ring-white/80 font-black'
                : 'text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/[0.08]'
            }`}
            style={{ height: '40px', padding: '0 18px', borderRadius: '8px', lineHeight: '1.4' }}
          >
            <Sparkles size={14} />
            <span>Unified View</span>
          </button>
        </div>
      </div>

      {/* ── High-Level Metric Strip ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          className="command-card flex flex-col justify-between border-l-4 border-l-[#00E599] shadow-sm"
          style={{
            padding: '24px 28px',
            borderRadius: '16px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minHeight: '145px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#00E599] uppercase tracking-wider flex items-center gap-2">
              <Heart size={16} />
              <span>Positive Perception</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[10.5px] font-black uppercase tracking-wider bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/30 leading-normal select-none"
              style={{ padding: '5px 12px', borderRadius: '6px' }}
            >
              {sentimentStats.positive.change}
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#F3F6FC] font-mono-num my-1">
            {sentimentStats.positive.pct}%
          </div>
          <div className="text-xs text-[#8A9BB8]">{sentimentStats.positive.count}</div>
        </div>

        <div
          className="command-card flex flex-col justify-between border-l-4 border-l-[#00F0FF] shadow-sm"
          style={{
            padding: '24px 28px',
            borderRadius: '16px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minHeight: '145px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#00F0FF] uppercase tracking-wider flex items-center gap-2">
              <Radio size={16} />
              <span>Net Public Mood Score</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[10.5px] font-black uppercase tracking-wider bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30 leading-normal select-none"
              style={{ padding: '5px 12px', borderRadius: '6px' }}
            >
              FAVORABLE
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#00F0FF] font-mono-num my-1">
            {sentimentStats.netScore}
          </div>
          <div className="text-xs text-[#8A9BB8]">Strong lead in Bende & Arochukwu</div>
        </div>

        <div
          className="command-card flex flex-col justify-between border-l-4 border-l-[#F5B72B] shadow-sm"
          style={{
            padding: '24px 28px',
            borderRadius: '16px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minHeight: '145px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#F5B72B] uppercase tracking-wider flex items-center gap-2">
              <MessageSquare size={16} />
              <span>Neutral / Swing Electorate</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[10.5px] font-black uppercase tracking-wider bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/30 leading-normal select-none"
              style={{ padding: '5px 12px', borderRadius: '6px' }}
            >
              82 SWING PUs
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#F3F6FC] font-mono-num my-1">
            {sentimentStats.neutral.pct}%
          </div>
          <div className="text-xs text-[#8A9BB8]">Critical conversion target in Umunneochi & Ohafia</div>
        </div>

        <div
          className="command-card flex flex-col justify-between border-l-4 border-l-[#FF4D6D] shadow-sm"
          style={{
            padding: '24px 28px',
            borderRadius: '16px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minHeight: '145px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#FF4D6D] uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle size={16} />
              <span>Most Vulnerable Area</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[10.5px] font-black uppercase tracking-wider bg-[#FF4D6D]/15 text-[#FF4D6D] border border-[#FF4D6D]/30 leading-normal select-none"
              style={{ padding: '5px 12px', borderRadius: '6px' }}
            >
              HELP NEEDED
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#FF4D6D] font-display my-1">
            Umunneochi
          </div>
          <div className="text-xs text-[#8A9BB8]">58.7% favorability (-7.4% turnout risk)</div>
        </div>
      </div>

      {/* ── INTERACTIVE GEOGRAPHIC SENTIMENT & VULNERABILITY MAP ── */}
      <div
        className="command-card flex flex-col gap-6"
        style={{
          padding: '32px 36px',
          borderRadius: '18px',
          background: '#0C1420',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <div
              className="rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '44px', height: '44px', borderRadius: '12px' }}
            >
              <Compass size={20} className="text-[#00F0FF]" />
            </div>
            <div>
              <h3 className="text-xs sm:text-[14px] font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                Geographic Sentiment & Strategic Help Radar
              </h3>
              <p className="text-xs text-[#8A9BB8] mt-1">
                Click any LGA territory on the map to pinpoint localized vulnerabilities, voter grievances, and immediate directives.
              </p>
            </div>
          </div>

          {/* Map Legend */}
          <div className="flex items-center gap-4 text-xs font-bold uppercase select-none">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#00E599] shadow-[0_0_8px_#00E599]" />
              <span className="text-[#00E599]">Favorable (65%+)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F5B72B] shadow-[0_0_8px_#F5B72B]" />
              <span className="text-[#F5B72B]">Battleground (60-65%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF4D6D] shadow-[0_0_8px_#FF4D6D]" />
              <span className="text-[#FF4D6D]">Help Needed (&lt;60%)</span>
            </div>
          </div>
        </div>

        {/* Map + Deep Tactical Detail Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
          {/* SVG Map (7 cols) */}
          <div
            className="lg:col-span-7 rounded-2xl bg-[#070D18] border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[440px] shadow-inner"
            style={{ padding: '24px 28px', borderRadius: '16px' }}
          >
            {/* Map Header Overlay */}
            <div className="flex items-center justify-between z-10 mb-2">
              <div
                className="flex items-center gap-2 bg-[#0C1420]/90 border border-white/10 text-xs shadow-sm select-none"
                style={{ padding: '7px 16px', borderRadius: '8px' }}
              >
                <MapPin size={14} className="text-[#00F0FF]" />
                <span className="text-[#EEF2FA] font-bold">Abia North Senatorial District</span>
              </div>
              <span className="text-xs text-[#8A9BB8] font-mono-num select-none">
                Selected: <strong className="text-[#00F0FF]">{currentLga.name} LGA</strong>
              </span>
            </div>

            {/* SVG Interactive Territories */}
            <div className="w-full flex items-center justify-center my-3">
              <svg viewBox="0 0 490 280" className="w-full max-h-[320px] select-none">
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
                        className="text-[11.5px] font-black uppercase tracking-wider fill-[#EEF2FA] pointer-events-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
                      >
                        {lga.name}
                      </text>
                      <text
                        x={lga.labelX}
                        y={lga.labelY + 14}
                        textAnchor="middle"
                        className="text-[10px] font-mono-num font-bold pointer-events-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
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
            <div className="grid grid-cols-5 gap-2 z-10 pt-3 border-t border-white/5">
              {LGA_SENTIMENT_DATA.map((lga) => {
                const isSelected = lga.id === selectedLgaId;
                return (
                  <button
                    key={lga.id}
                    type="button"
                    onClick={() => setSelectedLgaId(lga.id)}
                    className={`py-2 px-3 rounded-lg text-xs font-bold uppercase transition-all truncate select-none ${
                      isSelected
                        ? 'bg-[#00F0FF] text-[#060B14] font-black shadow-[0_0_12px_rgba(0,240,255,0.4)]'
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
          <div
            className="lg:col-span-5 rounded-2xl flex flex-col justify-between border border-white/10 bg-[#080E1A] shadow-inner"
            style={{ padding: '28px 32px', borderRadius: '16px' }}
          >
            <div>
              {/* Header with Urgency Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-base sm:text-lg font-black text-[#EEF2FA] tracking-wide">
                      {currentLga.name} LGA
                    </span>
                    <span
                      className={`inline-flex items-center justify-center text-[10.5px] font-black uppercase border leading-normal select-none ${
                        currentLga.urgency === 'critical'
                          ? 'bg-[#FF4D6D]/15 text-[#FF4D6D] border-[#FF4D6D]/30'
                          : currentLga.urgency === 'warning'
                            ? 'bg-[#F5B72B]/15 text-[#F5B72B] border-[#F5B72B]/30'
                            : 'bg-[#00E599]/15 text-[#00E599] border-[#00E599]/30'
                      }`}
                      style={{ padding: '5px 12px', borderRadius: '6px' }}
                    >
                      {currentLga.status}
                    </span>
                  </div>
                  <div className="text-xs text-[#8A9BB8] mt-1">Localized Intelligence & Directive Plan</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black font-mono-num text-[#00F0FF]">{currentLga.sentiment}%</div>
                  <div className="text-[10px] text-[#8A9BB8] uppercase font-bold tracking-wider">Favorability Score</div>
                </div>
              </div>

              {/* Turnout Risk & Swing Stats */}
              <div className="grid grid-cols-2 gap-4 mb-5 text-xs">
                <div
                  className="rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-center"
                  style={{ padding: '16px 18px', borderRadius: '12px' }}
                >
                  <div className="text-[10.5px] text-[#8A9BB8] uppercase font-bold tracking-wider mb-1">
                    Turnout Trajectory
                  </div>
                  <div
                    className={`text-sm font-bold ${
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

                <div
                  className="rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-center"
                  style={{ padding: '16px 18px', borderRadius: '12px' }}
                >
                  <div className="text-[10.5px] text-[#8A9BB8] uppercase font-bold tracking-wider mb-1">
                    High-Swing Units
                  </div>
                  <div className="text-sm font-bold text-[#F5B72B]">{currentLga.swingPUs} Polling Units</div>
                </div>
              </div>

              {/* The Vulnerability / Why it needs help */}
              <div
                className="rounded-xl bg-[#111B2B] border border-white/10 mb-5"
                style={{ padding: '20px 22px', borderRadius: '14px' }}
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#FF4D6D] uppercase tracking-wider mb-2">
                  <AlertTriangle size={15} />
                  <span>Primary Vulnerability & Grievance</span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#EEF2FA] font-medium leading-relaxed mb-0">
                  {currentLga.vulnerabilityDetail}
                </p>
              </div>

              {/* Strategic Action Plan: What to do */}
              <div className="space-y-3 mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#00F0FF] flex items-center gap-2">
                  <Zap size={14} />
                  <span>Tactical Directives for Field Desk</span>
                </div>

                <div className="space-y-2">
                  {currentLga.recommendedActions.map((action, i) => (
                    <div
                      key={i}
                      className="rounded-lg bg-[#111B2B]/70 border border-white/5 flex items-start gap-2.5 text-xs sm:text-[12.5px]"
                      style={{ padding: '12px 16px', borderRadius: '10px' }}
                    >
                      <CheckCircle2 size={15} className="text-[#00E599] shrink-0 mt-0.5" />
                      <span className="text-[#D1D9E6] leading-relaxed">{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Action Dispatch Button */}
            <div className="pt-4 border-t border-white/10 mt-auto">
              <button
                type="button"
                onClick={() => handleActionDispatch(currentLga.id)}
                className={`w-full rounded-xl text-xs sm:text-[13px] font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all cursor-pointer select-none shadow-md ${
                  dispatchedActions[currentLga.id]
                    ? 'bg-[#00E599] text-black shadow-[0_0_15px_#00E599]'
                    : 'bg-[#00F0FF] hover:bg-[#38F2FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                }`}
                style={{ minHeight: '46px', padding: '12px 24px', borderRadius: '10px' }}
              >
                {dispatchedActions[currentLga.id] ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>{currentLga.dispatchedFeedback}</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>{currentLga.actionBtnText}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Live Grassroots Listening Feed with Filters ── */}
      <div
        className="command-card flex flex-col gap-6"
        style={{
          padding: '32px 36px',
          borderRadius: '18px',
          background: '#0C1420',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="flex items-center gap-3.5">
            <div
              className="rounded-xl bg-[#00E599]/10 border border-[#00E599]/30 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '44px', height: '44px', borderRadius: '12px' }}
            >
              <Radio size={20} className="text-[#00E599]" />
            </div>
            <div>
              <h3 className="text-xs sm:text-[14px] font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                Live Grassroots Electorate Pulse & Media Monitoring
              </h3>
              <p className="text-xs text-[#8A9BB8] mt-1">Real-time social feeds, radio call-ins, and agent dispatches</p>
            </div>
          </div>

          {/* Social Filter Tabs */}
          <div
            className="flex items-center gap-2 rounded-xl bg-[#070D18] border border-white/15 shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)] shrink-0"
            style={{ padding: '6px 8px', borderRadius: '12px' }}
          >
            {(['all', 'positive', 'neutral', 'negative'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSocialFeedFilter(tab)}
                className={`inline-flex items-center justify-center min-w-[70px] rounded-lg text-xs font-bold tracking-wider uppercase transition-all cursor-pointer select-none ${
                  socialFeedFilter === tab
                    ? 'bg-[#00F0FF] text-[#060B14] font-black shadow-[0_0_14px_rgba(0,240,255,0.4)] ring-1 ring-[#00F0FF]/80'
                    : 'text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/[0.08]'
                }`}
                style={{ height: '38px', padding: '0 16px', borderRadius: '8px', lineHeight: '1.4' }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFeed.map((item, idx) => {
            const isPos = item.sentiment === 'Positive';
            const isNeg = item.sentiment === 'Negative';
            const badgeBg = isPos
              ? 'bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/30'
              : isNeg
                ? 'bg-[#FF4D6D]/15 text-[#FF4D6D] border border-[#FF4D6D]/30'
                : 'bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/30';

            return (
              <div
                key={idx}
                onClick={() => setSelectedLgaId(item.lgaId)}
                className="rounded-xl bg-[#080E1A] border border-white/10 hover:border-[#00F0FF]/40 transition-all flex flex-col justify-between cursor-pointer group shadow-sm hover:shadow-xl hover:bg-[#0C1420]"
                style={{ padding: '24px 26px', borderRadius: '16px', minHeight: '190px' }}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-[#00F0FF] text-xs sm:text-[12.5px]">{item.source}</span>
                    <span className="text-[11px] text-[#8A9BB8] flex items-center gap-1.5">
                      <Clock size={11} />
                      <span>{item.time}</span>
                    </span>
                  </div>
                  <div className="text-[11px] text-[#8A9BB8] mb-3">{item.channel}</div>

                  <p className="text-[#D1D9E6] text-xs sm:text-[13px] leading-relaxed mb-4">{item.text}</p>
                </div>

                <div className="flex items-center justify-between pt-3.5 mt-auto border-t border-white/10 text-xs">
                  <span className="font-bold text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors">
                    {item.lga}
                  </span>
                  <span
                    className={`inline-flex items-center justify-center font-bold uppercase leading-normal select-none ${badgeBg}`}
                    style={{ padding: '5px 12px', borderRadius: '6px', fontSize: '10.5px' }}
                  >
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
