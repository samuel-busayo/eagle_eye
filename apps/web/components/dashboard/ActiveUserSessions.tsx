'use client';

import React from 'react';
import {
  Users,
  Key,
  ChevronRight,
  ShieldCheck,
  ShieldAlert,
  Laptop,
  Smartphone,
} from 'lucide-react';

export function ActiveUserSessions() {
  const SESSIONS = [
    {
      email: 'amelia.brooks@acme.io',
      name: 'Amelia Brooks',
      role: 'Security Admin',
      mfa: true,
      location: 'Berlin, DE',
      device: 'MacBook Pro',
      risk: 'LOW',
      avatarBg: '#00D4FF',
      avatarInit: 'AB',
    },
    {
      email: 'j.delgado@acme.io',
      name: 'J. Delgado',
      role: 'SOC Analyst',
      mfa: true,
      location: 'Lisbon, PT',
      device: 'Linux',
      risk: 'LOW',
      avatarBg: '#00E599',
      avatarInit: 'JD',
    },
    {
      email: 'ravi.k@acme.io',
      name: 'Ravi Kumar',
      role: 'DevOps',
      mfa: false,
      location: 'Bengaluru, IN',
      device: 'Windows 11',
      risk: 'HIGH',
      avatarBg: '#F5B72B',
      avatarInit: 'RK',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4.5 select-none">
      {/* ══ Left: Active user sessions (8 cols) ══ */}
      <div className="lg:col-span-8 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[300px]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 mb-2 shrink-0 border-b border-white/[0.07]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Users size={13} className="text-[#00D4FF]" />
              <span className="text-[10px] font-black tracking-[0.16em] uppercase text-[#00D4FF]">
                IDENTITY
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#F1F5FB] tracking-tight font-display">
              Active user sessions
            </h3>
            <p className="text-[11.5px] text-[#6E8098] mt-0.5">247 sessions · 3 high-risk</p>
          </div>

          <button
            type="button"
            className="flex items-center gap-1 cursor-pointer transition-colors hover:text-white text-[#00F0FF] text-[11px] font-bold tracking-wider"
          >
            <span>Manage IAM</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {/* Sessions Table */}
        <div className="flex-1 overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[550px]">
            <thead>
              <tr className="border-b border-white/[0.05] text-[#55677D] text-[9.5px] font-bold tracking-[0.14em] uppercase">
                <th className="py-3 px-4">USER</th>
                <th className="py-3 px-4">ROLE</th>
                <th className="py-3 px-4">MFA</th>
                <th className="py-3 px-4">LOCATION</th>
                <th className="py-3 px-4">DEVICE</th>
                <th className="py-3 px-4">RISK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {SESSIONS.map((s, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-[#060B14] shrink-0"
                        style={{ background: s.avatarBg }}
                      >
                        {s.avatarInit}
                      </div>
                      <div>
                        <div className="text-[12px] font-semibold text-[#EEF2FA] leading-tight">
                          {s.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-[11.5px] text-[#8FA8C8]">{s.role}</td>

                  <td className="py-3.5 px-4">
                    {s.mfa ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#00E599]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00E599]" />
                        Enabled
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FF4D6D]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D6D]" />
                        Disabled
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-[11.5px] text-[#6E8098]">{s.location}</td>

                  <td className="py-3.5 px-4 text-[11.5px] text-[#6E8098]">{s.device}</td>

                  <td className="py-3.5 px-4">
                    {s.risk === 'LOW' ? (
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[9px] font-black tracking-wider uppercase border border-[#00E599]/30 bg-[#00E599]/10 text-[#00E599] leading-none">
                        LOW
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[9px] font-black tracking-wider uppercase border border-[#FF4D6D]/30 bg-[#FF4D6D]/10 text-[#FF4D6D] leading-none">
                        HIGH
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ══ Right: Access control (4 cols) ══ */}
      <div className="lg:col-span-4 command-card p-5 sm:p-6 flex flex-col justify-between min-h-[300px]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 mb-2 shrink-0 border-b border-white/[0.07]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Key size={13} className="text-[#A855F7]" />
              <span className="text-[10px] font-black tracking-[0.16em] uppercase text-[#A855F7]">
                ACCESS
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#F1F5FB] tracking-tight font-display">
              Access control
            </h3>
            <p className="text-[11.5px] text-[#6E8098] mt-0.5">Pending 4 policies</p>
          </div>
        </div>

        {/* 3 Sub-Cards matching Screenshot 1 */}
        <div className="space-y-2.5 my-auto">
          {/* Card 1: MFA Coverage */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-white/[0.06] bg-[#0A1220]/80">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#00E599]/10 border border-[#00E599]/30 text-[#00E599]">
                <ShieldCheck size={16} />
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-wider uppercase text-[#6E8098]">
                  MFA COVERAGE
                </div>
                <div className="font-mono text-base font-black text-[#EEF2FA]">96.4%</div>
              </div>
            </div>
            <span className="text-[10px] font-bold text-[#00E599]">+1.2%</span>
          </div>

          {/* Card 2: Privileged Accounts */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-white/[0.06] bg-[#0A1220]/80">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF]">
                <Key size={16} />
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-wider uppercase text-[#6E8098]">
                  PRIVILEGED ACCOUNTS
                </div>
                <div className="font-mono text-base font-black text-[#EEF2FA]">48</div>
              </div>
            </div>
            <span className="text-[10px] text-[#6E8098]">2 reviewed</span>
          </div>

          {/* Card 3: Failed Logins */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-white/[0.06] bg-[#0A1220]/80">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F5B72B]/10 border border-[#F5B72B]/30 text-[#F5B72B]">
                <ShieldAlert size={16} />
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-wider uppercase text-[#6E8098]">
                  FAILED LOGINS
                </div>
                <div className="font-mono text-base font-black text-[#EEF2FA]">114</div>
              </div>
            </div>
            <span className="text-[10px] text-[#F5B72B]">↑ above baseline</span>
          </div>
        </div>
      </div>
    </div>
  );
}
