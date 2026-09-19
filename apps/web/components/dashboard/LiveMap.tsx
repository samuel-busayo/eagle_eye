'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Compass, ZoomIn, ZoomOut, AlertTriangle, Layers, MapPin, Radio, Wifi, Activity, X } from 'lucide-react';
import { LgaPerformanceItem } from '@/lib/mock-data';

export interface ActiveTelemetryEvent {
  puId?: string;
  puName?: string;
  wardId?: string;
  wardName?: string;
  lgaName?: string;
  votesCount?: number;
  time?: string;
  timestamp?: number;
}

interface LiveMapProps {
  selectedLga: string | null;
  onSelectLga: (lgaId: string | null) => void;
  onDrillDown?: (level: 'lga' | 'ward' | 'pu', id: string, name: string) => void;
  lgas?: LgaPerformanceItem[];
  recentlyUpdatedLga?: string | null;
  recentlyUpdatedWard?: string | null;
  recentlyUpdatedPu?: string | null;
  latestVoteCount?: number | null;
  activityEvents?: any[];
  kpis?: any;
  className?: string;
}

interface LgaRegion {
  id: string;
  name: string;
  d: string;
  labelX: number;
  labelY: number;
  status: 'healthy' | 'warning' | 'critical';
  fillColor: string;
  strokeColor: string;
  reportingPct: number;
  reportingPUs: number;
  totalPUs: number;
}

// Vector polygons matching the 5 authentic LGAs of Abia North Senatorial District
const LGA_REGIONS: LgaRegion[] = [
  {
    id: 'lga_umunneochi',
    name: 'Umunneochi LGA',
    d: 'M 125,75 L 195,65 L 210,115 L 160,135 L 115,115 Z',
    labelX: 160,
    labelY: 95,
    status: 'healthy',
    fillColor: 'rgba(59, 130, 246, 0.12)',
    strokeColor: '#3B82F6',
    reportingPct: 100,
    reportingPUs: 111,
    totalPUs: 111,
  },
  {
    id: 'lga_isuikwuato',
    name: 'Isuikwuato LGA',
    d: 'M 115,115 L 160,135 L 175,190 L 135,220 L 105,165 Z',
    labelX: 140,
    labelY: 165,
    status: 'healthy',
    fillColor: 'rgba(6, 182, 212, 0.12)',
    strokeColor: '#06B6D4',
    reportingPct: 100,
    reportingPUs: 115,
    totalPUs: 115,
  },
  {
    id: 'lga_bende',
    name: 'Bende LGA',
    d: 'M 160,135 L 255,110 L 290,170 L 250,250 L 180,245 L 135,220 L 175,190 Z',
    labelX: 215,
    labelY: 185,
    status: 'healthy',
    fillColor: 'rgba(16, 185, 129, 0.12)',
    strokeColor: '#10B981',
    reportingPct: 100,
    reportingPUs: 107,
    totalPUs: 107,
  },
  {
    id: 'lga_ohafia',
    name: 'Ohafia LGA',
    d: 'M 255,110 L 325,75 L 380,115 L 350,195 L 290,170 Z',
    labelX: 325,
    labelY: 140,
    status: 'critical',
    fillColor: 'rgba(239, 68, 68, 0.15)',
    strokeColor: '#EF4444',
    reportingPct: 100,
    reportingPUs: 117,
    totalPUs: 117,
  },
  {
    id: 'lga_arochukwu',
    name: 'Arochukwu LGA',
    d: 'M 350,195 L 380,115 L 445,165 L 435,260 L 330,265 L 290,215 Z',
    labelX: 375,
    labelY: 200,
    status: 'warning',
    fillColor: 'rgba(245, 183, 43, 0.12)',
    strokeColor: '#F5B72B',
    reportingPct: 100,
    reportingPUs: 96,
    totalPUs: 96,
  },
];

// Authentic Ward Collation Hubs across Abia North (matching seed.json)
interface WardNodeItem {
  id: string;
  name: string;
  cleanName: string;
  lga: string;
  lgaId: string;
  x: number;
  y: number;
  status: 'reporting' | 'verified' | 'delayed' | 'incident';
  pct: number;
  pus: number;
  alert?: string;
}

const WARD_NODES: WardNodeItem[] = [
  // Isuikwuato LGA Wards
  { id: 'ward_is_1', name: 'Isuikwuato I', cleanName: 'Isuikwuato I', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 135, y: 155, status: 'reporting', pct: 88, pus: 10 },
  { id: 'ward_is_2', name: 'Isuikwuato II', cleanName: 'Isuikwuato II', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 145, y: 175, status: 'verified', pct: 95, pus: 11 },
  { id: 'ward_is_3', name: 'Amaeke', cleanName: 'Amaeke', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 120, y: 145, status: 'reporting', pct: 92, pus: 9 },
  { id: 'ward_is_4', name: 'Uturu', cleanName: 'Uturu', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 125, y: 195, status: 'reporting', pct: 91, pus: 10 },

  // Bende LGA Wards
  { id: 'ward_bd_1', name: 'Bende I', cleanName: 'Bende I', lga: 'Bende', lgaId: 'lga_bende', x: 230, y: 195, status: 'reporting', pct: 92, pus: 10 },
  { id: 'ward_bd_2', name: 'Bende II', cleanName: 'Bende II', lga: 'Bende', lgaId: 'lga_bende', x: 245, y: 180, status: 'reporting', pct: 89, pus: 10 },
  { id: 'ward_bd_3', name: 'Bende III', cleanName: 'Bende III', lga: 'Bende', lgaId: 'lga_bende', x: 215, y: 165, status: 'verified', pct: 96, pus: 11 },
  { id: 'ward_bd_4', name: 'Uzuakoli', cleanName: 'Uzuakoli', lga: 'Bende', lgaId: 'lga_bende', x: 200, y: 125, status: 'verified', pct: 94, pus: 10 },
  { id: 'ward_bd_5', name: 'Igbere', cleanName: 'Igbere', lga: 'Bende', lgaId: 'lga_bende', x: 190, y: 175, status: 'reporting', pct: 88, pus: 9 },
  { id: 'ward_bd_6', name: 'Alayi', cleanName: 'Alayi', lga: 'Bende', lgaId: 'lga_bende', x: 210, y: 140, status: 'reporting', pct: 90, pus: 10 },

  // Ohafia LGA Wards
  { id: 'ward_oh_1', name: 'Ebem Ohafia', cleanName: 'Ebem Ohafia', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 305, y: 140, status: 'reporting', pct: 85, pus: 12 },
  { id: 'ward_oh_2', name: 'Isiama', cleanName: 'Isiama', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 345, y: 165, status: 'verified', pct: 91, pus: 11 },
  { id: 'ward_oh_3', name: 'Asaga Ohafia', cleanName: 'Asaga Ohafia', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 320, y: 125, status: 'incident', pct: 68, pus: 12, alert: 'Reconciliation flag raised (+282 votes)' },
  { id: 'ward_oh_4', name: 'Elu Ohafia', cleanName: 'Elu Ohafia', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 330, y: 150, status: 'reporting', pct: 89, pus: 10 },

  // Arochukwu LGA Wards
  { id: 'ward_ar_1', name: 'Arochukwu I', cleanName: 'Arochukwu I', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 380, y: 245, status: 'reporting', pct: 91, pus: 10 },
  { id: 'ward_ar_2', name: 'Ututu', cleanName: 'Ututu', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 350, y: 235, status: 'reporting', pct: 89, pus: 10 },
  { id: 'ward_ar_3', name: 'Ndi Oji', cleanName: 'Ndi Oji', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 395, y: 190, status: 'verified', pct: 94, pus: 10 },
  { id: 'ward_ar_4', name: 'Ihechiowa', cleanName: 'Ihechiowa', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 415, y: 215, status: 'reporting', pct: 88, pus: 10 },
  { id: 'ward_ar_5', name: 'Abam', cleanName: 'Abam', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 375, y: 210, status: 'delayed', pct: 74, pus: 9, alert: 'Delayed collation transport' },

  // Umunneochi LGA Wards
  { id: 'ward_um_1', name: 'Isiala', cleanName: 'Isiala', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 150, y: 85, status: 'reporting', pct: 86, pus: 10 },
  { id: 'ward_um_2', name: 'Umunneochi I', cleanName: 'Umunneochi I', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 135, y: 95, status: 'reporting', pct: 87, pus: 10 },
  { id: 'ward_um_3', name: 'Eke Market', cleanName: 'Eke Market', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 165, y: 105, status: 'verified', pct: 98, pus: 9 },
  { id: 'ward_um_4', name: 'Ahaba', cleanName: 'Ahaba', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 180, y: 90, status: 'reporting', pct: 89, pus: 9 },
];

// Tactical Polling Unit telemetry nodes (matching live incoming votes)
interface PuNodeItem {
  id: string;
  name: string;
  ward: string;
  lga: string;
  lgaId: string;
  x: number;
  y: number;
  status: 'reporting' | 'verified' | 'delayed' | 'incident';
  label: string;
  alert?: string;
  votes?: number;
}

const PU_NODES: PuNodeItem[] = [
  // Isuikwuato Cluster (Authentic active nodes)
  { id: 'pu_8', name: 'Isuikwuato II / PU 008', ward: 'Isuikwuato II', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 145, y: 175, status: 'verified', label: 'Isuikwuato II / PU 008 • Isuikwuato', votes: 486 },
  { id: 'pu_3', name: 'Amaeke / PU 003', ward: 'Amaeke', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 120, y: 145, status: 'verified', label: 'Amaeke / PU 003 • Isuikwuato', votes: 622 },
  { id: 'PU-0312', name: 'Isuikwuato I / PU 002', ward: 'Isuikwuato I', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 135, y: 155, status: 'reporting', label: 'PU-0312 • Isuikwuato I' },
  { id: 'PU-0313', name: 'Uturu / PU 004', ward: 'Uturu', lga: 'Isuikwuato', lgaId: 'lga_isuikwuato', x: 125, y: 195, status: 'reporting', label: 'PU-0313 • Uturu' },

  // Bende Cluster
  { id: 'pu_18', name: 'Bende III / PU 008', ward: 'Bende III', lga: 'Bende', lgaId: 'lga_bende', x: 215, y: 165, status: 'verified', label: 'Bende III / PU 008 • Bende', votes: 537 },
  { id: 'PU-0187', name: 'Alayi / PU 001', ward: 'Alayi', lga: 'Bende', lgaId: 'lga_bende', x: 210, y: 140, status: 'reporting', label: 'PU-0187 • Alayi • Bende' },
  { id: 'PU-0188', name: 'Uzuakoli / PU 003', ward: 'Uzuakoli', lga: 'Bende', lgaId: 'lga_bende', x: 200, y: 125, status: 'verified', label: 'PU-0188 • Uzuakoli • Bende' },
  { id: 'PU-0189', name: 'Igbere / PU 002', ward: 'Igbere', lga: 'Bende', lgaId: 'lga_bende', x: 190, y: 175, status: 'reporting', label: 'PU-0189 • Igbere • Bende' },
  { id: 'PU-0190', name: 'Bende I / PU 005', ward: 'Bende I', lga: 'Bende', lgaId: 'lga_bende', x: 230, y: 195, status: 'reporting', label: 'PU-0190 • Bende I' },

  // Arochukwu Cluster
  { id: 'pu_21', name: 'Ndi Oji / PU 001', ward: 'Ndi Oji', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 395, y: 190, status: 'verified', label: 'Ndi Oji / PU 001 • Arochukwu', votes: 455 },
  { id: 'pu_5', name: 'Arochukwu I / PU 005', ward: 'Arochukwu I', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 380, y: 245, status: 'verified', label: 'Arochukwu I / PU 005 • Arochukwu', votes: 493 },
  { id: 'PU-0410', name: 'Abam / PU 002', ward: 'Abam', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 375, y: 210, status: 'delayed', label: 'PU-0410 • Abam • Arochukwu', alert: 'Delayed ballot transit' },
  { id: 'PU-0411', name: 'Ututu / PU 003', ward: 'Ututu', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 350, y: 235, status: 'reporting', label: 'PU-0411 • Ututu • Arochukwu' },
  { id: 'PU-0412', name: 'Ihechiowa / PU 004', ward: 'Ihechiowa', lga: 'Arochukwu', lgaId: 'lga_arochukwu', x: 415, y: 215, status: 'reporting', label: 'PU-0412 • Ihechiowa' },

  // Ohafia Cluster
  { id: 'PU-0234', name: 'Asaga Ohafia / PU 004', ward: 'Asaga Ohafia', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 320, y: 130, status: 'incident', label: 'PU-0234 • Asaga Ohafia', alert: 'Reconciliation flag · 5.84% discrepancy' },
  { id: 'PU-0235', name: 'Elu Ohafia / PU 001', ward: 'Elu Ohafia', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 330, y: 150, status: 'delayed', label: 'PU-0235 • Elu Ohafia' },
  { id: 'PU-0236', name: 'Ebem Ohafia / PU 002', ward: 'Ebem Ohafia', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 305, y: 140, status: 'reporting', label: 'PU-0236 • Ebem Ohafia' },
  { id: 'PU-0237', name: 'Isiama / PU 005', ward: 'Isiama', lga: 'Ohafia', lgaId: 'lga_ohafia', x: 345, y: 165, status: 'verified', label: 'PU-0237 • Isiama Ohafia' },

  // Umunneochi Cluster
  { id: 'pu_7', name: 'Isiala / PU 007', ward: 'Isiala', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 150, y: 85, status: 'verified', label: 'Isiala / PU 007 • Umunneochi', votes: 498 },
  { id: 'PU-0419', name: 'Eke Market / PU 002', ward: 'Eke Market', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 165, y: 105, status: 'verified', label: 'PU-0419 • Eke Market • Umunneochi' },
  { id: 'PU-0420', name: 'Umunneochi I / PU 001', ward: 'Umunneochi I', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 135, y: 95, status: 'reporting', label: 'PU-0420 • Umunneochi I' },
  { id: 'PU-0421', name: 'Ahaba / PU 003', ward: 'Ahaba', lga: 'Umunneochi', lgaId: 'lga_umunneochi', x: 180, y: 90, status: 'reporting', label: 'PU-0421 • Ahaba • Umunneochi' },
];

export function LiveMap({
  selectedLga,
  onSelectLga,
  onDrillDown,
  lgas,
  recentlyUpdatedLga,
  recentlyUpdatedWard,
  recentlyUpdatedPu,
  latestVoteCount,
  activityEvents,
  kpis,
  className = '',
}: LiveMapProps) {
  const [geoLevel, setGeoLevel] = useState<'LGA' | 'Ward' | 'PU'>('LGA');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hoveredItem, setHoveredItem] = useState<any>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [showTelemetry, setShowTelemetry] = useState(true);

  function handleZoomIn() {
    setZoomLevel((prev) => Math.min(1.4, prev + 0.1));
  }

  function handleZoomOut() {
    setZoomLevel((prev) => Math.max(0.8, prev - 0.1));
  }

  // Calculate live district totals
  const totalReportingPUs = lgas?.reduce((acc, l) => acc + (l.reportingPUs || 0), 0) ?? 0;
  const totalPUsInDistrict = lgas?.reduce((acc, l) => acc + (l.totalPUs || 0), 0) ?? 546;
  const districtReportingPct =
    totalPUsInDistrict > 0 ? Number(((totalReportingPUs / totalPUsInDistrict) * 100).toFixed(1)) : 0;

  // Determine active transmitting node from props or latest activity event
  const latestEvent = activityEvents && activityEvents.length > 0 ? activityEvents[0] : null;

  // Resolve active PU node and Ward node
  const activeTransmission = useMemo(() => {
    // 1. Direct explicit socket prop
    if (recentlyUpdatedPu) {
      const match = PU_NODES.find((p) => {
        const idMatch = p.id.toLowerCase() === recentlyUpdatedPu.toLowerCase();
        const numMatch = recentlyUpdatedPu.replace(/\D/g, '') && p.id.replace(/\D/g, '') === recentlyUpdatedPu.replace(/\D/g, '');
        const nameMatch = p.name.toLowerCase().includes(recentlyUpdatedPu.toLowerCase()) || recentlyUpdatedPu.toLowerCase().includes(p.name.toLowerCase());
        return idMatch || numMatch || nameMatch;
      });
      if (match) {
        return {
          puId: match.id,
          wardCleanName: match.ward,
          lga: match.lga,
          votesText: latestVoteCount ? `+${latestVoteCount.toLocaleString()} votes` : '+486 votes',
          isLiveBurst: true,
        };
      }
    }

    // 2. Direct ward prop
    if (recentlyUpdatedWard) {
      const matchWard = WARD_NODES.find(
        (w) => w.cleanName.toLowerCase().includes(recentlyUpdatedWard.toLowerCase()) || recentlyUpdatedWard.toLowerCase().includes(w.cleanName.toLowerCase())
      );
      if (matchWard) {
        const matchingPu = PU_NODES.find((p) => p.ward === matchWard.cleanName);
        return {
          puId: matchingPu ? matchingPu.id : undefined,
          wardCleanName: matchWard.cleanName,
          lga: matchWard.lga,
          votesText: latestVoteCount ? `+${latestVoteCount.toLocaleString()} votes` : 'Ward Collation',
          isLiveBurst: true,
        };
      }
    }

    // 3. Fallback to latest result event in feed
    if (latestEvent && latestEvent.type === 'result_submitted') {
      const loc = (latestEvent.location || '').toLowerCase();
      const match = PU_NODES.find((p) => {
        const namePart = p.name.toLowerCase().split('/')[0].trim();
        return loc.includes(p.id.toLowerCase()) || loc.includes(namePart) || (p.ward && loc.includes(p.ward.toLowerCase()));
      });
      if (match) {
        // extract votes from title if present
        const voteMatch = (latestEvent.title || '').match(/(\d+[\d,]*)\s*votes/i);
        const votes = voteMatch ? `+${voteMatch[1]} votes` : '+486 votes';
        return {
          puId: match.id,
          wardCleanName: match.ward,
          lga: match.lga,
          votesText: votes,
          isLiveBurst: false,
        };
      }
    }

    // Default to the first verified transmitting node so the radar is always active & specific
    return {
      puId: 'pu_8',
      wardCleanName: 'Isuikwuato II',
      lga: 'Isuikwuato',
      votesText: '+486 votes',
      isLiveBurst: false,
    };
  }, [recentlyUpdatedPu, recentlyUpdatedWard, latestVoteCount, latestEvent]);

  // Which PU node should emit the signal circle?
  const activePuNodeId = selectedNodeId || activeTransmission?.puId || 'pu_8';
  // Which Ward node should emit the signal circle?
  const activeWardCleanName = selectedNodeId
    ? WARD_NODES.find((w) => w.id === selectedNodeId)?.cleanName
    : activeTransmission?.wardCleanName || 'Isuikwuato II';

  return (
    <div className={`relative overflow-hidden flex flex-col flex-1 min-h-0 w-full select-none ${className}`}>
      {/* Map Header */}
      <div className="flex items-center justify-between z-10 pb-4 mb-4 shrink-0 border-b border-white/[0.08]">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse shrink-0" />
          <div>
            <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
              {geoLevel === 'LGA'
                ? 'Geo Intel · 5 Senatorial LGAs'
                : geoLevel === 'Ward'
                  ? 'Geo Intel · 55 Electoral Wards'
                  : 'Geo Intel · 546 Polling Units'}
            </h3>
            <div className="text-[10px] font-semibold tracking-wider uppercase text-[#8A9BB8] mt-0.5">
              {geoLevel === 'LGA'
                ? 'Abia North Senatorial District · Live Collation Surveillance'
                : geoLevel === 'Ward'
                  ? 'Ward collation centers · Active signal telemetry'
                  : 'Live telemetry surveillance · 546 polling unit nodes'}
            </div>
          </div>
        </div>

        {/* Header Right Controls: HUD Toggle + Granularity Toggle Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowTelemetry((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11.5px] font-bold tracking-wide uppercase transition-all duration-150 cursor-pointer border select-none ${
              showTelemetry
                ? 'bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]/40 shadow-[0_0_12px_rgba(0,240,255,0.25)]'
                : 'bg-[#070D18] text-[#8A9BB8] border-white/10 hover:text-[#F1F5FB] hover:bg-white/[0.06]'
            }`}
            style={{ height: '34px', borderRadius: '10px' }}
            title={showTelemetry ? 'Hide Telemetry HUD' : 'Show Telemetry HUD'}
          >
            <Activity size={13} />
            <span>HUD</span>
          </button>

          {/* Granularity Toggle Buttons with generous breathing room, concentric padding, and optical centering */}
          <div
            className="inline-flex items-center gap-2 rounded-xl border select-none shrink-0"
            style={{
              background: '#070D18',
              borderColor: 'rgba(255, 255, 255, 0.16)',
              boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.6), 0 1px 2px rgba(255, 255, 255, 0.04)',
              padding: '6px',
              borderRadius: '14px',
            }}
          >
            {(['LGA', 'Ward', 'PU'] as const).map((level) => {
              const isActive = geoLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => {
                    setGeoLevel(level);
                    setHoveredItem(null);
                    setSelectedNodeId(null);
                  }}
                  className={`inline-flex items-center justify-center min-w-[70px] px-4 py-1.5 rounded-lg text-[12.5px] font-bold tracking-wide uppercase leading-normal transition-all duration-150 cursor-pointer select-none ${
                    isActive
                      ? 'bg-[#00F0FF] text-[#060B14] shadow-[0_0_16px_rgba(0,240,255,0.45)] ring-1 ring-[#00F0FF]'
                      : 'text-[#8A9BB8] hover:text-[#F1F5FB] hover:bg-white/[0.08]'
                  }`}
                  style={{
                    height: '34px',
                    borderRadius: '8px',
                  }}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dedicated Unobstructed Telemetry HUD Strip */}
      {showTelemetry && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#070D18]/95 backdrop-blur mb-3 shrink-0 shadow-lg animate-command-fade"
          style={{
            padding: '10px 16px',
            borderRadius: '12px',
          }}
        >
          {/* Left: Regional Coverage Telemetry */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/25 flex items-center justify-center text-[#00F0FF] shrink-0">
              <Activity size={16} />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold tracking-wider text-[#8A9BB8] uppercase">
                  {geoLevel === 'LGA'
                    ? 'Regional Coverage'
                    : geoLevel === 'Ward'
                      ? 'Ward Collation'
                      : 'Live PU Telemetry'}
                </span>
                <span className="text-sm font-black text-[#00F0FF] font-mono-num leading-none">
                  {geoLevel === 'LGA'
                    ? `${totalReportingPUs > 0 ? lgas?.filter((l) => l.reportingPUs > 0).length : 0} / 5`
                    : geoLevel === 'Ward'
                      ? `${Math.min(52, Math.max(1, Math.round((districtReportingPct / 100) * 52)))} / 52`
                      : `${districtReportingPct}%`}
                </span>
                <span className="text-[11px] font-semibold text-[#8A9BB8]">
                  {geoLevel === 'LGA'
                    ? 'LGAs Active'
                    : geoLevel === 'Ward'
                      ? 'Wards'
                      : 'PUs'}
                </span>
              </div>
              {/* Progress bar + PU collation stat */}
              <div className="flex items-center gap-2.5 mt-1">
                <div className="h-1.5 w-28 sm:w-36 bg-[#111B2B] rounded-full overflow-hidden ring-1 ring-white/10 shrink-0">
                  <div
                    className="h-full bg-gradient-to-r from-[#00D4FF] to-[#00F0FF] transition-all duration-500 rounded-full"
                    style={{
                      width: `${Math.max(2, districtReportingPct)}%`,
                      boxShadow: '0 0 8px rgba(0,240,255,0.7)',
                    }}
                  />
                </div>
                <span className="text-[10px] font-bold text-[#00E599] font-mono-num whitespace-nowrap">
                  {totalReportingPUs > 0
                    ? `${totalReportingPUs} PUs collated (${districtReportingPct}%)`
                    : 'Awaiting First Ballot'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Active Alerts & Close button */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-7 w-[1px] bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FF4D6D]/10 border border-[#FF4D6D]/25 flex items-center justify-center text-[#FF4D6D] shrink-0">
                <AlertTriangle size={15} />
              </div>
              <div className="flex flex-col">
                <div className="text-[9.5px] font-extrabold tracking-wider text-[#8A9BB8] uppercase">
                  Active Alerts
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-sm font-black text-[#FF4D6D] font-mono-num leading-none">
                    {kpis?.activeIncidents?.count ?? 14}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="rounded text-[9.5px] font-bold bg-[#FF4D6D]/15 text-[#FF4D6D] border border-[#FF4D6D]/30 uppercase"
                      style={{ padding: '2px 8px', borderRadius: '6px' }}
                    >
                      {kpis?.activeIncidents?.critical ?? 3} Critical
                    </span>
                    <span
                      className="rounded text-[9.5px] font-bold bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/30 uppercase"
                      style={{ padding: '2px 8px', borderRadius: '6px' }}
                    >
                      {kpis?.activeIncidents?.warnings ?? 11} Warnings
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Dismiss Button */}
            <button
              type="button"
              onClick={() => setShowTelemetry(false)}
              className="p-1.5 rounded-lg text-[#8A9BB8] hover:text-[#F1F5FB] hover:bg-white/10 transition-colors ml-1 cursor-pointer"
              title="Hide Telemetry Bar"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Map Canvas with Tactical Terrain & Glowing Vector Overlay */}
      <div className="relative flex-1 min-h-0 w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#04070E] flex items-center justify-center select-none shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
        {/* Radar grid lines */}
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(29,48,74,0.8) 1px, transparent 1px), linear-gradient(rgba(29,48,74,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(29,48,74,0.2) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Center Radar Glow */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.03)_0%,transparent_70%)]" />

        {/* SVG Tactical Vector Map */}
        <svg
          viewBox="85 45 385 245"
          className="w-full h-full cursor-grab active:cursor-grabbing transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Connecting mesh lines */}
          <g opacity={geoLevel === 'LGA' ? 0.35 : 0.15} stroke="#1D304A" strokeWidth="1" strokeDasharray="3,3">
            <line x1="160" y1="95" x2="140" y2="165" />
            <line x1="140" y1="165" x2="215" y2="185" />
            <line x1="215" y1="185" x2="325" y2="140" />
            <line x1="325" y1="140" x2="375" y2="200" />
          </g>

          {/* ── LAYER 1: LGA Boundaries ── */}
          {LGA_REGIONS.map((region) => {
            const isSelected = selectedLga === region.id;
            const isLgaMode = geoLevel === 'LGA';

            const liveLga = lgas?.find(
              (l) =>
                l.id.toLowerCase() === region.id.toLowerCase() ||
                l.name.toLowerCase() === region.name.toLowerCase().replace(' lga', '')
            );

            const reportingPct = liveLga !== undefined ? liveLga.reportingPct : region.reportingPct;
            const reportingPUs = liveLga !== undefined ? liveLga.reportingPUs : region.reportingPUs;
            const totalPUs = liveLga !== undefined ? liveLga.totalPUs : region.totalPUs;
            const leadPartyCode = liveLga?.leadPartyCode;

            const isTransmitting = Boolean(
              recentlyUpdatedLga &&
              (recentlyUpdatedLga.toLowerCase().includes(region.name.toLowerCase().replace(' lga', '')) ||
                region.name.toLowerCase().includes(recentlyUpdatedLga.toLowerCase()))
            );

            let fillColor = 'rgba(17, 27, 43, 0.45)';
            let strokeColor = region.strokeColor;

            if (reportingPUs > 0) {
              if (leadPartyCode === 'APC') {
                fillColor = 'rgba(59, 130, 246, 0.22)';
                strokeColor = '#3B82F6';
              } else if (leadPartyCode === 'PDP') {
                fillColor = 'rgba(245, 183, 43, 0.22)';
                strokeColor = '#F5B72B';
              } else if (leadPartyCode === 'LP') {
                fillColor = 'rgba(6, 182, 212, 0.22)';
                strokeColor = '#06B6D4';
              } else {
                fillColor = 'rgba(16, 185, 129, 0.22)';
                strokeColor = '#10B981';
              }
            }

            if (region.id === 'lga_ohafia') {
              strokeColor = '#EF4444';
            }

            if (isTransmitting) {
              strokeColor = '#00F0FF';
              fillColor = 'rgba(0, 240, 255, 0.35)';
            }

            return (
              <g key={region.id}>
                {/* Active transmission radar wave (LGA Mode) */}
                {isLgaMode && isTransmitting && (
                  <g className="pointer-events-none">
                    <circle cx={region.labelX} cy={region.labelY} r="6" fill="none" stroke="#00F0FF" strokeWidth="2">
                      <animate attributeName="r" from="6" to="44" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="stroke-width" from="2" to="0.3" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx={region.labelX} cy={region.labelY} r="6" fill="none" stroke="#00E599" strokeWidth="1.5">
                      <animate attributeName="r" from="6" to="44" dur="2s" begin="0.6s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.9" to="0" dur="2s" begin="0.6s" repeatCount="indefinite" />
                      <animate attributeName="stroke-width" from="1.5" to="0.2" dur="2s" begin="0.6s" repeatCount="indefinite" />
                    </circle>
                  </g>
                )}

                {/* LGA Vector Polygon */}
                <path
                  d={region.d}
                  fill={isLgaMode ? (isSelected ? 'rgba(245,183,43,0.25)' : fillColor) : 'rgba(10, 18, 30, 0.45)'}
                  stroke={isLgaMode ? (isSelected ? '#F5B72B' : strokeColor) : 'rgba(29, 48, 74, 0.7)'}
                  strokeWidth={isLgaMode ? (isSelected || isTransmitting ? 2.5 : 1.5) : 1}
                  className="transition-all duration-300 cursor-pointer"
                  onClick={() => {
                    onSelectLga(region.id);
                    onDrillDown?.('lga', region.id, region.name);
                  }}
                  onMouseEnter={() => {
                    if (isLgaMode) {
                      setHoveredItem({
                        type: 'lga',
                        title: region.name,
                        status: region.status,
                        stats: `${reportingPUs}/${totalPUs} PUs reporting (${reportingPct}%)`,
                        lead: liveLga ? `Leading: ${liveLga.leadCandidate}` : undefined,
                        alert: region.id === 'lga_ohafia' ? 'Reconciliation flag raised in Ward 7 (+282 votes)' : undefined,
                      });
                    }
                  }}
                  onMouseLeave={() => {
                    if (isLgaMode) setHoveredItem(null);
                  }}
                />

                {/* LGA Label & True Live Stats Badge */}
                {isLgaMode && (
                  <g className="pointer-events-none">
                    <text
                      x={region.labelX}
                      y={region.labelY - 7}
                      textAnchor="middle"
                      fill="#F1F5FB"
                      fontSize="10"
                      fontWeight="800"
                      letterSpacing="0.08em"
                      className="uppercase drop-shadow"
                    >
                      {region.name.replace(' LGA', '')}
                    </text>

                    <rect
                      x={region.labelX - 45}
                      y={region.labelY + 2}
                      width="90"
                      height="18"
                      rx="5"
                      fill="rgba(6, 11, 20, 0.92)"
                      stroke={isTransmitting ? '#00F0FF' : strokeColor}
                      strokeWidth={isTransmitting ? '1.5' : '1'}
                    />

                    <text
                      x={region.labelX}
                      y={region.labelY + 14}
                      textAnchor="middle"
                      fill={isTransmitting ? '#00F0FF' : '#F3F6FC'}
                      fontSize="7.5"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {isTransmitting
                        ? '● LIVE SYNC'
                        : reportingPUs > 0
                          ? `${reportingPct}% · ${reportingPUs} PUs`
                          : `0.0% · 0 PUs`}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* ── LAYER 2: WARD MODE ── */}
          {geoLevel === 'Ward' &&
            WARD_NODES.map((ward) => {
              const isAlert = ward.status === 'incident';
              const isVerified = ward.status === 'verified';
              const isDelayed = ward.status === 'delayed';

              // True signal transmission detection for this specific ward
              const isTransmittingWard =
                ward.cleanName.toLowerCase() === activeWardCleanName?.toLowerCase() ||
                (selectedNodeId && selectedNodeId === ward.id);

              let fill = '#10B981';
              let stroke = '#00E599';
              if (isAlert) {
                fill = '#EF4444';
                stroke = '#FF4D6D';
              } else if (isDelayed) {
                fill = '#F5B72B';
                stroke = '#FBBF24';
              } else if (isVerified) {
                fill = '#00D4FF';
                stroke = '#38BDF8';
              }

              return (
                <g
                  key={ward.id}
                  className="cursor-pointer transition-transform"
                  onClick={() => {
                    setSelectedNodeId(ward.id);
                    onDrillDown?.('ward', ward.id, `${ward.name} (${ward.lga})`);
                  }}
                  onMouseEnter={() =>
                    setHoveredItem({
                      type: 'ward',
                      title: `${ward.name} · ${ward.lga}`,
                      status: ward.status,
                      stats: `${ward.pct}% Collation Coverage · ${ward.pus} PUs`,
                      alert: ward.alert,
                    })
                  }
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* SPECIFIC TRANSMITTING SIGNAL CIRLE: Coming EXACTLY from this ward node (ward.x, ward.y) */}
                  {isTransmittingWard && (
                    <g className="pointer-events-none">
                      {/* Signal Wave 1 */}
                      <circle cx={ward.x} cy={ward.y} r="4" fill="none" stroke="#00F0FF" strokeWidth="2">
                        <animate attributeName="r" from="4" to="26" dur="1.8s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="1" to="0" dur="1.8s" repeatCount="indefinite" />
                        <animate attributeName="stroke-width" from="2" to="0.3" dur="1.8s" repeatCount="indefinite" />
                      </circle>
                      {/* Signal Wave 2 (0.6s offset) */}
                      <circle cx={ward.x} cy={ward.y} r="4" fill="none" stroke="#00E599" strokeWidth="1.6">
                        <animate attributeName="r" from="4" to="26" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.9" to="0" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                        <animate attributeName="stroke-width" from="1.6" to="0.2" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                      </circle>
                      {/* Glowing transceiver aura */}
                      <circle cx={ward.x} cy={ward.y} r="7" fill="#00F0FF" opacity="0.3">
                        <animate attributeName="r" values="6;9;6" dur="1.4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.5;0.15;0.5" dur="1.4s" repeatCount="indefinite" />
                      </circle>
                      {/* Precise Floating HUD Callout Banner pointing to (ward.x, ward.y) */}
                      <line x1={ward.x} y1={ward.y - 6} x2={ward.x} y2={ward.y - 14} stroke="#00F0FF" strokeWidth="1" strokeDasharray="1,1" />
                      <rect
                        x={ward.x - 42}
                        y={ward.y - 28}
                        width="84"
                        height="15"
                        rx="3.5"
                        fill="rgba(4, 8, 16, 0.95)"
                        stroke="#00F0FF"
                        strokeWidth="0.9"
                      />
                      <text
                        x={ward.x}
                        y={ward.y - 18}
                        textAnchor="middle"
                        fill="#00F0FF"
                        fontSize="7"
                        fontWeight="900"
                        letterSpacing="0.05em"
                        fontFamily="monospace"
                      >
                        ● {activeTransmission?.votesText || 'WARD COLLATING'}
                      </text>
                    </g>
                  )}

                  {/* High-precision Warning Pulse for Incidents (No blurry transform-origin blobs!) */}
                  {isAlert && !isTransmittingWard && (
                    <g className="pointer-events-none">
                      <circle cx={ward.x} cy={ward.y} r="4" fill="none" stroke="#FF4D6D" strokeWidth="1.5">
                        <animate attributeName="r" from="4" to="18" dur="2.2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.9" to="0" dur="2.2s" repeatCount="indefinite" />
                      </circle>
                    </g>
                  )}

                  {/* Ward Node Base Circle */}
                  <circle
                    cx={ward.x}
                    cy={ward.y}
                    r={isTransmittingWard ? 10 : 8}
                    fill={isTransmittingWard ? '#00F0FF' : fill}
                    fillOpacity="0.25"
                    stroke={isTransmittingWard ? '#00F0FF' : stroke}
                    strokeWidth={isTransmittingWard ? 2 : 1}
                    strokeDasharray={isDelayed ? '2,2' : undefined}
                  />

                  {/* Center Hub Diamond Marker */}
                  <rect
                    x={ward.x - 3}
                    y={ward.y - 3}
                    width="6"
                    height="6"
                    transform={`rotate(45 ${ward.x} ${ward.y})`}
                    fill={isTransmittingWard ? '#00F0FF' : stroke}
                  />

                  {/* Ward Name Label */}
                  <text
                    x={ward.x}
                    y={ward.y + 13}
                    textAnchor="middle"
                    fill={isTransmittingWard ? '#00F0FF' : '#C9D6E8'}
                    fontSize="7"
                    fontWeight={isTransmittingWard ? '900' : '700'}
                    className="pointer-events-none drop-shadow"
                  >
                    {ward.name}
                  </text>
                </g>
              );
            })}

          {/* ── LAYER 3: PU MODE ── */}
          {geoLevel === 'PU' &&
            PU_NODES.map((pu) => {
              const isAlert = pu.status === 'incident';
              const isVerified = pu.status === 'verified';
              const isDelayed = pu.status === 'delayed';

              // True signal transmission detection for this specific polling unit
              const isTransmittingPU =
                pu.id === activePuNodeId ||
                pu.name.toLowerCase() === activeTransmission?.puId?.toLowerCase() ||
                (selectedNodeId && selectedNodeId === pu.id);

              let fill = '#10B981';
              let halo = 'rgba(16, 185, 129, 0.2)';

              if (isAlert) {
                fill = '#EF4444';
                halo = 'rgba(239, 68, 68, 0.25)';
              } else if (isDelayed) {
                fill = '#F5B72B';
                halo = 'rgba(245, 183, 43, 0.25)';
              } else if (isVerified) {
                fill = '#00D4FF';
                halo = 'rgba(0, 212, 255, 0.25)';
              }

              return (
                <g
                  key={pu.id}
                  className="cursor-pointer"
                  onMouseEnter={() =>
                    setHoveredItem({
                      type: 'pu',
                      title: pu.label,
                      status: pu.status,
                      stats: `Telemetry Node ID: ${pu.id}${pu.votes ? ` · ${pu.votes} votes logged` : ''}`,
                      alert: pu.alert,
                    })
                  }
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => {
                    setSelectedNodeId(pu.id);
                    onDrillDown?.('pu', pu.id, pu.label);
                  }}
                >
                  {/* SPECIFIC TRANSMITTING SIGNAL CIRCLE: Coming EXACTLY from this PU node (pu.x, pu.y) */}
                  {isTransmittingPU && (
                    <g className="pointer-events-none">
                      {/* Signal Wave 1 - Outward Expanding Concentric Wave */}
                      <circle cx={pu.x} cy={pu.y} r="3" fill="none" stroke="#00F0FF" strokeWidth="2">
                        <animate attributeName="r" from="3" to="24" dur="1.8s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="1" to="0" dur="1.8s" repeatCount="indefinite" />
                        <animate attributeName="stroke-width" from="2" to="0.3" dur="1.8s" repeatCount="indefinite" />
                      </circle>
                      {/* Signal Wave 2 - Phased 0.6s offset */}
                      <circle cx={pu.x} cy={pu.y} r="3" fill="none" stroke="#00E599" strokeWidth="1.6">
                        <animate attributeName="r" from="3" to="24" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.9" to="0" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                        <animate attributeName="stroke-width" from="1.6" to="0.2" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                      </circle>
                      {/* Center Transceiver Core Flash */}
                      <circle cx={pu.x} cy={pu.y} r="6" fill="#00F0FF" opacity="0.35">
                        <animate attributeName="r" values="5;7.5;5" dur="1.2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.6;0.15;0.6" dur="1.2s" repeatCount="indefinite" />
                      </circle>

                      {/* Precise Floating HUD Callout Banner pointing directly down to (pu.x, pu.y) */}
                      <line x1={pu.x} y1={pu.y - 4} x2={pu.x} y2={pu.y - 12} stroke="#00F0FF" strokeWidth="1" strokeDasharray="1,1" />
                      <rect
                        x={pu.x - 36}
                        y={pu.y - 23}
                        width="72"
                        height="11"
                        rx="2"
                        fill="rgba(4, 8, 16, 0.95)"
                        stroke="#00F0FF"
                        strokeWidth="0.8"
                      />
                      <text
                        x={pu.x}
                        y={pu.y - 15}
                        textAnchor="middle"
                        fill="#00F0FF"
                        fontSize="6.5"
                        fontWeight="900"
                        letterSpacing="0.05em"
                        fontFamily="monospace"
                      >
                        ● {activeTransmission?.votesText || 'COLLATING NOW'}
                      </text>
                    </g>
                  )}

                  {/* Clean, Precise Alert Ring for Incidents (No blurry transform-origin blobs) */}
                  {isAlert && !isTransmittingPU && (
                    <g className="pointer-events-none">
                      <circle cx={pu.x} cy={pu.y} r="3" fill="none" stroke="#EF4444" strokeWidth="1.4">
                        <animate attributeName="r" from="3" to="16" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.9" to="0" dur="2s" repeatCount="indefinite" />
                      </circle>
                    </g>
                  )}

                  {/* Static Node Outer Halo & Core */}
                  <circle cx={pu.x} cy={pu.y} r={isTransmittingPU ? 5.5 : 4} fill={isTransmittingPU ? 'rgba(0,240,255,0.3)' : halo} />
                  <circle cx={pu.x} cy={pu.y} r={isTransmittingPU ? 3 : 2.2} fill={isTransmittingPU ? '#00F0FF' : fill} />
                </g>
              );
            })}
        </svg>

        {/* Hovered Tooltip */}
        {hoveredItem && (
          <div
            className="absolute top-5 right-5 z-[1001] bg-[#070B12]/95 border border-white/15 shadow-2xl text-xs text-[#F3F6FC] animate-command-fade pointer-events-none backdrop-blur max-w-xs"
            style={{
              padding: '16px 20px',
              borderRadius: '14px',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.7), 0 0 16px rgba(0, 240, 255, 0.1)',
            }}
          >
            <div className="font-bold flex items-center gap-2.5 text-[#00F0FF] text-[13.5px] mb-2">
              {hoveredItem.status === 'incident' ? (
                <AlertTriangle size={15} className="text-[#EF4444] shrink-0" />
              ) : hoveredItem.type === 'lga' ? (
                <Layers size={15} className="shrink-0" />
              ) : hoveredItem.type === 'ward' ? (
                <MapPin size={15} className="shrink-0" />
              ) : (
                <Radio size={15} className="shrink-0" />
              )}
              <span>{hoveredItem.title}</span>
            </div>
            {hoveredItem.stats && (
              <div className="text-[11px] text-[#A0B0C8] font-mono-num mb-1.5">
                {hoveredItem.stats}
              </div>
            )}
            {hoveredItem.lead && (
              <div className="text-[11px] text-[#22C55E] font-semibold mb-1.5">
                {hoveredItem.lead}
              </div>
            )}
            {hoveredItem.alert && (
              <div className="text-[10.5px] text-[#FF4D6D] font-bold mt-2.5 pt-2.5 border-t border-white/10 flex items-center gap-2 leading-relaxed">
                <span>⚠️ {hoveredItem.alert}</span>
              </div>
            )}
          </div>
        )}

        {/* Map Legend */}
        <div
          className="absolute bottom-4 right-16 z-20 bg-[#0A1220]/95 backdrop-blur border border-white/10 flex items-center gap-4 pointer-events-auto shadow-lg"
          style={{
            padding: '9px 16px',
            borderRadius: '10px',
          }}
        >
          {geoLevel === 'LGA' ? (
            <>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#3B82F6]" />
                <span>APC</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#F5B72B]" />
                <span>PDP</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#06B6D4]" />
                <span>LP</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#EF4444]" />
                <span>Alert</span>
              </div>
            </>
          ) : geoLevel === 'Ward' ? (
            <>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span>Reporting</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF]" />
                <span>Verified</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <span>Incident</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF]" />
                <span>Transmitting</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF]" />
                <span>Verified</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-[#8A9BB8] uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                <span>Exception</span>
              </div>
            </>
          )}
        </div>

        {/* Map Zoom Controls */}
        <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={handleZoomIn}
            className="bg-[#0A1220]/90 border border-white/10 flex items-center justify-center text-[#8A9BB8] hover:text-[#EEF2FA] transition-colors cursor-pointer"
            style={{ width: '34px', height: '34px', borderRadius: '8px' }}
            title="Zoom In"
          >
            <ZoomIn size={14} />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="bg-[#0A1220]/90 border border-white/10 flex items-center justify-center text-[#8A9BB8] hover:text-[#EEF2FA] transition-colors cursor-pointer"
            style={{ width: '34px', height: '34px', borderRadius: '8px' }}
            title="Zoom Out"
          >
            <ZoomOut size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
