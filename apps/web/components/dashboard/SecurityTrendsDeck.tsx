'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import {
  Activity,
  ShieldCheck,
  PieChart as PieIcon,
  Layers,
  Server,
  Smartphone,
  Cpu,
} from 'lucide-react';

const TREND_DATA = [
  { time: '1:00', detected: 45, blocked: 32 },
  { time: '3:00', detected: 52, blocked: 40 },
  { time: '5:00', detected: 48, blocked: 36 },
  { time: '7:00', detected: 70, blocked: 55 },
  { time: '9:00', detected: 110, blocked: 85 },
  { time: '11:00', detected: 95, blocked: 78 },
  { time: '13:00', detected: 130, blocked: 105 },
  { time: '15:00', detected: 88, blocked: 72 },
  { time: '17:00', detected: 105, blocked: 88 },
  { time: '19:00', detected: 80, blocked: 65 },
  { time: '21:00', detected: 65, blocked: 50 },
  { time: '23:00', detected: 72, blocked: 58 },
];

const ATTACK_SOURCES = [
  { name: 'Ohafia East', value: 1247, color: '#FF4D6D' },
  { name: 'Arochukwu Central', value: 982, color: '#F5B72B' },
  { name: 'Bende North', value: 614, color: '#00D4FF' },
  { name: 'Isuikwuato South', value: 421, color: '#00E599' },
  { name: 'Umunneochi West', value: 318, color: '#A855F7' },
];

const THREAT_TYPES = [
  { label: 'Ballot Tampering', count: 48, pct: 85, color: '#00D4FF' },
  { label: 'Network Outage', count: 36, pct: 65, color: '#A855F7' },
  { label: 'BVAS Glitch', count: 24, pct: 45, color: '#3B82F6' },
  { label: 'Late Arrival', count: 18, pct: 32, color: '#F5B72B' },
  { label: 'Observer Flag', count: 9, pct: 18, color: '#00E599' },
];

const CVE_DATA = [
  { month: 'Jan', crit: 18, high: 24, med: 35 },
  { month: 'Feb', crit: 22, high: 28, med: 40 },
  { month: 'Mar', crit: 28, high: 32, med: 45 },
  { month: 'Apr', crit: 25, high: 30, med: 50 },
  { month: 'May', crit: 35, high: 40, med: 60 },
  { month: 'Jun', crit: 30, high: 38, med: 55 },
  { month: 'Jul', crit: 40, high: 45, med: 65 },
  { month: 'Aug', crit: 38, high: 42, med: 62 },
  { month: 'Sep', crit: 45, high: 50, med: 70 },
];

export function SecurityTrendsDeck() {
  return (
    <div className="space-y-4 lg:space-y-4.5 select-none">
      {/* ══ ROW A: Security trends (7 cols) + Attack sources (5 cols) ══ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4.5">
        {/* Security Trends - 24h Chart */}
        <div className="lg:col-span-7 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[340px]">
          <div className="flex items-center justify-between pb-3.5 mb-2 border-b border-white/[0.07]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Activity size={13} className="text-[#00D4FF]" />
                <span className="text-[10px] font-black tracking-[0.16em] uppercase text-[#00D4FF]">
                  ANALYTICS
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#F1F5FB] tracking-tight font-display">
                Security trends · 24h
              </h3>
              <p className="text-[11.5px] text-[#6E8098] mt-0.5">
                Detected vs Blocked events across district telemetry
              </p>
            </div>

            <div className="flex items-center gap-3 text-[10px] font-bold">
              <span className="flex items-center gap-1.5 text-[#00D4FF]">
                <span className="w-2 h-2 rounded-full bg-[#00D4FF]" />
                Detected
              </span>
              <span className="flex items-center gap-1.5 text-[#A855F7]">
                <span className="w-2 h-2 rounded-full bg-[#A855F7]" />
                Blocked
              </span>
            </div>
          </div>

          <div className="h-[200px] w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A855F7" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#4B5C72" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#060B14',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    fontSize: '11px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="detected"
                  stroke="#00D4FF"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#cyanGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="blocked"
                  stroke="#A855F7"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#purpleGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attack sources Donut + Threat Types Bars */}
        <div className="lg:col-span-5 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[340px]">
          <div className="flex items-center justify-between pb-3.5 mb-2 border-b border-white/[0.07]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <PieIcon size={13} className="text-[#F5B72B]" />
                <span className="text-[10px] font-black tracking-[0.16em] uppercase text-[#F5B72B]">
                  DISTRIBUTION
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#F1F5FB] tracking-tight font-display">
                Attack sources
              </h3>
              <p className="text-[11.5px] text-[#6E8098] mt-0.5">
                3,582 anomalous signals detected
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 items-center gap-3 my-auto">
            {/* Donut */}
            <div className="col-span-5 relative h-40 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ATTACK_SOURCES}
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="transparent"
                  >
                    {ATTACK_SOURCES.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend with Counts */}
            <div className="col-span-7 space-y-2">
              {ATTACK_SOURCES.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-2 text-[#8FA8C8]">
                    <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-mono font-bold text-[#EEF2FA]">
                    {s.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ ROW B: Network Security (4 tiles) + CVE Statistics (Stacked Bars) ══ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4.5">
        {/* Network Security 4 Tiles */}
        <div className="lg:col-span-7 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[300px]">
          <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-white/[0.07]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck size={13} className="text-[#00E599]" />
                <span className="text-[10px] font-black tracking-[0.16em] uppercase text-[#00E599]">
                  INFRASTRUCTURE
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#F1F5FB] tracking-tight font-display">
                Network security
              </h3>
              <p className="text-[11.5px] text-[#6E8098] mt-0.5">
                Edge & internal district nodes status
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9.5px] font-bold text-[#00E599] border border-[#00E599]/30 bg-[#00E599]/10 leading-none">
              ● Firewall Active
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
            {[
              { label: 'ENDPOINTS', val: '4,821', sub: '99% OK', icon: Cpu, col: '#00D4FF' },
              { label: 'SERVERS', val: '312', sub: '99% OK', icon: Server, col: '#00E599' },
              { label: 'MOBILE', val: '2,148', sub: '98% OK', icon: Smartphone, col: '#F5B72B' },
              { label: 'IOT NODES', val: '1,043', sub: '99% OK', icon: Layers, col: '#A855F7' },
            ].map((node, i) => {
              const Icon = node.icon;
              return (
                <div
                  key={i}
                  className="p-3.5 rounded-xl border border-white/[0.06] bg-[#0A1220]/70"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon size={14} style={{ color: node.col }} />
                    <span className="text-[9px] font-bold text-[#00E599]">{node.sub}</span>
                  </div>
                  <div className="font-mono text-xl font-black text-white">{node.val}</div>
                  <div className="text-[8.5px] font-bold tracking-wider text-[#6E8098] mt-0.5 uppercase">
                    {node.label}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 flex items-center justify-between border-t border-white/[0.05] text-[10px] text-[#6E8098]">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E599]" />
              Healthy · 12 rules updated
            </span>
            <span className="text-[#00D4FF]">Endpoint EDR Protected (8,324 agents online)</span>
          </div>
        </div>

        {/* CVE Statistics Stacked Bars */}
        <div className="lg:col-span-5 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[300px]">
          <div className="flex items-center justify-between pb-3.5 mb-2 border-b border-white/[0.07]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Layers size={13} className="text-[#FF4D6D]" />
                <span className="text-[10px] font-black tracking-[0.16em] uppercase text-[#FF4D6D]">
                  VULNERABILITIES
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#F1F5FB] tracking-tight font-display">
                CVE statistics
              </h3>
              <p className="text-[11.5px] text-[#6E8098] mt-0.5">By severity · 9 month audit</p>
            </div>

            <div className="flex items-center gap-2 text-[9.5px] font-bold">
              <span className="flex items-center gap-1 text-[#FF4D6D]">● Crit</span>
              <span className="flex items-center gap-1 text-[#F5B72B]">● High</span>
              <span className="flex items-center gap-1 text-[#00D4FF]">● Med</span>
            </div>
          </div>

          <div className="h-[180px] w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CVE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#4B5C72" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#060B14',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    fontSize: '11px',
                  }}
                />
                <Bar dataKey="crit" stackId="a" fill="#FF4D6D" radius={[0, 0, 0, 0]} />
                <Bar dataKey="high" stackId="a" fill="#F5B72B" radius={[0, 0, 0, 0]} />
                <Bar dataKey="med" stackId="a" fill="#00D4FF" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
