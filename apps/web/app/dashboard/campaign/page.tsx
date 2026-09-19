'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Megaphone,
  Radio,
  Users,
  Heart,
  MessageSquare,
  TrendingUp,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  Send,
  Zap,
  Clock,
  Sparkles,
  Compass,
  Calendar,
  Plus,
  Search,
  Filter,
  BarChart3,
  Home,
  CheckCircle,
  Smartphone,
  ChevronRight,
  X,
  Layers,
  Activity,
  UserCheck,
  Phone,
  ShieldCheck,
  Info,
} from 'lucide-react';
import {
  PollingUnitHouseholdIntel,
  CampaignActivityItem,
  GroundFieldAgent,
  MockElectionPUItem,
  PU_HOUSEHOLD_INTEL,
  INITIAL_CAMPAIGN_ACTIVITIES,
  GROUND_FIELD_AGENTS,
  MOCK_ELECTION_PU_DATA,
} from '@/lib/campaign-operations-data';

export default function CampaignPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-[#8B9AB5]">Loading Ground Campaign Intelligence...</div>}>
      <CampaignSentimentContent />
    </Suspense>
  );
}

interface LgaSentimentPreset {
  id: string;
  name: string;
  d: string;
  labelX: number;
  labelY: number;
  fillColor: string;
  strokeColor: string;
  topGrievance: string;
  vulnerabilityDetail: string;
  recommendedActions: string[];
  actionBtnText: string;
  dispatchedFeedback: string;
}

const LGA_SENTIMENT_PRESETS: Record<string, LgaSentimentPreset> = {
  Umunneochi: {
    id: 'lga_umunneochi',
    name: 'Umunneochi',
    d: 'M 70,55 L 175,35 L 205,100 L 140,150 L 60,110 Z',
    labelX: 130,
    labelY: 90,
    fillColor: 'rgba(255, 77, 109, 0.22)',
    strokeColor: '#FF4D6D',
    topGrievance: 'Inter-communal market access disputes & rural feeder road neglect in Isuochi.',
    vulnerabilityDetail:
      'Opposition capitalizing on delayed transit infrastructure. 4 border wards (Isuochi I & II) show high undecided voter share (30%+). Immediate boots-on-the-ground required.',
    recommendedActions: [
      'Surge 35 rapid-canvassing field workers into Isuochi market hubs.',
      'Broadcast targeted radio commitments on agrarian transit subsidies on Vision FM.',
      'Deploy localized voter escort transport to counter remote polling distance.',
    ],
    actionBtnText: 'Deploy Emergency Canvassers to Umunneochi',
    dispatchedFeedback: '35 Reserve Canvassers Deployed to Umunneochi Wards',
  },
  Ohafia: {
    id: 'lga_ohafia',
    name: 'Ohafia',
    d: 'M 265,50 L 375,60 L 415,130 L 330,150 L 270,120 Z',
    labelX: 335,
    labelY: 95,
    fillColor: 'rgba(245, 183, 43, 0.22)',
    strokeColor: '#F5B72B',
    topGrievance: 'Disinformation regarding polling unit relocations in Ebem Ward 7 & collation transparency.',
    vulnerabilityDetail:
      'Audited variance in Ebem Ward 7 sparked social media rumors. Electorate confidence wavering in youth demographic. Requires rapid door-to-door clarification.',
    recommendedActions: [
      'Air official INEC accreditation clarification across Vision FM Abia North.',
      'Place certified legal observers at Ebem collation center for public transparency.',
      'Engage traditional youth councils with certified PVC verification data.',
    ],
    actionBtnText: 'Schedule Radio Clarification & Deploy Ebem Observers',
    dispatchedFeedback: 'Clarification Broadcast Scheduled on Vision FM for Ebem',
  },
  Isuikwuato: {
    id: 'lga_isuikwuato',
    name: 'Isuikwuato',
    d: 'M 175,35 L 265,50 L 270,120 L 205,100 Z',
    labelX: 220,
    labelY: 75,
    fillColor: 'rgba(245, 183, 43, 0.20)',
    strokeColor: '#F5B72B',
    topGrievance: 'Fertilizer subsidy voucher distribution delays among Uturu agrarian workers.',
    vulnerabilityDetail:
      'Uturu Ward 10 is competitive with strong opposition mobilization among farm workers. High concentration of swing voters awaiting economic guarantees.',
    recommendedActions: [
      'Deliver emergency agrarian input pledge via local cooperative unions.',
      'Mobilize student union leaders at Abia State University (Uturu campus).',
      'Deploy 20 motorcade sound-trucks for afternoon get-out-the-vote push.',
    ],
    actionBtnText: 'Dispatch Agrarian Outreach Unit to Uturu',
    dispatchedFeedback: 'Agrarian Advisory Field Unit Dispatched to Uturu Wards',
  },
  Arochukwu: {
    id: 'lga_arochukwu',
    name: 'Arochukwu',
    d: 'M 330,150 L 415,130 L 455,220 L 385,260 L 295,235 Z',
    labelX: 375,
    labelY: 195,
    fillColor: 'rgba(0, 229, 153, 0.18)',
    strokeColor: '#00E599',
    topGrievance: 'Cellular network black spots causing transmission delay fears in Ward 12.',
    vulnerabilityDetail:
      'Solid lead across Aro North and Ututu wards. Main bottleneck is collation transport and communication dead zones near Abam river crossings.',
    recommendedActions: [
      'Provide backup satellite uplinks to Ward 12 collation officers.',
      'Station standby four-wheel drive retrieval vehicles at river crossings.',
      'Maintain continuous party agent presence at ward collation desk.',
    ],
    actionBtnText: 'Deploy Satellite Comms Bridge to Ward 12',
    dispatchedFeedback: 'Satellite Uplink Bridge Activated for Ward 12 Collators',
  },
  Bende: {
    id: 'lga_bende',
    name: 'Bende',
    d: 'M 140,150 L 270,120 L 330,150 L 295,235 L 160,230 Z',
    labelX: 230,
    labelY: 175,
    fillColor: 'rgba(0, 229, 153, 0.24)',
    strokeColor: '#00E599',
    topGrievance: 'Voter queue congestion in high-density polling units & cocoa plant guarantees.',
    vulnerabilityDetail:
      'Dominant party favorability across Item, Alayi, and Igbere wards. Key operational priority is queue management, ballot protection, and farmer input delivery.',
    recommendedActions: [
      'Distribute water and crowd relief packs to long voting queues.',
      'Ensure prompt biometric verification without polling agent interference.',
      'Prepare celebratory rally coordination teams for post-collation.',
    ],
    actionBtnText: 'Deploy Queue Support Logistics to Bende Central',
    dispatchedFeedback: 'Crowd Support & Relief Packs Dispatched to Bende Units',
  },
};

const ALL_DISTRICT_PRESET = {
  id: 'district_all',
  name: 'All Abia North',
  topGrievance: 'Collation center transparency, rural feeder road repair, and agrarian subsidy delivery.',
  vulnerabilityDetail:
    'Overall district trajectory is favorable. Primary swing battlegrounds are Isuochi (Umunneochi) and Ebem (Ohafia), where active opposition messaging requires rapid boots-on-the-ground clarification.',
  recommendedActions: [
    'Maintain continuous live synchronization across all 13 priority Polling Units via Agent Mobile App.',
    'Surge 35 rapid-response canvassers to Umunneochi and Ohafia swing wards.',
    'Broadcast district-wide civic education addressing collation transparency on Vision FM Abia North.',
  ],
  actionBtnText: 'Dispatch District-Wide Directive to All Ground Terminals',
  dispatchedFeedback: 'Directives Broadcast to All 13 Mobile Terminals Across Abia North',
};

function CampaignSentimentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Filters & Selected State
  const [selectedLgaFilter, setSelectedLgaFilter] = useState<string>('All');
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [dispatchedActions, setDispatchedActions] = useState<Record<string, boolean>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sub-View Mode Inside Campaign Operations
  const [fieldViewMode, setFieldViewMode] = useState<
    'pu_register' | 'geo_radar' | 'agent_directory' | 'activities' | 'ground_pulse'
  >('pu_register');

  // Ground Campaign Data State (Fed by Mobile Agents)
  const [activities, setActivities] = useState<CampaignActivityItem[]>(INITIAL_CAMPAIGN_ACTIVITIES);
  const [puHouseholds, setPuHouseholds] = useState<PollingUnitHouseholdIntel[]>(PU_HOUSEHOLD_INTEL);
  const [groundAgents, setGroundAgents] = useState<GroundFieldAgent[]>(GROUND_FIELD_AGENTS);

  // Modals
  const [isAddActivityOpen, setIsAddActivityOpen] = useState<boolean>(false);
  const [isAddAgentOpen, setIsAddAgentOpen] = useState<boolean>(false);

  // Form State for Logging Field Activity
  const [newTitle, setNewTitle] = useState<string>('');
  const [newType, setNewType] = useState<CampaignActivityItem['activityType']>('Town Hall');
  const [newLga, setNewLga] = useState<string>('Ohafia');
  const [newWard, setNewWard] = useState<string>('Ward 7 (Asaga/Ohafor)');
  const [newVenue, setNewVenue] = useState<string>('');
  const [newDate, setNewDate] = useState<string>('Sep 22, 2027');
  const [newAttendance, setNewAttendance] = useState<number>(2500);
  const [newConvinced, setNewConvinced] = useState<number>(850);
  const [newFeedback, setNewFeedback] = useState<string>('');

  // Form State for Registering / Assigning an Agent
  const [regAgentName, setRegAgentName] = useState<string>('');
  const [regAgentPhone, setRegAgentPhone] = useState<string>('');
  const [regAgentRole, setRegAgentRole] = useState<PollingUnitHouseholdIntel['agentRole']>('PU Lead Agent');
  const [regAgentLga, setRegAgentLga] = useState<string>('Ohafia');
  const [regAgentWard, setRegAgentWard] = useState<string>('Ward 7 (Asaga/Ohafor)');
  const [regAgentPuId, setRegAgentPuId] = useState<string>('PU-0299');
  const [regAgentPuName, setRegAgentPuName] = useState<string>('Asaga Town Square');
  const [regRegisteredVoters, setRegRegisteredVoters] = useState<number>(530);
  const [regHouseholds, setRegHouseholds] = useState<number>(175);

  // Live Grassroots Social / Call-in Filter
  const [socialFeedFilter, setSocialFeedFilter] = useState<'all' | 'positive' | 'neutral' | 'negative'>('all');

  // Sync LGA with URL search parameters
  useEffect(() => {
    const lgaParam = searchParams.get('lga');
    if (lgaParam) {
      const match = ['Ohafia', 'Bende', 'Umunneochi', 'Isuikwuato', 'Arochukwu'].find(
        (l) => l.toLowerCase() === lgaParam.toLowerCase()
      );
      if (match) {
        setSelectedLgaFilter(match);
      }
    }
  }, [searchParams]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleActionDispatch = (key: string) => {
    setDispatchedActions((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setDispatchedActions((prev) => ({ ...prev, [key]: false }));
    }, 4500);
  };

  // Submit New Activity
  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newVenue) return;

    const newAct: CampaignActivityItem = {
      id: `ACT-00${activities.length + 1}`,
      title: newTitle,
      activityType: newType,
      lga: newLga,
      ward: newWard,
      venue: newVenue,
      date: newDate,
      time: '11:00 AM - 3:00 PM',
      reportingAgent: 'Ground Field Agent (Agent ID: AGT-MOB)',
      agentRole: 'Field Canvasser Lead',
      attendanceMobilized: Number(newAttendance),
      convincedVoters: Number(newConvinced),
      sentimentShift: '+5.5% Support Swing',
      fieldFeedback: newFeedback || 'Direct doorstep feedback logged and synced via agent mobile terminal.',
      status: 'Completed & Synced',
      mobileDeviceSync: {
        deviceId: 'MBL-AGT-LIVE',
        gpsLocation: 'Geotagged & Audited',
        syncTime: 'Just now via Agent Mobile App',
      },
    };

    setActivities([newAct, ...activities]);
    setIsAddActivityOpen(false);
    setNewTitle('');
    setNewVenue('');
    setNewFeedback('');
    showToast(`Logged & Synced: ${newAct.title}`);
  };

  // Register / Assign Agent
  const handleRegisterAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regAgentName || !regAgentPhone || !regAgentPuName) return;

    const generatedDeviceId = `MBL-AGT-${regAgentLga.substring(0, 2).toUpperCase()}${Math.floor(10 + Math.random() * 90)}`;

    const newPuItem: PollingUnitHouseholdIntel = {
      id: `PUH-${Date.now()}`,
      puId: regAgentPuId,
      puName: regAgentPuName,
      ward: regAgentWard,
      wardId: `ward_${regAgentLga.substring(0, 2).toLowerCase()}_${Math.floor(Math.random() * 10)}`,
      lga: regAgentLga,
      registeredVoters: Number(regRegisteredVoters),
      totalHouseholds: Number(regHouseholds),
      canvassedHouseholds: Math.round(Number(regHouseholds) * 0.4),
      votersIdentified: Math.round(Number(regRegisteredVoters) * 0.45),
      pledgedVoters: Math.round(Number(regRegisteredVoters) * 0.3),
      undecidedVoters: Math.round(Number(regRegisteredVoters) * 0.1),
      oppositionVoters: Math.round(Number(regRegisteredVoters) * 0.05),
      assignedAgentName: regAgentName,
      assignedAgentPhone: regAgentPhone,
      agentRole: regAgentRole,
      agentDeviceId: generatedDeviceId,
      mobileRegistrationStatus: 'Registered via Mobile App',
      mobileAppSyncStatus: 'Live Synced',
      lastSyncTime: 'Just now via Agent Mobile App',
      topDoorstepIssue: 'Voter card collection verification & local community priorities',
    };

    const newAgentItem: GroundFieldAgent = {
      id: `AGT-${Date.now()}`,
      name: regAgentName,
      role: regAgentRole === 'PU Lead Agent' ? 'PU Ground Agent' : 'Canvasser',
      lga: regAgentLga,
      ward: regAgentWard,
      puAssigned: `${regAgentPuId} (${regAgentPuName})`,
      phone: regAgentPhone,
      agentDeviceId: generatedDeviceId,
      mobileRegistrationStatus: 'Registered via Mobile App',
      mobileAppStatus: 'Online / On Field',
      lastCheckIn: 'Just now',
      householdsContacted: newPuItem.canvassedHouseholds,
      votersPledged: newPuItem.pledgedVoters,
      activitiesConducted: 1,
      coveragePct: 40,
    };

    setPuHouseholds([newPuItem, ...puHouseholds]);
    setGroundAgents([newAgentItem, ...groundAgents]);
    setIsAddAgentOpen(false);
    setRegAgentName('');
    setRegAgentPhone('');
    showToast(`Agent ${regAgentName} successfully registered to ${regAgentPuId} (${regAgentLga} LGA)`);
  };

  // ── FILTERED DATA SETS ──
  const filteredPuHouseholds = puHouseholds.filter((pu) => {
    const matchesLga = selectedLgaFilter === 'All' || pu.lga.toLowerCase() === selectedLgaFilter.toLowerCase();
    const matchesSearch =
      searchKeyword === '' ||
      pu.puName.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      pu.puId.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      pu.ward.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      pu.assignedAgentName.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      pu.topDoorstepIssue.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesLga && matchesSearch;
  });

  const filteredActivities = activities.filter((act) => {
    const matchesLga = selectedLgaFilter === 'All' || act.lga.toLowerCase() === selectedLgaFilter.toLowerCase();
    const matchesSearch =
      searchKeyword === '' ||
      act.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      act.venue.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      act.reportingAgent.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      act.ward.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesLga && matchesSearch;
  });

  const filteredAgents = groundAgents.filter((agent) => {
    const matchesLga = selectedLgaFilter === 'All' || agent.lga.toLowerCase() === selectedLgaFilter.toLowerCase();
    const matchesSearch =
      searchKeyword === '' ||
      agent.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      agent.ward.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      agent.puAssigned.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesLga && matchesSearch;
  });

  // ── MATHEMATICAL DERIVATION: HOW CAMPAIGN CANVASSING DIRECTLY DETERMINES SENTIMENT ──
  const districtTotalActivities = activities.length;
  const districtTotalMobilized = activities.reduce((acc, a) => acc + a.attendanceMobilized, 0);
  const districtTotalConverted = activities.reduce((acc, a) => acc + a.convincedVoters, 0);

  const districtTotalHouseholds = puHouseholds.reduce((acc, p) => acc + p.totalHouseholds, 0);
  const districtCanvassedHouseholds = puHouseholds.reduce((acc, p) => acc + p.canvassedHouseholds, 0);
  const districtCanvassedPct =
    districtTotalHouseholds > 0 ? Math.round((districtCanvassedHouseholds / districtTotalHouseholds) * 100) : 0;

  const districtPledged = puHouseholds.reduce((acc, p) => acc + p.pledgedVoters, 0);
  const districtUndecided = puHouseholds.reduce((acc, p) => acc + p.undecidedVoters, 0);
  const districtOpposed = puHouseholds.reduce((acc, p) => acc + p.oppositionVoters, 0);
  const districtIdentified = puHouseholds.reduce((acc, p) => acc + p.votersIdentified, 0);

  const districtSentimentPct =
    districtIdentified > 0 ? ((districtPledged / districtIdentified) * 100).toFixed(1) : '74.1';

  // Currently Selected LGA Math
  const lgaPUs = selectedLgaFilter === 'All'
    ? puHouseholds
    : puHouseholds.filter((p) => p.lga.toLowerCase() === selectedLgaFilter.toLowerCase());

  const currentLgaRegistered = lgaPUs.reduce((acc, p) => acc + p.registeredVoters, 0);
  const currentLgaMappedHH = lgaPUs.reduce((acc, p) => acc + p.totalHouseholds, 0);
  const currentLgaCanvassedHH = lgaPUs.reduce((acc, p) => acc + p.canvassedHouseholds, 0);
  const currentLgaReachPct = currentLgaMappedHH > 0 ? Math.round((currentLgaCanvassedHH / currentLgaMappedHH) * 100) : 0;

  const currentLgaPledged = lgaPUs.reduce((acc, p) => acc + p.pledgedVoters, 0);
  const currentLgaUndecided = lgaPUs.reduce((acc, p) => acc + p.undecidedVoters, 0);
  const currentLgaOpposed = lgaPUs.reduce((acc, p) => acc + p.oppositionVoters, 0);
  const currentLgaIdentified = lgaPUs.reduce((acc, p) => acc + p.votersIdentified, 0);

  const currentLgaSentimentPct =
    currentLgaIdentified > 0 ? ((currentLgaPledged / currentLgaIdentified) * 100).toFixed(1) : '70.0';
  const currentLgaUndecidedPct =
    currentLgaIdentified > 0 ? ((currentLgaUndecided / currentLgaIdentified) * 100).toFixed(1) : '20.0';
  const currentLgaOpposedPct =
    currentLgaIdentified > 0 ? ((currentLgaOpposed / currentLgaIdentified) * 100).toFixed(1) : '10.0';

  const numSentiment = Number(currentLgaSentimentPct);
  const currentLgaStatus =
    numSentiment >= 70
      ? 'Stronghold Lead'
      : numSentiment >= 65
      ? 'Favorable Lead'
      : numSentiment >= 60
      ? 'Battleground'
      : 'Critical Help Needed';

  const currentLgaUrgency =
    numSentiment >= 65 ? 'healthy' : numSentiment >= 60 ? 'warning' : 'critical';

  const currentPreset =
    selectedLgaFilter === 'All'
      ? ALL_DISTRICT_PRESET
      : LGA_SENTIMENT_PRESETS[selectedLgaFilter] || ALL_DISTRICT_PRESET;

  const lgaActivities =
    selectedLgaFilter === 'All'
      ? activities
      : activities.filter((a) => a.lga.toLowerCase() === selectedLgaFilter.toLowerCase());
  const latestActivity = lgaActivities[0] || activities[0];

  // Media Feed
  const liveSocialFeed = [
    {
      source: 'Grassroots Radio Call-in',
      channel: 'Vision FM Abia North',
      time: '2 mins ago',
      lga: 'Umunneochi LGA',
      text: 'Callers in Isuochi demanding clarification on rural road repair timeline. Opposition agents active on phone lines.',
      sentiment: 'Negative' as const,
      polarityScore: '-64',
    },
    {
      source: 'Community Youth WhatsApp',
      channel: 'Ohafia Progressive Forum',
      time: '8 mins ago',
      lga: 'Ohafia LGA',
      text: 'Town hall rally impact is strong in Ebem! Over 1,800 voters signed the campaign infrastructure charter.',
      sentiment: 'Positive' as const,
      polarityScore: '+84',
    },
    {
      source: 'Social Media Pulse',
      channel: 'X / Twitter #AbiaNorthDecides',
      time: '14 mins ago',
      lga: 'Bende LGA',
      text: 'Tremendous turnout in Item Ward 3! Farmers cooperative endorses economic charter with 98% turnout expected.',
      sentiment: 'Positive' as const,
      polarityScore: '+88',
    },
    {
      source: 'Field Dispatch Sentinel',
      channel: 'Arochukwu Volunteer Network',
      time: '21 mins ago',
      lga: 'Arochukwu LGA',
      text: 'Ututu agricultural cooperative confirms unanimous endorsement of candidate economic manifesto.',
      sentiment: 'Positive' as const,
      polarityScore: '+82',
    },
    {
      source: 'Market Guild Assembly',
      channel: 'Uturu Traders Association',
      time: '32 mins ago',
      lga: 'Isuikwuato LGA',
      text: 'Traders association awaiting candidate pledge on grain transit tariffs before making collective voting declaration.',
      sentiment: 'Neutral' as const,
      polarityScore: '+5',
    },
  ];

  const filteredFeed = liveSocialFeed.filter((item) => {
    const matchesLga = selectedLgaFilter === 'All' || item.lga.toLowerCase().includes(selectedLgaFilter.toLowerCase());
    const matchesSentiment = socialFeedFilter === 'all' || item.sentiment.toLowerCase() === socialFeedFilter;
    return matchesLga && matchesSentiment;
  });

  return (
    <div className="flex flex-col gap-8 sm:gap-10 max-w-[1820px] mx-auto animate-command-fade w-full px-5 sm:px-8 lg:px-12 py-6 sm:py-8 pb-28">
      {/* ── Toast Notification Banner ── */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-[#00E599] text-[#060B14] px-6 py-4 rounded-2xl font-bold shadow-2xl animate-bounce">
          <CheckCircle size={20} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ── UNIFIED COMMAND HEADER: CAMPAIGN OPERATIONS & VOTER SENTIMENT PULSE ── */}
      <div
        className="rounded-2xl border-l-4 border-l-[#00F0FF] flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden shadow-2xl"
        style={{
          padding: '32px 38px',
          borderRadius: '22px',
          background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 24px rgba(0, 240, 255, 0.05)',
        }}
      >
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex items-center gap-5">
          <div
            className="rounded-2xl bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-[#00F0FF] flex items-center justify-center shrink-0 shadow-inner"
            style={{ width: '58px', height: '58px' }}
          >
            <Megaphone size={30} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                GROUND CAMPAIGN OPERATIONS & DOORSTEP SENTIMENT PULSE
              </h2>
              <span
                className="inline-flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/40 leading-none select-none shadow-sm"
                style={{ padding: '7px 14px', borderRadius: '8px' }}
              >
                <Smartphone size={13} />
                <span>Live Ground Mobile Terminal Feed</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#8B9AB5] mt-1.5 leading-relaxed max-w-4xl">
              Door-to-door household canvassing, registered voter pledges, and field agent doorstep reports directly calculate live voter sentiment across every Polling Unit, Ward, and LGA.
            </p>
          </div>
        </div>

        {/* Live Operational Health Ticker */}
        <div className="relative z-10 flex items-center gap-4 bg-[#070D18]/90 border border-white/10 rounded-xl px-5 py-3.5 shrink-0">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-[#8A9BB8] tracking-wider">District Favorability</span>
            <span className="text-base font-black font-mono-num text-[#00E599] flex items-center gap-1">
              <Heart size={14} className="fill-[#00E599]" />
              <span>{districtSentimentPct}% Favorable</span>
            </span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-[#8A9BB8] tracking-wider">Boots on Ground</span>
            <span className="text-base font-black font-mono-num text-[#00F0FF] flex items-center gap-1">
              <UserCheck size={14} />
              <span>{puHouseholds.length} Units Synced</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── TOP 4 EXECUTIVE METRIC CARDS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {/* Metric 1: Campaign Activities */}
        <div
          className="flex flex-col justify-between border-l-4 border-l-[#F5B72B] shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          style={{
            padding: '26px 30px',
            borderRadius: '20px',
            background: '#0B132B',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            minHeight: '155px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#F5B72B] uppercase tracking-wider flex items-center gap-2">
              <Megaphone size={16} />
              <span>Activities Conducted</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[11px] font-black uppercase tracking-wider bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/40 leading-none select-none shadow-sm"
              style={{ padding: '7px 16px', borderRadius: '8px', minHeight: '28px' }}
            >
              +{districtTotalConverted.toLocaleString()} CONVERTED
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#F3F6FC] font-mono-num my-1">
            {districtTotalActivities} <span className="text-base font-normal text-[#8A9BB8]">Ground Events</span>
          </div>
          <div className="text-xs text-[#8A9BB8] leading-relaxed">
            {districtTotalMobilized.toLocaleString()} verified citizens reached across rallies, town halls & walks
          </div>
        </div>

        {/* Metric 2: Household Canvassing Penetration */}
        <div
          className="flex flex-col justify-between border-l-4 border-l-[#00E599] shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          style={{
            padding: '26px 30px',
            borderRadius: '20px',
            background: '#0B132B',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            minHeight: '155px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#00E599] uppercase tracking-wider flex items-center gap-2">
              <Home size={16} />
              <span>Households Canvassed</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[11px] font-black uppercase tracking-wider bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/40 leading-none select-none shadow-sm"
              style={{ padding: '7px 16px', borderRadius: '8px', minHeight: '28px' }}
            >
              {districtCanvassedPct}% REACH
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#00E599] font-mono-num my-1">
            {districtCanvassedHouseholds.toLocaleString()}{' '}
            <span className="text-base font-normal text-[#8A9BB8]">/ {districtTotalHouseholds.toLocaleString()}</span>
          </div>
          <div className="text-xs text-[#8A9BB8] leading-relaxed">
            {districtPledged.toLocaleString()} pledged • {districtUndecided.toLocaleString()} swing • {districtOpposed.toLocaleString()} opposed
          </div>
        </div>

        {/* Metric 3: Doorstep Voter Sentiment Reading */}
        <div
          className="flex flex-col justify-between border-l-4 border-l-[#00F0FF] shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          style={{
            padding: '26px 30px',
            borderRadius: '20px',
            background: '#0B132B',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            minHeight: '155px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#00F0FF] uppercase tracking-wider flex items-center gap-2">
              <Radio size={16} />
              <span>Doorstep Voter Sentiment</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[11px] font-black uppercase tracking-wider bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/40 leading-none select-none shadow-sm"
              style={{ padding: '7px 16px', borderRadius: '8px', minHeight: '28px' }}
            >
              STABLE LEAD
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#00F0FF] font-mono-num my-1">
            {districtSentimentPct}% <span className="text-base font-normal text-[#8A9BB8]">Favorable</span>
          </div>
          <div className="flex items-center gap-1.5 w-full bg-[#060B14] h-2 rounded-full overflow-hidden my-1">
            <div className="bg-[#00E599] h-full" style={{ width: `${districtSentimentPct}%` }} title="Pledged" />
            <div className="bg-[#F5B72B] h-full" style={{ width: '18%' }} title="Undecided Swing" />
            <div className="bg-[#FF4D6D] h-full" style={{ width: '8%' }} title="Opposed" />
          </div>
          <div className="text-xs text-[#8A9BB8] flex items-center justify-between">
            <span>Derived from {districtIdentified.toLocaleString()} canvassed voters</span>
            <span className="text-[#00E599] font-bold font-mono-num">+{districtPledged} Pledged</span>
          </div>
        </div>

        {/* Metric 4: Assigned Ground Field Agents */}
        <div
          className="flex flex-col justify-between border-l-4 border-l-[#A78BFA] shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          style={{
            padding: '26px 30px',
            borderRadius: '20px',
            background: '#0B132B',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            minHeight: '155px',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-[#A78BFA] uppercase tracking-wider flex items-center gap-2">
              <UserCheck size={16} />
              <span>Assigned Field Agents</span>
            </span>
            <span
              className="inline-flex items-center justify-center text-[11px] font-black uppercase tracking-wider bg-[#A78BFA]/15 text-[#A78BFA] border border-[#A78BFA]/40 leading-none select-none shadow-sm"
              style={{ padding: '7px 16px', borderRadius: '8px', minHeight: '28px' }}
            >
              LIVE SYNCED
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#A78BFA] font-mono-num my-1">
            {puHouseholds.length} <span className="text-base font-normal text-[#8A9BB8]">Units Assigned</span>
          </div>
          <div className="text-xs text-[#8A9BB8] leading-relaxed">
            Assigned across all 5 LGAs feeding voter tallies & doorstep grievances
          </div>
        </div>
      </div>

      {/* ── LGA FILTER & SUB-VIEW SWITCHER CONTROL DECK ── */}
      <div
        className="flex flex-col gap-5 shadow-2xl"
        style={{
          padding: '28px 34px',
          borderRadius: '22px',
          background: '#0B1324',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
        }}
      >
        {/* Tier 1: LGA Filter Pills + Quick Action Modal Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-white/10">
          {/* LGA Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-black text-[#8A9BB8] uppercase tracking-wider mr-1.5 flex items-center gap-2">
              <Filter size={15} />
              <span>LGA Filter:</span>
            </span>
            {['All', 'Ohafia', 'Bende', 'Umunneochi', 'Isuikwuato', 'Arochukwu'].map((lga) => {
              const isSelected = selectedLgaFilter === lga;
              return (
                <button
                  key={lga}
                  type="button"
                  onClick={() => setSelectedLgaFilter(lga)}
                  className={`inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase transition-all cursor-pointer select-none active:scale-[0.98] ${
                    isSelected
                      ? 'bg-[#F5B72B] text-[#060B14] font-black shadow-[0_0_16px_rgba(245,183,43,0.45)] ring-1 ring-[#F5B72B]'
                      : 'bg-[#060B14] text-[#8A9BB8] hover:text-white border border-white/10 hover:border-white/20'
                  }`}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '10px',
                    minHeight: '40px',
                  }}
                >
                  {lga === 'All' ? 'All Abia North' : `${lga} LGA`}
                </button>
              );
            })}
          </div>

          {/* Action Buttons (Spacious, Elegantly Padded, Exactly Matching Header Button Styling) */}
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsAddAgentOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 bg-[#00F0FF] hover:bg-[#38F2FF] text-[#060B14] font-black text-xs uppercase tracking-wider cursor-pointer transition-all duration-150 select-none shadow-[0_0_18px_rgba(0,240,255,0.35)] active:scale-[0.98]"
              style={{
                padding: '10px 22px',
                borderRadius: '10px',
                minHeight: '42px',
              }}
            >
              <UserCheck size={16} className="shrink-0 text-[#060B14]" />
              <span>+ Register Agent to Unit</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAddActivityOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 bg-[#F5B72B] hover:bg-[#FFC74D] text-[#060B14] font-black text-xs uppercase tracking-wider cursor-pointer transition-all duration-150 select-none shadow-[0_0_18px_rgba(245,183,43,0.35)] active:scale-[0.98]"
              style={{
                padding: '10px 22px',
                borderRadius: '10px',
                minHeight: '42px',
              }}
            >
              <Plus size={16} className="shrink-0 text-[#060B14]" />
              <span>+ Log Field Activity</span>
            </button>
          </div>
        </div>

        {/* Tier 2: Sub-View Mode Navigation Tabs (Spacious, Clean, Never Wrapped or Overlapping) */}
        <div
          className="flex items-center gap-3 overflow-x-auto custom-scrollbar bg-[#060B14] border border-white/10"
          style={{
            padding: '8px 10px',
            borderRadius: '14px',
          }}
        >
          <button
            type="button"
            onClick={() => setFieldViewMode('pu_register')}
            className={`whitespace-nowrap inline-flex items-center justify-center gap-2 text-xs font-bold uppercase transition-all cursor-pointer select-none active:scale-[0.98] ${
              fieldViewMode === 'pu_register'
                ? 'bg-[#00E599] text-[#060B14] font-black shadow-[0_0_16px_rgba(0,229,153,0.45)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/[0.06]'
            }`}
            style={{
              padding: '10px 22px',
              borderRadius: '10px',
              minHeight: '42px',
            }}
          >
            PU & Household Register
          </button>
          <button
            type="button"
            onClick={() => setFieldViewMode('geo_radar')}
            className={`whitespace-nowrap inline-flex items-center justify-center gap-2 text-xs font-bold uppercase transition-all cursor-pointer select-none active:scale-[0.98] ${
              fieldViewMode === 'geo_radar'
                ? 'bg-[#00F0FF] text-[#060B14] font-black shadow-[0_0_16px_rgba(0,240,255,0.45)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/[0.06]'
            }`}
            style={{
              padding: '10px 22px',
              borderRadius: '10px',
              minHeight: '42px',
            }}
          >
            Territory Sentiment Radar
          </button>
          <button
            type="button"
            onClick={() => setFieldViewMode('agent_directory')}
            className={`whitespace-nowrap inline-flex items-center justify-center gap-2 text-xs font-bold uppercase transition-all cursor-pointer select-none active:scale-[0.98] ${
              fieldViewMode === 'agent_directory'
                ? 'bg-[#A78BFA] text-[#060B14] font-black shadow-[0_0_16px_rgba(167,139,250,0.45)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/[0.06]'
            }`}
            style={{
              padding: '10px 22px',
              borderRadius: '10px',
              minHeight: '42px',
            }}
          >
            Agent Directory by LGA/Ward
          </button>
          <button
            type="button"
            onClick={() => setFieldViewMode('activities')}
            className={`whitespace-nowrap inline-flex items-center justify-center gap-2 text-xs font-bold uppercase transition-all cursor-pointer select-none active:scale-[0.98] ${
              fieldViewMode === 'activities'
                ? 'bg-[#F5B72B] text-[#060B14] font-black shadow-[0_0_16px_rgba(245,183,43,0.45)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/[0.06]'
            }`}
            style={{
              padding: '10px 22px',
              borderRadius: '10px',
              minHeight: '42px',
            }}
          >
            Activities Ledger
          </button>
          <button
            type="button"
            onClick={() => setFieldViewMode('ground_pulse')}
            className={`whitespace-nowrap inline-flex items-center justify-center gap-2 text-xs font-bold uppercase transition-all cursor-pointer select-none active:scale-[0.98] ${
              fieldViewMode === 'ground_pulse'
                ? 'bg-[#FF4D6D] text-white font-black shadow-[0_0_16px_rgba(255,77,109,0.45)]'
                : 'text-[#8A9BB8] hover:text-white hover:bg-white/[0.06]'
            }`}
            style={{
              padding: '10px 22px',
              borderRadius: '10px',
              minHeight: '42px',
            }}
          >
            Radio & Community Pulse
          </button>
        </div>
      </div>

      {/* ── INTERACTIVE LGA OPERATIONS & VOTER SENTIMENT INTEL CARD (DYNAMICALLY LINKED) ── */}
      <div
        className="flex flex-col lg:flex-row items-stretch justify-between gap-8 lg:gap-12 relative overflow-hidden shadow-2xl"
        style={{
          padding: '36px 42px',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, #0B1629 0%, #081222 100%)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.5), 0 0 24px rgba(0, 240, 255, 0.04)',
        }}
      >
        {/* Left Column: LGA Calculated Doorstep Sentiment Pulse */}
        <div className="flex flex-col gap-6 lg:w-5/12 pr-0 lg:pr-10 border-b lg:border-b-0 lg:border-r border-white/10 pb-8 lg:pb-0">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-lg sm:text-2xl font-black text-white uppercase tracking-wider font-display">
                  {currentPreset.name} {selectedLgaFilter !== 'All' ? 'LGA' : ''}
                </span>
                <span
                  className={`inline-flex items-center justify-center gap-2 text-[11.5px] font-black uppercase tracking-wider select-none shrink-0 shadow-sm ${
                    currentLgaUrgency === 'critical'
                      ? 'bg-[#FF4D6D]/15 text-[#FF4D6D] shadow-[0_0_14px_rgba(255,77,109,0.18)]'
                      : currentLgaUrgency === 'warning'
                      ? 'bg-[#F5B72B]/15 text-[#F5B72B] shadow-[0_0_14px_rgba(245,183,43,0.18)]'
                      : 'bg-[#00E599]/15 text-[#00E599] shadow-[0_0_14px_rgba(0,229,153,0.18)]'
                  }`}
                  style={{
                    border:
                      currentLgaUrgency === 'critical'
                        ? '1.5px solid rgba(255, 77, 109, 0.5)'
                        : currentLgaUrgency === 'warning'
                        ? '1.5px solid rgba(245, 183, 43, 0.5)'
                        : '1.5px solid rgba(0, 229, 153, 0.5)',
                    padding: '8px 18px',
                    borderRadius: '8px',
                    minHeight: '34px',
                    lineHeight: 1,
                  }}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      currentLgaUrgency === 'critical'
                        ? 'bg-[#FF4D6D] animate-pulse'
                        : currentLgaUrgency === 'warning'
                        ? 'bg-[#F5B72B] animate-pulse'
                        : 'bg-[#00E599]'
                    }`}
                  />
                  <span>{currentLgaStatus}</span>
                </span>
              </div>
              <div className="text-right">
                <div className="text-3xl sm:text-4xl font-black font-mono-num text-[#00F0FF]">
                  {currentLgaSentimentPct}%
                </div>
                <div className="text-[10px] text-[#8A9BB8] uppercase font-bold tracking-wider mt-0.5">Doorstep Favorability</div>
              </div>
            </div>

            <p className="text-xs text-[#8A9BB8] leading-relaxed mt-1">
              Calculated directly from {currentLgaCanvassedHH.toLocaleString()} canvassed households across {lgaPUs.length} Polling Units.
            </p>

            {/* Segmented Doorstep Voter Distribution Bar */}
            <div className="my-6">
              <div className="flex items-center justify-between text-xs mb-2 font-bold">
                <span className="text-[#00E599]">+{currentLgaPledged} Pledged ({currentLgaSentimentPct}%)</span>
                <span className="text-[#F5B72B]">{currentLgaUndecided} Swing ({currentLgaUndecidedPct}%)</span>
                <span className="text-[#FF4D6D]">{currentLgaOpposed} Opp ({currentLgaOpposedPct}%)</span>
              </div>
              <div className="flex items-center h-3.5 w-full bg-[#060B14] rounded-full overflow-hidden border border-white/10 p-0.5 shadow-inner">
                <div className="bg-[#00E599] h-full rounded-l-full transition-all duration-500" style={{ width: `${currentLgaSentimentPct}%` }} />
                <div className="bg-[#F5B72B] h-full transition-all duration-500" style={{ width: `${currentLgaUndecidedPct}%` }} />
                <div className="bg-[#FF4D6D] h-full rounded-r-full transition-all duration-500" style={{ width: `${currentLgaOpposedPct}%` }} />
              </div>
            </div>

            {/* Quick Canvassing Stats Grid with Generous Padding */}
            <div className="grid grid-cols-3 gap-3.5 text-center text-xs mt-4">
              <div className="bg-[#060B14] border border-white/10 p-4 rounded-xl shadow-sm">
                <div className="text-[10px] text-[#8A9BB8] uppercase font-bold tracking-wider">Registered (INEC)</div>
                <div className="font-mono-num font-black text-white text-base mt-1">
                  {currentLgaRegistered.toLocaleString()}
                </div>
              </div>
              <div className="bg-[#060B14] border border-white/10 p-4 rounded-xl shadow-sm">
                <div className="text-[10px] text-[#8A9BB8] uppercase font-bold tracking-wider">Households Reached</div>
                <div className="font-mono-num font-black text-[#00E599] text-base mt-1">
                  {currentLgaReachPct}%
                </div>
              </div>
              <div className="bg-[#060B14] border border-white/10 p-4 rounded-xl shadow-sm">
                <div className="text-[10px] text-[#8A9BB8] uppercase font-bold tracking-wider">Assigned Agents</div>
                <div className="font-mono-num font-black text-[#00F0FF] text-base mt-1">
                  {lgaPUs.length} Units
                </div>
              </div>
            </div>

            {/* Latest Field Activity & Grievance Alert Ticker */}
            <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5B72B]">
                  <Activity size={14} className="text-[#F5B72B] animate-pulse" />
                  <span>Latest Field Activity & Ground Report</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFieldViewMode('activities')}
                  className="text-[11px] font-bold text-[#8A9BB8] hover:text-[#F5B72B] flex items-center gap-1 cursor-pointer transition-colors select-none"
                >
                  <span>View Activities Ledger</span>
                  <ChevronRight size={13} />
                </button>
              </div>

              {latestActivity ? (
                <div className="bg-[#060B14] border border-white/10 hover:border-[#F5B72B]/35 p-4 rounded-xl flex flex-col gap-2.5 transition-all shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-white font-bold text-xs sm:text-[13px] leading-snug">
                        {latestActivity.title}
                      </div>
                      <div className="text-[11px] text-[#8A9BB8] mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-[#00F0FF] font-semibold">{latestActivity.ward}</span>
                        <span>•</span>
                        <span className="text-[#D1D9E6]">{latestActivity.venue}</span>
                        <span>•</span>
                        <span className="font-mono-num text-white">{latestActivity.date}</span>
                      </div>
                    </div>
                    <span
                      className="shrink-0 text-[10.5px] font-bold uppercase px-2.5 py-1 rounded-md bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/30 whitespace-nowrap"
                    >
                      {latestActivity.activityType}
                    </span>
                  </div>

                  {/* Field Feedback Snippet */}
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-3 text-[11.5px] text-[#D1D9E6] leading-relaxed">
                    <strong className="text-[#F5B72B]">Doorstep Voter Feedback:</strong> {latestActivity.fieldFeedback}
                  </div>

                  {/* Mini Footnote with Reporter & Mobile Device Sync */}
                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/5 text-[#8A9BB8]">
                    <span className="flex items-center gap-1.5 truncate">
                      <UserCheck size={12} className="text-[#00E599] shrink-0" />
                      <span>Reporting Agent: <strong className="text-white">{latestActivity.reportingAgent}</strong></span>
                    </span>
                    <span className="text-[#00E599] font-bold font-mono-num shrink-0">
                      +{latestActivity.convincedVoters.toLocaleString()} Pledged ({latestActivity.sentimentShift})
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-[#060B14] border border-white/10 p-4 rounded-xl text-center text-xs text-[#8A9BB8]">
                  No ground activities logged yet for this area.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Doorstep Grievance & Tactical Ground Directive */}
        <div className="flex flex-col gap-6 lg:w-7/12 pl-0 lg:pl-4 justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#FF4D6D] uppercase tracking-wider mb-2.5">
              <AlertTriangle size={16} />
              <span>Primary Grievance Identified on Ground Doorsteps</span>
            </div>
            <div
              className="bg-[#060B14] border border-white/10 text-xs sm:text-[13px] text-[#EEF2FA] leading-relaxed mb-6 shadow-sm"
              style={{ padding: '22px 26px', borderRadius: '16px' }}
            >
              <strong className="text-[#F5B72B]">Voter Grievance:</strong> {currentPreset.topGrievance}
              <div className="text-[12px] text-[#8A9BB8] mt-2.5 italic leading-relaxed">
                {currentPreset.vulnerabilityDetail}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#00F0FF] flex items-center gap-2">
                <Zap size={15} />
                <span>Field Directives for Assigned Mobile App Agents</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentPreset.recommendedActions.map((act, i) => (
                  <div
                    key={i}
                    className="bg-[#060B14] border border-white/10 text-xs text-[#D1D9E6] leading-relaxed flex items-start gap-3 shadow-sm hover:border-white/25 transition-colors"
                    style={{ padding: '16px 18px', borderRadius: '14px' }}
                  >
                    <CheckCircle2 size={16} className="text-[#00E599] shrink-0 mt-0.5" />
                    <span className="leading-normal">{act}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-white/10 mt-2">
            <span className="text-[11.5px] text-[#8A9BB8] flex items-center gap-2">
              <Smartphone size={14} className="text-[#00F0FF]" />
              <span>Directives sync directly to agent mobile app terminals</span>
            </span>

            <button
              type="button"
              onClick={() => handleActionDispatch(currentPreset.id)}
              className={`inline-flex items-center justify-center gap-2.5 text-xs sm:text-[13px] font-black uppercase tracking-wider transition-all cursor-pointer select-none shadow-xl active:scale-[0.98] ${
                dispatchedActions[currentPreset.id]
                  ? 'bg-[#00E599] text-black shadow-[0_0_22px_#00E599]'
                  : 'bg-[#00F0FF] hover:bg-[#38F2FF] text-black shadow-[0_0_22px_rgba(0,240,255,0.4)]'
              }`}
              style={{
                padding: '12px 28px',
                borderRadius: '12px',
                minHeight: '46px',
              }}
            >
              {dispatchedActions[currentPreset.id] ? (
                <>
                  <CheckCircle2 size={17} className="shrink-0" />
                  <span>{currentPreset.dispatchedFeedback}</span>
                </>
              ) : (
                <>
                  <Send size={16} className="shrink-0" />
                  <span>{currentPreset.actionBtnText}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── SUB-VIEW 1: REGISTERED VOTERS & HOUSEHOLD CANVASSING WITH INTEGRATED SENTIMENT READING ── */}
      {fieldViewMode === 'pu_register' && (
        <div
          className="flex flex-col gap-6 shadow-2xl"
          style={{
            padding: '34px 40px',
            borderRadius: '24px',
            background: '#0B1324',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div
                className="rounded-xl bg-[#00E599]/10 border border-[#00E599]/30 flex items-center justify-center shrink-0 shadow-inner"
                style={{ width: '48px', height: '48px', borderRadius: '14px' }}
              >
                <Home size={22} className="text-[#00E599]" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-sm sm:text-base font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                    Registered Voters, Households & Live Doorstep Sentiment Reading
                  </h3>
                  <span
                    className="inline-flex items-center justify-center text-[11px] font-bold uppercase bg-[#00E599]/15 text-[#00E599] border border-[#00E599]/40 leading-none shadow-sm"
                    style={{ padding: '6px 14px', borderRadius: '8px' }}
                  >
                    Agent Mobile Fed
                  </span>
                </div>
                <p className="text-xs text-[#8A9BB8] mt-1">
                  Showing assigned ground agents doing the work by polling unit and ward in each LGA. Pledged vs. swing voters identified directly compute each unit's sentiment.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A9BB8]" />
                <input
                  type="text"
                  placeholder="Search PU, Ward, Agent, Issue..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="bg-[#060B14] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-[#8A9BB8] focus:outline-none focus:border-[#00E599] w-64"
                />
              </div>

              <span className="text-xs text-[#8A9BB8] font-mono-num shrink-0">
                Showing <strong className="text-[#00E599]">{filteredPuHouseholds.length}</strong> PUs
              </span>
            </div>
          </div>

          {/* Polling Unit Household Table with Doorstep Sentiment Integration */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-bold uppercase text-[#8A9BB8] tracking-wider">
                  <th className="py-4 px-5">Polling Unit & Ward</th>
                  <th className="py-4 px-5">Assigned Ground Agent</th>
                  <th className="py-4 px-5 text-center">Registered Voters (INEC)</th>
                  <th className="py-4 px-5 text-center">Households Canvassed</th>
                  <th className="py-4 px-5 text-center">Voter Doorstep Breakdown</th>
                  <th className="py-4 px-5 text-center">Doorstep Sentiment Reading</th>
                  <th className="py-4 px-5">Mobile App Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {filteredPuHouseholds.map((pu) => {
                  const reachPct = Math.round((pu.canvassedHouseholds / pu.totalHouseholds) * 100);
                  const totalVotersIdentified = pu.votersIdentified || (pu.pledgedVoters + pu.undecidedVoters + pu.oppositionVoters) || 1;
                  const puSentimentPct = Math.round((pu.pledgedVoters / totalVotersIdentified) * 100);
                  const puUndecidedPct = Math.round((pu.undecidedVoters / totalVotersIdentified) * 100);

                  const puSentimentLabel =
                    puSentimentPct >= 70
                      ? 'Stronghold'
                      : puSentimentPct >= 62
                      ? 'Favorable Lead'
                      : puSentimentPct >= 55
                      ? 'Battleground'
                      : 'Critical Help';

                  const badgeStyle =
                    puSentimentPct >= 65
                      ? 'bg-[#00E599]/15 text-[#00E599] border-[#00E599]/30'
                      : puSentimentPct >= 55
                      ? 'bg-[#F5B72B]/15 text-[#F5B72B] border-[#F5B72B]/30'
                      : 'bg-[#FF4D6D]/15 text-[#FF4D6D] border-[#FF4D6D]/30';

                  return (
                    <tr key={pu.id} className="hover:bg-white/[0.03] transition-colors group">
                      {/* Polling Unit & Ward with Doorstep Grievance */}
                      <td className="py-4.5 px-5 max-w-xs">
                        <div className="font-bold text-white text-sm group-hover:text-[#00F0FF] transition-colors">
                          {pu.puName}
                        </div>
                        <div className="text-[11px] text-[#8A9BB8] mt-0.5 flex items-center gap-2">
                          <span className="font-mono-num text-[#00F0FF] font-semibold">{pu.puId}</span>
                          <span>•</span>
                          <span>{pu.ward}</span>
                          <span>•</span>
                          <span className="text-white font-medium">{pu.lga} LGA</span>
                        </div>
                        <div className="text-[11px] text-[#8A9BB8] mt-1 italic flex items-center gap-1.5">
                          <span className="text-[#FF4D6D] font-bold">Issue:</span>
                          <span className="truncate">{pu.topDoorstepIssue}</span>
                        </div>
                      </td>

                      {/* Assigned Ground Agent */}
                      <td className="py-4.5 px-5">
                        <div className="font-black text-white text-xs sm:text-[13px] flex items-center gap-1.5">
                          <UserCheck size={14} className="text-[#00E599] shrink-0" />
                          <span>{pu.assignedAgentName}</span>
                        </div>
                        <div className="text-[11px] text-[#8A9BB8] font-mono-num mt-0.5 flex items-center gap-1">
                          <Phone size={11} className="text-[#8A9BB8]" />
                          <span>{pu.assignedAgentPhone}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-[#00F0FF] mt-0.5">
                          <span>Terminal: {pu.agentDeviceId}</span>
                        </div>
                      </td>

                      {/* Registered Voters (INEC) */}
                      <td className="py-4.5 px-5 text-center font-mono-num font-black text-white text-sm">
                        {pu.registeredVoters.toLocaleString()}
                      </td>

                      {/* Households Mapped & Canvassed */}
                      <td className="py-4.5 px-5 text-center">
                        <div className="font-mono-num font-bold text-[#00E599]">
                          {pu.canvassedHouseholds} <span className="text-[10px] text-[#8A9BB8]">/ {pu.totalHouseholds} hhs</span>
                        </div>
                        <div className="w-24 bg-[#111B2B] h-1.5 rounded-full overflow-hidden mx-auto mt-1.5">
                          <div className="bg-[#00E599] h-full" style={{ width: `${reachPct}%` }} />
                        </div>
                        <div className="text-[10px] text-[#8A9BB8] mt-0.5 font-mono-num">{reachPct}% covered</div>
                      </td>

                      {/* Doorstep Voter Breakdown: Pledged vs Undecided vs Opposed */}
                      <td className="py-4.5 px-5 text-center">
                        <div className="flex items-center justify-center gap-2 font-mono-num text-xs">
                          <span
                            className="font-bold text-[#00E599] bg-[#00E599]/10 border border-[#00E599]/30 inline-flex items-center justify-center"
                            style={{ padding: '4px 10px', borderRadius: '7px' }}
                            title="Pledged Voters"
                          >
                            +{pu.pledgedVoters}
                          </span>
                          <span
                            className="font-bold text-[#F5B72B] bg-[#F5B72B]/10 border border-[#F5B72B]/30 inline-flex items-center justify-center"
                            style={{ padding: '4px 10px', borderRadius: '7px' }}
                            title="Undecided Swing Voters"
                          >
                            {pu.undecidedVoters}
                          </span>
                          <span
                            className="font-bold text-[#FF4D6D] bg-[#FF4D6D]/10 border border-[#FF4D6D]/30 inline-flex items-center justify-center"
                            style={{ padding: '4px 10px', borderRadius: '7px' }}
                            title="Opposition Voters"
                          >
                            {pu.oppositionVoters}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#8A9BB8] mt-1 font-mono-num">
                          {totalVotersIdentified} voters met at doorstep
                        </div>
                      </td>

                      {/* Doorstep Sentiment Reading */}
                      <td className="py-4.5 px-5 text-center">
                        <div className="inline-flex items-center gap-1.5">
                          <span
                            className={`text-xs font-black uppercase border leading-none inline-flex items-center justify-center ${badgeStyle}`}
                            style={{ padding: '6px 12px', borderRadius: '8px' }}
                          >
                            {puSentimentPct}% {puSentimentLabel}
                          </span>
                        </div>
                        <div className="w-28 bg-[#111B2B] h-1.5 rounded-full overflow-hidden mx-auto mt-1.5 flex">
                          <div className="bg-[#00E599] h-full" style={{ width: `${puSentimentPct}%` }} />
                          <div className="bg-[#F5B72B] h-full" style={{ width: `${puUndecidedPct}%` }} />
                          <div className="bg-[#FF4D6D] h-full" style={{ width: `${100 - puSentimentPct - puUndecidedPct}%` }} />
                        </div>
                        <div className="text-[10px] text-[#8A9BB8] mt-0.5">
                          ({pu.pledgedVoters} pledged of {totalVotersIdentified})
                        </div>
                      </td>

                      {/* Mobile App Status */}
                      <td className="py-4.5 px-5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              pu.mobileAppSyncStatus === 'Live Synced'
                                ? 'bg-[#00E599] animate-pulse'
                                : pu.mobileAppSyncStatus === 'Syncing (Field)'
                                ? 'bg-[#00F0FF]'
                                : 'bg-[#F5B72B]'
                            }`}
                          />
                          <span className="font-bold text-[11px] text-white">{pu.mobileAppSyncStatus}</span>
                        </div>
                        <div className="text-[10px] text-[#8A9BB8] mt-0.5">{pu.lastSyncTime}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── SUB-VIEW 2: TERRITORY SENTIMENT RADAR (SVG MAP & DIRECTIVES) ── */}
      {fieldViewMode === 'geo_radar' && (
        <div
          className="flex flex-col gap-6 shadow-2xl"
          style={{
            padding: '34px 40px',
            borderRadius: '24px',
            background: '#0B1324',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div
                className="rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center shrink-0 shadow-inner"
                style={{ width: '48px', height: '48px', borderRadius: '14px' }}
              >
                <Compass size={22} className="text-[#00F0FF]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  Territory Sentiment Radar & LGA Vulnerability Map
                </h3>
                <p className="text-xs text-[#8A9BB8] mt-1">
                  Click any LGA territory to inspect door-to-door canvassing metrics, voter grievances, and immediate directives.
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

          {/* SVG Map + Directives Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
            {/* SVG Map (7 cols) */}
            <div
              className="lg:col-span-7 rounded-2xl bg-[#070D18] border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[440px] shadow-inner p-6 sm:p-7"
              style={{ borderRadius: '18px' }}
            >
              <div className="flex items-center justify-between z-10 mb-2">
                <div className="flex items-center gap-2 bg-[#0C1420]/90 border border-white/10 text-xs shadow-sm select-none px-4 py-2 rounded-lg">
                  <MapPin size={14} className="text-[#00F0FF]" />
                  <span className="text-[#EEF2FA] font-bold">Abia North Senatorial District</span>
                </div>
                <span className="text-xs text-[#8A9BB8] font-mono-num select-none">
                  Selected: <strong className="text-[#00F0FF]">{selectedLgaFilter}</strong>
                </span>
              </div>

              {/* SVG Interactive Territories */}
              <div className="w-full flex items-center justify-center my-4">
                <svg viewBox="0 0 490 280" className="w-full max-h-[320px] select-none">
                  <defs>
                    <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#00F0FF" floodOpacity="0.8" />
                    </filter>
                    <radialGradient id="radar-pulse" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.4" />
                    </radialGradient>
                  </defs>

                  {Object.values(LGA_SENTIMENT_PRESETS).map((lga) => {
                    const isSelected = selectedLgaFilter.toLowerCase() === lga.name.toLowerCase();
                    const isUrgent = lga.name === 'Umunneochi';

                    return (
                      <g
                        key={lga.id}
                        onClick={() => setSelectedLgaFilter(lga.name)}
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

                        {isUrgent && (
                          <circle
                            cx={lga.labelX}
                            cy={lga.labelY - 14}
                            r="12"
                            fill="url(#radar-pulse)"
                            className="animate-ping"
                          />
                        )}

                        <text
                          x={lga.labelX}
                          y={lga.labelY}
                          textAnchor="middle"
                          className="text-[11.5px] font-black uppercase tracking-wider fill-[#EEF2FA] pointer-events-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
                        >
                          {lga.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Quick LGA Selector Buttons */}
              <div className="grid grid-cols-6 gap-2 z-10 pt-4 border-t border-white/5">
                {['All', 'Ohafia', 'Bende', 'Umunneochi', 'Isuikwuato', 'Arochukwu'].map((name) => {
                  const isSelected = selectedLgaFilter === name;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedLgaFilter(name)}
                      className={`min-h-[38px] text-xs font-bold uppercase transition-all truncate select-none inline-flex items-center justify-center active:scale-[0.98] ${
                        isSelected
                          ? 'bg-[#00F0FF] text-[#060B14] font-black shadow-[0_0_14px_rgba(0,240,255,0.4)]'
                          : 'bg-[#0C1420] text-[#8A9BB8] hover:text-white hover:bg-white/5 border border-white/5'
                      }`}
                      style={{ padding: '8px 12px', borderRadius: '10px', minHeight: '38px' }}
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tactical Directives Card (5 cols) */}
            <div
              className="lg:col-span-5 rounded-2xl flex flex-col justify-between border border-white/10 bg-[#080E1A] shadow-inner p-6 sm:p-7"
              style={{ borderRadius: '18px' }}
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                  <div>
                    <div className="text-base sm:text-lg font-black text-[#EEF2FA]">
                      {currentPreset.name} Directives
                    </div>
                    <div className="text-xs text-[#8A9BB8]">Doorstep Canvassing & Tactical Directives</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black font-mono-num text-[#00F0FF]">
                      {currentLgaSentimentPct}%
                    </div>
                    <div className="text-[10px] text-[#8A9BB8] uppercase font-bold">Doorstep Favorability</div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#111B2B] border border-white/10 p-4 mb-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#FF4D6D] uppercase tracking-wider mb-1.5">
                    <AlertTriangle size={14} />
                    <span>Voter Grievance on Record</span>
                  </div>
                  <p className="text-xs sm:text-[12.5px] text-[#EEF2FA] leading-relaxed mb-0">
                    {currentPreset.topGrievance}
                  </p>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#00F0FF] flex items-center gap-1.5">
                    <Zap size={14} />
                    <span>Directives for Ground Mobile Terminals</span>
                  </div>
                  {currentPreset.recommendedActions.map((action, i) => (
                    <div
                      key={i}
                      className="rounded-lg bg-[#111B2B]/70 border border-white/5 p-2.5 flex items-start gap-2 text-xs"
                    >
                      <CheckCircle2 size={14} className="text-[#00E599] shrink-0 mt-0.5" />
                      <span className="text-[#D1D9E6] leading-relaxed">{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 mt-auto">
                <button
                  type="button"
                  onClick={() => handleActionDispatch(currentPreset.id)}
                  className={`w-full text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all cursor-pointer select-none shadow-md active:scale-[0.98] ${
                    dispatchedActions[currentPreset.id]
                      ? 'bg-[#00E599] text-black shadow-[0_0_18px_#00E599]'
                      : 'bg-[#00F0FF] hover:bg-[#38F2FF] text-black shadow-[0_0_18px_rgba(0,240,255,0.35)]'
                  }`}
                  style={{ padding: '12px 24px', borderRadius: '12px', minHeight: '44px' }}
                >
                  {dispatchedActions[currentPreset.id] ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>{currentPreset.dispatchedFeedback}</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>{currentPreset.actionBtnText}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SUB-VIEW 3: GROUND FIELD AGENT DIRECTORY BY LGA & WARD ── */}
      {fieldViewMode === 'agent_directory' && (
        <div
          className="flex flex-col gap-6 shadow-2xl"
          style={{
            padding: '34px 40px',
            borderRadius: '24px',
            background: '#0B1324',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div
                className="rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center shrink-0 shadow-inner"
                style={{ width: '48px', height: '48px', borderRadius: '14px' }}
              >
                <UserCheck size={22} className="text-[#00F0FF]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  Ground Field Agent Directory by LGA & Ward
                </h3>
                <p className="text-xs text-[#8A9BB8] mt-1">
                  Showing assigned agents doing the work by polling unit and ward in each local government. When we go live, agents register through the mobile app.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAddAgentOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 bg-[#00F0FF] hover:bg-[#38F2FF] text-[#060B14] font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md active:scale-[0.98]"
              style={{ padding: '10px 22px', borderRadius: '10px', minHeight: '40px' }}
            >
              <Plus size={16} className="shrink-0 text-[#060B14]" />
              <span>Simulate Mobile Agent Registration</span>
            </button>
          </div>

          {/* Agents Grid Grouped by LGA & Ward */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredPuHouseholds.map((pu) => (
              <div
                key={pu.id}
                className="rounded-2xl bg-[#080E1A] border border-white/10 p-5 flex flex-col justify-between hover:border-[#00F0FF]/40 transition-all shadow-sm"
              >
                <div>
                  {/* LGA & Ward Pill */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10.5px] font-black uppercase px-2.5 py-1 rounded bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30">
                      {pu.lga} LGA
                    </span>
                    <span className="text-[10px] font-bold text-[#00E599] flex items-center gap-1">
                      <CheckCircle2 size={12} />
                      <span>App Verified</span>
                    </span>
                  </div>

                  {/* Agent Name & Phone */}
                  <div className="font-black text-white text-base flex items-center gap-2">
                    <span>{pu.assignedAgentName}</span>
                  </div>
                  <div className="text-xs text-[#8A9BB8] font-mono-num mt-1 flex items-center gap-1.5">
                    <Phone size={12} className="text-[#00F0FF]" />
                    <span>{pu.assignedAgentPhone}</span>
                  </div>

                  {/* Ward & PU Assignment */}
                  <div className="bg-[#060B14] p-3 rounded-xl border border-white/5 my-3 text-xs space-y-1">
                    <div className="text-[#8A9BB8]">Ward: <strong className="text-white">{pu.ward}</strong></div>
                    <div className="text-[#8A9BB8]">PU: <strong className="text-[#00F0FF]">{pu.puId}</strong> ({pu.puName})</div>
                    <div className="text-[10.5px] text-[#8A9BB8]">Terminal: {pu.agentDeviceId}</div>
                  </div>

                  {/* Unit Performance under Agent */}
                  <div className="grid grid-cols-2 gap-2 text-center text-xs py-1">
                    <div className="bg-[#00E599]/10 rounded-lg p-2 border border-[#00E599]/20">
                      <div className="text-[10px] text-[#00E599] font-bold uppercase">Households Visited</div>
                      <div className="font-mono-num font-black text-white mt-0.5">{pu.canvassedHouseholds}</div>
                    </div>
                    <div className="bg-[#00E599]/10 rounded-lg p-2 border border-[#00E599]/20">
                      <div className="text-[10px] text-[#00E599] font-bold uppercase">Pledged Voters</div>
                      <div className="font-mono-num font-black text-[#00E599] mt-0.5">+{pu.pledgedVoters}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-white/10 text-[10.5px] text-[#8A9BB8] flex items-center justify-between">
                  <span>{pu.mobileAppSyncStatus}</span>
                  <span>{pu.lastSyncTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SUB-VIEW 4: CAMPAIGN ACTIVITIES TRACKER (RALLIES, TOWN HALLS, WALKS) ── */}
      {fieldViewMode === 'activities' && (
        <div
          className="flex flex-col gap-6 shadow-2xl"
          style={{
            padding: '34px 40px',
            borderRadius: '24px',
            background: '#0B1324',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div
                className="rounded-xl bg-[#F5B72B]/10 border border-[#F5B72B]/30 flex items-center justify-center shrink-0 shadow-inner"
                style={{ width: '48px', height: '48px', borderRadius: '14px' }}
              >
                <Megaphone size={22} className="text-[#F5B72B]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  Campaign Activities & Ground Event Ledger
                </h3>
                <p className="text-xs text-[#8A9BB8] mt-1">
                  Live log of rallies, ward meetings, student walks, and canvassing sweeps reported directly by field agents.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#8A9BB8] font-mono-num">
                Total Mobilized: <strong className="text-[#F5B72B]">{districtTotalMobilized.toLocaleString()}</strong> voters
              </span>
            </div>
          </div>

          {/* Activities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
            {filteredActivities.map((act) => (
              <div
                key={act.id}
                className="rounded-2xl bg-[#080E1A] border border-white/10 hover:border-[#F5B72B]/40 transition-all flex flex-col justify-between group shadow-sm hover:shadow-xl hover:bg-[#0C1524] relative overflow-hidden"
                style={{ padding: '24px 26px' }}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#F5B72B]/5 rounded-bl-full pointer-events-none" />

                <div>
                  {/* Activity Type Badge & Status */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-black tracking-wider uppercase px-3 py-1 rounded-md bg-white/[0.06] text-[#00F0FF] border border-white/10">
                      {act.activityType}
                    </span>
                    <span
                      className={`text-[10.5px] font-black uppercase tracking-wider px-3 py-1 rounded-md border leading-none ${
                        act.status === 'Completed & Synced'
                          ? 'bg-[#00E599]/15 text-[#00E599] border-[#00E599]/30'
                          : 'bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]/30'
                      }`}
                    >
                      {act.status}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-black text-[#EEF2FA] group-hover:text-[#F5B72B] transition-colors leading-snug my-2">
                    {act.title}
                  </h4>

                  {/* Venue & Location */}
                  <div className="flex flex-col gap-1.5 text-xs text-[#8A9BB8] my-3">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#00F0FF] shrink-0" />
                      <span className="truncate">
                        {act.venue} • <strong className="text-white">{act.lga}</strong> ({act.ward})
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-[#F5B72B] shrink-0" />
                      <span>
                        {act.date} • {act.time}
                      </span>
                    </div>
                  </div>

                  {/* Verified Turnout & Converted Metrics Strip */}
                  <div className="grid grid-cols-2 gap-3 bg-[#060B14] p-3.5 rounded-xl border border-white/5 my-3 text-center">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#8A9BB8]">Verified Attendance</div>
                      <div className="text-base font-black text-white font-mono-num mt-0.5">
                        {act.attendanceMobilized.toLocaleString()}
                      </div>
                    </div>
                    <div className="border-l border-white/10">
                      <div className="text-[10px] uppercase font-bold text-[#00E599]">Convinced Voters</div>
                      <div className="text-base font-black text-[#00E599] font-mono-num mt-0.5">
                        +{act.convincedVoters.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Field Feedback */}
                  <div className="text-xs text-[#D1D9E6] bg-white/[0.025] p-3 rounded-xl border border-white/5 leading-relaxed mb-3">
                    <strong className="text-[#00F0FF]">Doorstep Feedback:</strong> {act.fieldFeedback}
                  </div>
                </div>

                {/* Footer with Reporting Agent & Mobile App Sync */}
                <div className="pt-3.5 mt-3 border-t border-white/10 text-[11px] flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[#8A9BB8]">
                    <span>Reporter: <strong className="text-white">{act.reportingAgent}</strong></span>
                    <span className="text-[#00E599] font-bold font-mono-num">{act.sentimentShift}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#00F0FF]">
                    <Smartphone size={11} />
                    <span>{act.mobileDeviceSync.gpsLocation} • {act.mobileDeviceSync.syncTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── SUB-VIEW 5: RADIO CALL-IN & COMMUNITY PULSE WIRE ── */}
      {fieldViewMode === 'ground_pulse' && (
        <div
          className="flex flex-col gap-6 shadow-2xl"
          style={{
            padding: '34px 40px',
            borderRadius: '24px',
            background: '#0B1324',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div
                className="rounded-xl bg-[#00E599]/10 border border-[#00E599]/30 flex items-center justify-center shrink-0 shadow-inner"
                style={{ width: '48px', height: '48px', borderRadius: '14px' }}
              >
                <Radio size={22} className="text-[#00E599]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black uppercase text-[#EEF2FA] font-display tracking-wider">
                  Live Grassroots Electorate Pulse & Media Monitoring
                </h3>
                <p className="text-xs text-[#8A9BB8] mt-1">Radio call-in broadcasts, community forums, and agent alerts</p>
              </div>
            </div>

            {/* Sentiment Filter Tabs */}
            <div
              className="flex items-center gap-2 bg-[#070D18] border border-white/15 shrink-0"
              style={{ padding: '6px 8px', borderRadius: '12px' }}
            >
              {(['all', 'positive', 'neutral', 'negative'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSocialFeedFilter(tab)}
                  className={`inline-flex items-center justify-center min-w-[76px] text-xs font-bold tracking-wider uppercase transition-all cursor-pointer select-none active:scale-[0.98] ${
                    socialFeedFilter === tab
                      ? 'bg-[#00F0FF] text-[#060B14] font-black shadow-[0_0_14px_rgba(0,240,255,0.4)]'
                      : 'text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/[0.08]'
                  }`}
                  style={{ padding: '8px 18px', borderRadius: '8px', minHeight: '36px' }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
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
                  className="rounded-2xl bg-[#080E1A] border border-white/10 hover:border-[#00F0FF]/40 transition-all flex flex-col justify-between group shadow-sm hover:shadow-xl hover:bg-[#0C1420] p-6"
                  style={{ minHeight: '180px' }}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-bold text-[#00F0FF] text-xs sm:text-[13px]">{item.source}</span>
                      <span className="text-[11px] text-[#8A9BB8] flex items-center gap-1.5">
                        <Clock size={11} />
                        <span>{item.time}</span>
                      </span>
                    </div>
                    <div className="text-[11px] text-[#8A9BB8] mb-3">{item.channel}</div>

                    <p className="text-[#D1D9E6] text-xs sm:text-[13px] leading-relaxed mb-4">{item.text}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-auto border-t border-white/10 text-xs">
                    <span className="font-bold text-[#EEF2FA] group-hover:text-[#00F0FF] transition-colors">
                      {item.lga}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center font-bold uppercase px-3 py-1 rounded-md text-[10.5px] ${badgeBg}`}
                    >
                      Polarity: {item.polarityScore}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── MODAL: LOG CAMPAIGN FIELD ACTIVITY ── */}
      {isAddActivityOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div
            className="command-card rounded-2xl w-full max-w-2xl bg-[#0A1220] border border-white/15 p-7 sm:p-9 flex flex-col gap-6 shadow-2xl animate-command-fade"
            style={{ borderRadius: '20px' }}
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#F5B72B]/15 border border-[#F5B72B]/30 flex items-center justify-center text-[#F5B72B]">
                  <Megaphone size={22} />
                </div>
                <div>
                  <h3 className="text-base font-black text-white uppercase tracking-wider">
                    Log Campaign Field Activity
                  </h3>
                  <p className="text-xs text-[#8A9BB8]">Record rallies, town halls, or door-to-door canvassing results</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddActivityOpen(false)}
                className="text-[#8A9BB8] hover:text-white p-2 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveActivity} className="flex flex-col gap-5">
              <div>
                <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                  Activity Title / Focus
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ohafia South Youth Movement Walk & Voter Registration"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Target LGA
                  </label>
                  <select
                    value={newLga}
                    onChange={(e) => setNewLga(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                  >
                    {['Ohafia', 'Bende', 'Umunneochi', 'Isuikwuato', 'Arochukwu'].map((l) => (
                      <option key={l} value={l}>
                        {l} LGA
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Ward
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ward 4 (Bende Central)"
                    value={newWard}
                    onChange={(e) => setNewWard(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Activity Type
                  </label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as CampaignActivityItem['activityType'])}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                  >
                    <option value="Mega Rally">Mega Rally</option>
                    <option value="Town Hall">Town Hall</option>
                    <option value="Door-to-Door Canvass">Door-to-Door Canvass</option>
                    <option value="Youth Sensitization">Youth Sensitization</option>
                    <option value="Market Women Outreach">Market Women Outreach</option>
                    <option value="PVC Collection Drive">PVC Collection Drive</option>
                    <option value="Elders Council Consultation">Elders Council Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Venue / Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Town Hall Square, Ebem"
                    value={newVenue}
                    onChange={(e) => setNewVenue(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Citizens Mobilized / Attended
                  </label>
                  <input
                    type="number"
                    required
                    value={newAttendance}
                    onChange={(e) => setNewAttendance(Number(e.target.value))}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Voters Convinced / Pledged
                  </label>
                  <input
                    type="number"
                    required
                    value={newConvinced}
                    onChange={(e) => setNewConvinced(Number(e.target.value))}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                  Doorstep Feedback / Voter Grievance
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Traders raised concerns on agrarian transit tariffs and pledged support if subsidies are expanded."
                  value={newFeedback}
                  onChange={(e) => setNewFeedback(e.target.value)}
                  className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#F5B72B]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10 mt-2">
                <button
                  type="button"
                  onClick={() => setIsAddActivityOpen(false)}
                  className="border border-white/10 text-xs font-bold text-[#8A9BB8] hover:text-white uppercase cursor-pointer transition-all active:scale-[0.98]"
                  style={{ padding: '10px 22px', borderRadius: '10px', minHeight: '42px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#F5B72B] hover:bg-[#FFC74D] text-[#060B14] text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer transition-all active:scale-[0.98]"
                  style={{ padding: '10px 24px', borderRadius: '10px', minHeight: '42px' }}
                >
                  Save & Sync to Live Dashboard
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL: SIMULATE AGENT MOBILE REGISTRATION / ASSIGN TO PU & WARD ── */}
      {isAddAgentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div
            className="command-card rounded-2xl w-full max-w-2xl bg-[#0A1220] border border-white/15 p-7 sm:p-9 flex flex-col gap-6 shadow-2xl animate-command-fade"
            style={{ borderRadius: '20px' }}
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#00F0FF]/15 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]">
                  <UserCheck size={22} />
                </div>
                <div>
                  <h3 className="text-base font-black text-white uppercase tracking-wider">
                    Register Ground Agent to Polling Unit
                  </h3>
                  <p className="text-xs text-[#8A9BB8]">
                    Simulate agent mobile app onboarding and unit assignment across Abia North
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddAgentOpen(false)}
                className="text-[#8A9BB8] hover:text-white p-2 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleRegisterAgent} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Field Agent Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Obinna Kalu"
                    value={regAgentName}
                    onChange={(e) => setRegAgentName(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Mobile Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +234 803 123 4567"
                    value={regAgentPhone}
                    onChange={(e) => setRegAgentPhone(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Local Government Area
                  </label>
                  <select
                    value={regAgentLga}
                    onChange={(e) => setRegAgentLga(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  >
                    {['Ohafia', 'Bende', 'Umunneochi', 'Isuikwuato', 'Arochukwu'].map((l) => (
                      <option key={l} value={l}>
                        {l} LGA
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Ward Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ebem Ward 2"
                    value={regAgentWard}
                    onChange={(e) => setRegAgentWard(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Agent Field Role
                  </label>
                  <select
                    value={regAgentRole}
                    onChange={(e) => setRegAgentRole(e.target.value as PollingUnitHouseholdIntel['agentRole'])}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  >
                    <option value="PU Lead Agent">PU Lead Agent</option>
                    <option value="Ward Field Supervisor">Ward Field Supervisor</option>
                    <option value="Door-to-Door Canvasser">Door-to-Door Canvasser</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Polling Unit Code
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. PU-0322"
                    value={regAgentPuId}
                    onChange={(e) => setRegAgentPuId(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Polling Unit Venue / Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Asaga Primary School Hall"
                    value={regAgentPuName}
                    onChange={(e) => setRegAgentPuName(e.target.value)}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Registered Voters in Unit (INEC)
                  </label>
                  <input
                    type="number"
                    required
                    value={regRegisteredVoters}
                    onChange={(e) => setRegRegisteredVoters(Number(e.target.value))}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8A9BB8] uppercase tracking-wider block mb-1.5">
                    Total Households in Unit
                  </label>
                  <input
                    type="number"
                    required
                    value={regHouseholds}
                    onChange={(e) => setRegHouseholds(Number(e.target.value))}
                    className="w-full bg-[#060B14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F0FF]"
                  />
                </div>
              </div>

              <div className="bg-[#111B2B] p-4 rounded-xl border border-white/10 text-xs text-[#8A9BB8] flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-[#00E599] shrink-0 mt-0.5" />
                <span>
                  When the ground mobile app goes live, agents will register directly from their smartphones with biometric/SMS verification.
                  This demo allows you to assign and preview agent names in any Polling Unit immediately.
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10 mt-2">
                <button
                  type="button"
                  onClick={() => setIsAddAgentOpen(false)}
                  className="border border-white/10 text-xs font-bold text-[#8A9BB8] hover:text-white uppercase cursor-pointer transition-all active:scale-[0.98]"
                  style={{ padding: '10px 22px', borderRadius: '10px', minHeight: '42px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#00F0FF] hover:bg-[#38F2FF] text-[#060B14] text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer transition-all active:scale-[0.98]"
                  style={{ padding: '10px 24px', borderRadius: '10px', minHeight: '42px' }}
                >
                  Register Agent & Bind to Unit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
