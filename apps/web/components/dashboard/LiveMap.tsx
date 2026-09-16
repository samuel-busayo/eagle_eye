'use client';

import React, { useState } from 'react';
import { Compass, ZoomIn, ZoomOut, AlertTriangle } from 'lucide-react';

interface LiveMapProps {
  selectedLga: string | null;
  onSelectLga: (lgaId: string | null) => void;
  onDrillDown?: (level: 'lga' | 'ward' | 'pu', id: string, name: string) => void;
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
}

// Vector polygons matching Abia North geography from reference screenshot
const LGA_REGIONS: LgaRegion[] = [
  {
    id: 'lga_bende',
    name: 'Bende LGA',
    d: 'M 180,120 L 260,110 L 290,170 L 250,230 L 190,225 L 140,170 Z',
    labelX: 200,
    labelY: 100,
    status: 'healthy',
    fillColor: 'rgba(16, 185, 129, 0.12)',
    strokeColor: '#10B981',
  },
  {
    id: 'lga_ohafia',
    name: 'Ohafia LGA',
    d: 'M 260,110 L 320,80 L 375,120 L 350,195 L 290,170 Z',
    labelX: 330,
    labelY: 135,
    status: 'critical',
    fillColor: 'rgba(239, 68, 68, 0.28)',
    strokeColor: '#EF4444',
  },
  {
    id: 'lga_arochukwu',
    name: 'Arochukwu LGA',
    d: 'M 350,195 L 375,120 L 440,165 L 430,250 L 330,255 L 290,215 Z',
    labelX: 410,
    labelY: 140,
    status: 'warning',
    fillColor: 'rgba(6, 182, 212, 0.12)',
    strokeColor: '#06B6D4',
  },
  {
    id: 'lga_umuahia_north',
    name: 'Umuahia North LGA',
    d: 'M 140,170 L 190,225 L 210,290 L 145,295 L 130,230 Z',
    labelX: 135,
    labelY: 215,
    status: 'healthy',
    fillColor: 'rgba(16, 185, 129, 0.14)',
    strokeColor: '#10B981',
  },
  {
    id: 'lga_umuahia_south',
    name: 'Umuahia South LGA',
    d: 'M 145,295 L 210,290 L 250,335 L 180,360 L 140,330 Z',
    labelX: 165,
    labelY: 340,
    status: 'healthy',
    fillColor: 'rgba(59, 130, 246, 0.12)',
    strokeColor: '#3B82F6',
  },
];

// Tactical node points across the region
const MAP_NODES = [
  // Ohafia cluster (critical alert node)
  {
    id: 'PU-0234',
    x: 320,
    y: 130,
    status: 'incident',
    label: 'PU-0234 • Ward 7 (Reconciliation Flag)',
    lgaId: 'lga_ohafia',
  },
  {
    id: 'n2',
    x: 325,
    y: 155,
    status: 'delayed',
    label: 'PU-0235 • Ward 7 Ohafia',
    lgaId: 'lga_ohafia',
  },
  { id: 'n3', x: 305, y: 140, status: 'reporting', label: 'Ward 2 Ohafia', lgaId: 'lga_ohafia' },
  { id: 'n4', x: 345, y: 165, status: 'verified', label: 'Ward 5 Ohafia', lgaId: 'lga_ohafia' },

  // Bende cluster
  {
    id: 'n5',
    x: 210,
    y: 140,
    status: 'reporting',
    label: 'PU-0187 • Ward 4 Bende',
    lgaId: 'lga_bende',
  },
  { id: 'n6', x: 240, y: 155, status: 'verified', label: 'Ward 3 Bende', lgaId: 'lga_bende' },
  { id: 'n7', x: 190, y: 175, status: 'reporting', label: 'Ward 6 Bende', lgaId: 'lga_bende' },
  { id: 'n8', x: 230, y: 195, status: 'reporting', label: 'Ward 1 Bende', lgaId: 'lga_bende' },
  { id: 'n9', x: 200, y: 130, status: 'reporting', label: 'Ward 8 Bende', lgaId: 'lga_bende' },

  // Arochukwu cluster
  {
    id: 'n10',
    x: 375,
    y: 210,
    status: 'delayed',
    label: 'Ward 12 Arochukwu',
    lgaId: 'lga_arochukwu',
  },
  {
    id: 'n11',
    x: 350,
    y: 235,
    status: 'reporting',
    label: 'Ward 4 Arochukwu',
    lgaId: 'lga_arochukwu',
  },
  {
    id: 'n12',
    x: 395,
    y: 190,
    status: 'verified',
    label: 'Ward 8 Arochukwu',
    lgaId: 'lga_arochukwu',
  },
  {
    id: 'n13',
    x: 380,
    y: 245,
    status: 'reporting',
    label: 'Ward 1 Arochukwu',
    lgaId: 'lga_arochukwu',
  },

  // Umuahia North cluster
  {
    id: 'n14',
    x: 165,
    y: 235,
    status: 'reporting',
    label: 'PU-0142 • Ward 3 Umuahia N',
    lgaId: 'lga_umuahia_north',
  },
  {
    id: 'n15',
    x: 180,
    y: 260,
    status: 'verified',
    label: 'Ward 5 Umuahia N',
    lgaId: 'lga_umuahia_north',
  },
  {
    id: 'n16',
    x: 155,
    y: 275,
    status: 'reporting',
    label: 'Ward 2 Umuahia N',
    lgaId: 'lga_umuahia_north',
  },

  // Umuahia South cluster
  {
    id: 'n17',
    x: 185,
    y: 320,
    status: 'reporting',
    label: 'Ward 12 Umuahia S',
    lgaId: 'lga_umuahia_south',
  },
  {
    id: 'n18',
    x: 215,
    y: 315,
    status: 'reporting',
    label: 'Ward 3 Umuahia S',
    lgaId: 'lga_umuahia_south',
  },
  {
    id: 'n19',
    x: 170,
    y: 345,
    status: 'verified',
    label: 'Ward 7 Umuahia S',
    lgaId: 'lga_umuahia_south',
  },
];

interface LiveMapProps {
  selectedLga: string | null;
  onSelectLga: (lgaId: string | null) => void;
  onDrillDown?: (level: 'lga' | 'ward' | 'pu', id: string, name: string) => void;
  className?: string;
}

export function LiveMap({ selectedLga, onSelectLga, onDrillDown, className = '' }: LiveMapProps) {
  const [geoLevel, setGeoLevel] = useState<'LGA' | 'Ward' | 'PU'>('LGA');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [hoveredNode, setHoveredNode] = useState<any>(null);

  function handleZoomIn() {
    setZoomLevel((prev) => Math.min(1.4, prev + 0.1));
  }

  function handleZoomOut() {
    setZoomLevel((prev) => Math.max(0.8, prev - 0.1));
  }

  return (
    <div
      className={`p-4 relative overflow-hidden flex flex-col h-full justify-between select-none ${className}`}
    >
      {/* Map Header */}
      <div className="flex items-center justify-between z-10 pb-3 mb-2 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
          <div>
            <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
              Geo Intel · Abia North Map
            </h3>
            <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
              Live geospatial surveillance · 512 telemetry nodes
            </div>
          </div>
        </div>

        {/* Granularity Toggle Buttons (SOC Style) */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#0A1220] border border-white/10">
          {(['LGA', 'Ward', 'PU'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setGeoLevel(level)}
              className={`soc-filter-pill ${
                geoLevel === level ? 'soc-filter-pill-active' : 'soc-filter-pill-inactive'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Map Canvas with Tactical Terrain & Glowing Vector Overlay */}
      <div className="relative flex-1 w-full rounded overflow-hidden border border-[#1D304A]/60 bg-[#04070B] flex items-center justify-center select-none shadow-[inset_0_0_60px_rgba(0,0,0,0.8)]">
        {/* Subtle tactical satellite topography grid pattern */}
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(29,48,74,0.8) 1px, transparent 1px), linear-gradient(rgba(29,48,74,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(29,48,74,0.2) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Center Radar Glow */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.03)_0%,transparent_70%)]" />

        {/* SVG Tactical Vector Map */}
        <svg
          viewBox="100 60 380 320"
          className="w-full h-full cursor-grab active:cursor-grabbing transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Subtle connecting mesh lines */}
          <g opacity="0.15" stroke="#1D304A" strokeWidth="1" strokeDasharray="3,3">
            <line x1="200" y1="140" x2="320" y2="130" />
            <line x1="320" y1="130" x2="375" y2="210" />
            <line x1="200" y1="140" x2="165" y2="235" />
            <line x1="165" y1="235" x2="185" y2="320" />
          </g>

          {/* LGA Polygons */}
          {LGA_REGIONS.map((region) => {
            const isSelected = selectedLga === region.id;

            return (
              <g key={region.id}>
                <path
                  d={region.d}
                  fill={isSelected ? 'rgba(245,183,43,0.08)' : 'rgba(13, 22, 36, 0.4)'}
                  stroke={isSelected ? '#F5B72B' : '#1D304A'}
                  strokeWidth={isSelected ? 1.5 : 1}
                  className="transition-all duration-300 cursor-pointer hover:fill-[rgba(245,183,43,0.15)] hover:stroke-[#F5B72B]"
                  onClick={() => {
                    onSelectLga(region.id);
                    onDrillDown?.('lga', region.id, region.name);
                  }}
                />

                {/* LGA Label */}
                <text
                  x={region.labelX}
                  y={region.labelY}
                  textAnchor="middle"
                  fill={isSelected ? '#F5B72B' : '#53627A'}
                  fontSize="9"
                  fontWeight="600"
                  letterSpacing="0.06em"
                  className="pointer-events-none uppercase transition-colors"
                >
                  {region.name}
                </text>
              </g>
            );
          })}

          {/* Nodes (Points) */}
          {MAP_NODES.map((node) => {
            let fill = '#22C55E';
            let halo = 'rgba(34, 197, 94, 0.15)';
            let isPulse = false;

            if (node.status === 'incident') {
              fill = '#EF4444';
              halo = 'rgba(239, 68, 68, 0.25)';
              isPulse = true;
            } else if (node.status === 'delayed') {
              fill = '#F5B72B';
              halo = 'rgba(245, 183, 43, 0.2)';
            } else if (node.status === 'verified') {
              fill = '#3B82F6';
              halo = 'rgba(59, 130, 246, 0.2)';
            }

            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => onDrillDown?.('pu', node.id, node.label)}
              >
                {/* Subtle base glow ring */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isPulse ? 10 : 7}
                  fill={halo}
                  className="transition-all"
                />
                {/* Core dot */}
                <circle cx={node.x} cy={node.y} r={isPulse ? 3.5 : 2.5} fill={fill} />
                {isPulse && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={14}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth={1}
                    className="animate-ping origin-center opacity-70"
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Hovered Node Tooltip */}
        {hoveredNode && (
          <div className="absolute top-16 right-4 z-[1001] bg-[#070B12]/95 border border-[#1D304A] rounded px-3 py-2 shadow-xl text-xs text-[#F3F6FC] animate-command-fade pointer-events-none backdrop-blur">
            <div className="font-bold flex items-center gap-1.5">
              {hoveredNode.status === 'incident' && (
                <AlertTriangle size={12} className="text-[#EF4444]" />
              )}
              <span>{hoveredNode.label}</span>
            </div>
            <div className="text-[9px] text-[#53627A] font-bold tracking-widest uppercase mt-1">
              STATUS:{' '}
              <span
                className={
                  hoveredNode.status === 'incident'
                    ? 'text-[#EF4444]'
                    : hoveredNode.status === 'delayed'
                      ? 'text-[#F5B72B]'
                      : hoveredNode.status === 'verified'
                        ? 'text-[#3B82F6]'
                        : 'text-[#22C55E]'
                }
              >
                {hoveredNode.status}
              </span>
            </div>
          </div>
        )}

        {/* Intelligence Overlay (Behance SOC Style Glass) */}
        <div className="absolute top-3 left-3 z-20 flex gap-2.5 pointer-events-none">
          {/* Main Coverage Stats */}
          <div className="bg-[#0A1220]/90 backdrop-blur border border-white/10 rounded-lg p-2.5 shadow-xl pointer-events-auto">
            <div className="text-[8.5px] font-bold tracking-widest text-[#8A9BB8] uppercase mb-1">
              Live Coverage
            </div>
            <div className="flex items-baseline gap-2 mb-1.5">
              <div className="text-lg font-black text-[#00F0FF] font-mono-num leading-none">
                87.1%
              </div>
              <div className="text-[9.5px] font-semibold text-[#8A9BB8]">446/512 PUs</div>
            </div>

            {/* Reporting Bar */}
            <div className="h-1 w-full bg-[#111B2B] rounded-full overflow-hidden mb-1">
              <div
                className="h-full bg-[#00F0FF]"
                style={{ width: '87.1%', boxShadow: '0 0 8px rgba(0,240,255,0.6)' }}
              />
            </div>
            <div className="text-[8px] font-bold text-[#00E599] uppercase tracking-wider">
              +2.0% Last Hour
            </div>
          </div>

          {/* Incident Stats */}
          <div className="bg-[#0A1220]/90 backdrop-blur border border-white/10 rounded-lg p-2.5 shadow-xl pointer-events-auto flex flex-col justify-center">
            <div className="text-[8.5px] font-bold tracking-widest text-[#8A9BB8] uppercase mb-1">
              Active Alerts
            </div>
            <div className="flex items-center gap-2">
              <div className="text-lg font-black text-[#FF4D6D] font-mono-num leading-none">14</div>
              <div className="flex flex-col">
                <div className="text-[8px] font-black text-[#FF4D6D] uppercase tracking-wider leading-tight">
                  3 CRITICAL
                </div>
                <div className="text-[8px] font-bold text-[#F5B72B] uppercase tracking-wider leading-tight">
                  11 WARNINGS
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Legend (Bottom Right - compact) */}
        <div className="absolute bottom-3 right-10 z-20 bg-[#0A1220]/90 backdrop-blur border border-white/10 rounded-lg px-2.5 py-1.5 flex items-center gap-3 pointer-events-auto shadow-md">
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold tracking-wider text-[#8A9BB8] uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#00E599]"
              style={{ boxShadow: '0 0 6px #00E599' }}
            />
            <span>Reporting</span>
          </div>
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold tracking-wider text-[#8A9BB8] uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#F5B72B]"
              style={{ boxShadow: '0 0 6px #F5B72B' }}
            />
            <span>Delayed</span>
          </div>
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold tracking-wider text-[#8A9BB8] uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#FF4D6D]"
              style={{ boxShadow: '0 0 6px #FF4D6D' }}
            />
            <span>Incident</span>
          </div>
          <div className="flex items-center gap-1.5 text-[8.5px] font-bold tracking-wider text-[#8A9BB8] uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]"
              style={{ boxShadow: '0 0 6px #00F0FF' }}
            />
            <span>Verified</span>
          </div>
        </div>

        {/* Compass Rose */}
        <div className="absolute bottom-3 left-3 z-20 w-7 h-7 rounded border border-[#1D304A]/80 bg-[#070B12]/85 backdrop-blur flex items-center justify-center text-[#53627A] select-none">
          <Compass size={14} />
        </div>

        {/* Zoom Controls */}
        <div className="absolute bottom-3 right-3 z-20 flex flex-col bg-[#070B12]/85 backdrop-blur border border-[#1D304A]/80 rounded overflow-hidden">
          <button
            type="button"
            onClick={handleZoomIn}
            className="w-7 h-7 flex items-center justify-center text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#111B2B] transition-colors border-b border-[#1D304A] cursor-pointer"
          >
            <ZoomIn size={12} />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="w-7 h-7 flex items-center justify-center text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#111B2B] transition-colors cursor-pointer"
          >
            <ZoomOut size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
