'use client';

import React, { useState } from 'react';
import {
  Compass,
  Radio,
  MapPin,
  Car,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Wifi,
  Navigation,
} from 'lucide-react';
import { DispatchDetails } from './ExecutiveDispatchModal';

interface TacticalRadarMapProps {
  activeDispatch?: DispatchDetails | null;
  onSelectLga?: (lga: string) => void;
  selectedLga?: string;
}

export function TacticalRadarMap({
  activeDispatch,
  onSelectLga,
  selectedLga = 'Ohafia',
}: TacticalRadarMapProps) {
  const [hoveredLga, setHoveredLga] = useState<string | null>(null);

  const lgas = [
    {
      id: 'Ohafia',
      name: 'Ohafia LGA',
      cx: 340,
      cy: 160,
      radius: 46,
      status: 'critical',
      incidents: 1,
      collationPct: 87.4,
      discrepancy: '+282 votes (Ward 7)',
      agents: 102,
    },
    {
      id: 'Arochukwu',
      name: 'Arochukwu LGA',
      cx: 440,
      cy: 220,
      radius: 42,
      status: 'warning',
      incidents: 1,
      collationPct: 89.4,
      discrepancy: 'Delayed packet (Ward 12)',
      agents: 94,
    },
    {
      id: 'Bende',
      name: 'Bende LGA',
      cx: 240,
      cy: 210,
      radius: 52,
      status: 'healthy',
      incidents: 0,
      collationPct: 94.1,
      discrepancy: '0.00% Variance',
      agents: 108,
    },
    {
      id: 'Isuikwuato',
      name: 'Isuikwuato LGA',
      cx: 160,
      cy: 130,
      radius: 44,
      status: 'healthy',
      incidents: 0,
      collationPct: 91.0,
      discrepancy: '0.00% Variance',
      agents: 88,
    },
    {
      id: 'Umunneochi',
      name: 'Umunneochi LGA',
      cx: 90,
      cy: 80,
      radius: 38,
      status: 'healthy',
      incidents: 0,
      collationPct: 85.5,
      discrepancy: '0.00% Variance',
      agents: 76,
    },
  ];

  return (
    <div 
      className="command-card relative overflow-hidden"
      style={{
        padding: '30px 34px',
        borderRadius: '18px',
        background: '#0C1420',
        border: '1px solid rgba(41, 67, 98, 0.6)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
      }}
    >
      {/* Top Header of the Tactical Radar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-[#1D304A]">
        <div className="flex items-center gap-3">
          <Compass size={20} className="text-[#00F0FF] animate-spin-slow" />
          <h3 className="section-title text-sm tracking-wider text-[#F3F6FC] font-black">
            ABIA NORTH GEOGRAPHIC SITUATION RADAR & FIELD TELEMETRY
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 text-xs">
          <div 
            className="flex items-center gap-2 text-[#22C55E] bg-[#22C55E]/10 border border-[#22C55E]/30"
            style={{ padding: '6px 14px', borderRadius: '8px' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
            <span className="font-mono text-[11px] font-bold">532/546 Field Agents Checked In</span>
          </div>

          <div 
            className="flex items-center gap-2 text-[#00F0FF] font-mono text-[11px] font-bold bg-[#00F0FF]/10 border border-[#00F0FF]/30"
            style={{ padding: '6px 14px', borderRadius: '8px' }}
          >
            <Radio size={13} />
            <span>MESH ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Radar SVG on left, Telemetry on right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Radar Vector SVG Container */}
        <div 
          className="md:col-span-8 bg-[#090F1C] border border-[#1D304A] rounded-2xl relative flex items-center justify-center min-h-[320px] overflow-hidden"
          style={{ padding: '24px 20px' }}
        >
          {/* Subtle Radar Grid Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.04)_0%,transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 opacity-15 pointer-events-none bg-[linear-gradient(to_right,#1D304A_1px,transparent_1px),linear-gradient(to_bottom,#1D304A_1px,transparent_1px)] bg-[size:32px_32px]" />

          <svg viewBox="0 0 540 300" className="w-full h-full max-h-[290px] select-none">
            <defs>
              <radialGradient id="pulseOhafia" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="pulseGreen" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#22C55E" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Connecting tactical links */}
            <line x1="90" y1="80" x2="160" y2="130" stroke="#1D304A" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="160" y1="130" x2="240" y2="210" stroke="#1D304A" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="240" y1="210" x2="340" y2="160" stroke="#1D304A" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="340" y1="160" x2="440" y2="220" stroke="#1D304A" strokeWidth="2" strokeDasharray="3 3" />

            {/* Render LGAs */}
            {lgas.map((lga) => {
              const isSelected = selectedLga === lga.id;
              const isHovered = hoveredLga === lga.id;
              let fill = '#111D31';
              let stroke = '#294362';
              let pulseColor = '#22C55E';

              if (lga.status === 'critical') {
                stroke = '#EF4444';
                pulseColor = '#EF4444';
                fill = '#220F16';
              } else if (lga.status === 'warning') {
                stroke = '#F5B72B';
                pulseColor = '#F5B72B';
                fill = '#261C0D';
              } else {
                stroke = '#22C55E';
                fill = '#0E241B';
              }

              return (
                <g
                  key={lga.id}
                  onClick={() => onSelectLga?.(lga.id)}
                  onMouseEnter={() => setHoveredLga(lga.id)}
                  onMouseLeave={() => setHoveredLga(null)}
                  className="cursor-pointer transition-all duration-300"
                >
                  {/* Outer pulse circle for flagged or selected */}
                  {lga.status === 'critical' && (
                    <circle
                      cx={lga.cx}
                      cy={lga.cy}
                      r={lga.radius + 14}
                      fill="url(#pulseOhafia)"
                      className="animate-pulse"
                    />
                  )}

                  {/* LGA Node Circle */}
                  <circle
                    cx={lga.cx}
                    cy={lga.cy}
                    r={lga.radius}
                    fill={fill}
                    stroke={isSelected ? '#00F0FF' : stroke}
                    strokeWidth={isSelected ? 3 : 1.8}
                    className="transition-all"
                  />

                  {/* Center pin dot */}
                  <circle
                    cx={lga.cx}
                    cy={lga.cy - 8}
                    r="4"
                    fill={pulseColor}
                    className={lga.status === 'critical' ? 'animate-ping' : ''}
                  />

                  {/* Label */}
                  <text
                    x={lga.cx}
                    y={lga.cy + 6}
                    textAnchor="middle"
                    fill="#F3F6FC"
                    fontSize="10"
                    fontWeight="bold"
                    letterSpacing="0.5"
                  >
                    {lga.id.toUpperCase()}
                  </text>

                  {/* Collation badge text */}
                  <text
                    x={lga.cx}
                    y={lga.cy + 20}
                    textAnchor="middle"
                    fill={lga.status === 'critical' ? '#EF4444' : '#8B9AB5'}
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {lga.collationPct}%
                  </text>
                </g>
              );
            })}

            {/* Active Rapid Response Unit transit animation */}
            {activeDispatch && (
              <g className="animate-command-fade">
                <circle cx="285" cy="188" r="14" fill="#00F0FF" fillOpacity="0.2" className="animate-ping" />
                <circle cx="285" cy="188" r="5" fill="#00F0FF" />
                <text x="285" y="172" textAnchor="middle" fill="#00F0FF" fontSize="9" fontWeight="bold">
                  {activeDispatch.unitCallsign} (EN ROUTE)
                </text>
                {/* Motion line towards Ohafia */}
                <line x1="285" y1="188" x2="340" y2="160" stroke="#00F0FF" strokeWidth="1.5" strokeDasharray="3 3" />
              </g>
            )}
          </svg>

          {/* Tactical Coordinates Watermark */}
          <div className="absolute bottom-2 left-3 text-[9px] font-mono text-[#53627A]">
            BOUNDING GRID: 5.38°N - 5.82°N, 7.42°E - 7.92°E • WGS84
          </div>
        </div>

        {/* Right: Telemetry & Rapid Response Feed */}
        <div className="md:col-span-4 space-y-4">
          {/* Active Alert Widget: Operational Hotspots */}
          <div 
            className="bg-[#101A29] border border-[#1D304A] shadow-md flex flex-col justify-between"
            style={{
              padding: '22px 24px',
              borderRadius: '16px',
            }}
          >
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#1D304A]">
              <div className="flex items-center gap-2">
                <AlertTriangle size={16} className="text-[#EF4444]" />
                <span className="font-bold text-sm text-[#F3F6FC] tracking-wide">Operational Hotspots</span>
              </div>
              <span 
                className="status-pill status-pill-red font-mono font-extrabold uppercase"
                style={{ padding: '5px 12px', fontSize: '10px' }}
              >
                1 Discrepancy
              </span>
            </div>

            <div className="space-y-3">
              <div 
                className="bg-[#0B121E] transition-all hover:bg-[#0E1726]"
                style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                }}
              >
                <div className="flex items-center justify-between text-[#EF4444] font-bold text-xs tracking-wide">
                  <span>Ohafia Ward 7 (Asaga)</span>
                  <span
                    className="inline-flex items-center justify-center font-mono font-extrabold bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30"
                    style={{ padding: '5px 12px', borderRadius: '8px', fontSize: '11px', lineHeight: 1 }}
                  >
                    +282 votes
                  </span>
                </div>
                <p className="text-[12px] text-[#8B9AB5] mt-2 leading-relaxed">
                  Over-reporting on Ward collation EC8B sheet. Field PU physical forms verified.
                </p>
              </div>

              <div 
                className="bg-[#0B121E] transition-all hover:bg-[#0E1726]"
                style={{
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: '1px solid rgba(245, 183, 43, 0.4)',
                }}
              >
                <div className="flex items-center justify-between text-[#F5B72B] font-bold text-xs tracking-wide">
                  <span>Arochukwu Ward 12</span>
                  <span
                    className="inline-flex items-center justify-center font-mono font-extrabold bg-[#F5B72B]/15 text-[#F5B72B] border border-[#F5B72B]/30"
                    style={{ padding: '5px 12px', borderRadius: '8px', fontSize: '11px', lineHeight: 1 }}
                  >
                    Delayed PU
                  </span>
                </div>
                <p className="text-[12px] text-[#8B9AB5] mt-2 leading-relaxed">
                  Mountain mesh packet retrying transmission.
                </p>
              </div>
            </div>
          </div>

          {/* Live Dispatch Tracker Widget or Rapid Response Readiness */}
          {activeDispatch ? (
            <div 
              className="bg-[#00F0FF]/10 border border-[#00F0FF]/40 animate-command-fade shadow-lg"
              style={{
                padding: '20px 24px',
                borderRadius: '16px',
              }}
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#00F0FF]/25">
                <div className="flex items-center gap-2 text-[#00F0FF] font-bold text-xs tracking-wide">
                  <Car size={16} />
                  <span>{activeDispatch.unitCallsign} Dispatched</span>
                </div>
                <span
                  className="inline-flex items-center justify-center font-mono text-xs font-extrabold text-[#22C55E] bg-[#22C55E]/15 border border-[#22C55E]/30"
                  style={{ padding: '5px 12px', borderRadius: '8px', lineHeight: 1 }}
                >
                  ETA ~{activeDispatch.etaMinutes}m
                </span>
              </div>

              <div className="text-xs text-[#F3F6FC] leading-relaxed">
                <div>Target: <strong>{activeDispatch.destination}</strong></div>
                <div className="text-[#8B9AB5] text-[11.5px] mt-1.5">
                  Lead: {activeDispatch.leadOfficer}
                </div>
              </div>

              <div className="text-[11px] font-mono font-bold text-[#00F0FF] pt-3 mt-3 border-t border-[#00F0FF]/20 flex items-center gap-1.5">
                <Radio size={13} />
                <span>COMMS: {activeDispatch.radioFrequency}</span>
              </div>
            </div>
          ) : (
            <div 
              className="bg-[#101A29] border border-[#1D304A] transition-all hover:border-[#3B82F6]/50 shadow-md flex flex-col justify-center"
              style={{
                padding: '20px 24px',
                borderRadius: '16px',
                minHeight: '100px',
              }}
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#F3F6FC] mb-2 tracking-wide">
                <ShieldAlert size={16} className="text-[#3B82F6]" />
                <span>Rapid Response Readiness</span>
              </div>
              <p className="text-xs text-[#8B9AB5] leading-relaxed">
                3 mobile units on hot standby at Bende & Ohafia operational forward bases. Ready for immediate deployment.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
