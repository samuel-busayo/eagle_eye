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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 select-none">
      {/* ══ Left: Active user sessions (8 cols) ══ */}
      <div
        className="lg:col-span-8 command-card flex flex-col justify-between min-h-[300px]"
        style={{ padding: '24px 28px' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-3 shrink-0 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Users size={14} className="text-[#00D4FF]" />
              <span className="text-[10.5px] font-black tracking-[0.16em] uppercase text-[#00D4FF]">
                IDENTITY
              </span>
            </div>
            <h3 className="text-base font-bold text-[#F1F5FB] tracking-tight font-display">
              Active user sessions
            </h3>
            <p className="text-[12px] text-[#8A9BB8] mt-0.5 font-medium">247 sessions · 3 high-risk</p>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-white/[0.06] text-[#00F0FF] text-[12px] font-bold tracking-wide uppercase select-none shrink-0"
            style={{ height: '34px', padding: '6px 14px', borderRadius: '8px' }}
          >
            <span>Manage IAM</span>
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Sessions Table */}
        <div className="flex-1 overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-white/[0.08] text-[#6B7A90] text-[10px] font-bold tracking-[0.14em] uppercase">
                <th style={{ padding: '14px 18px', minWidth: '200px' }}>USER</th>
                <th style={{ padding: '14px 18px', minWidth: '130px' }}>ROLE</th>
                <th style={{ padding: '14px 18px', minWidth: '120px' }}>MFA</th>
                <th style={{ padding: '14px 18px', minWidth: '130px' }}>LOCATION</th>
                <th style={{ padding: '14px 18px', minWidth: '130px' }}>DEVICE</th>
                <th style={{ padding: '14px 18px', minWidth: '90px' }}>RISK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {SESSIONS.map((s, idx) => (
                <tr key={idx} className="hover:bg-white/[0.04] transition-colors">
                  <td style={{ padding: '16px 18px' }}>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-[#060B14] shrink-0 shadow-sm"
                        style={{ background: s.avatarBg }}
                      >
                        {s.avatarInit}
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#EEF2FA] leading-tight">
                          {s.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '16px 18px' }} className="text-[12.5px] font-medium text-[#A0B0C8]">{s.role}</td>

                  <td style={{ padding: '16px 18px' }}>
                    {s.mfa ? (
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#00E599] select-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00E599]" />
                        Enabled
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#FF4D6D] select-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D6D]" />
                        Disabled
                      </span>
                    )}
                  </td>

                  <td style={{ padding: '16px 18px' }} className="text-[12px] text-[#8A9BB8] font-medium">{s.location}</td>

                  <td style={{ padding: '16px 18px' }} className="text-[12px] text-[#8A9BB8] font-medium">{s.device}</td>

                  <td style={{ padding: '16px 18px' }}>
                    {s.risk === 'LOW' ? (
                      <span
                        className="inline-flex items-center justify-center text-[10px] font-black tracking-wider uppercase select-none shrink-0"
                        style={{
                          background: 'rgba(0, 229, 153, 0.14)',
                          color: '#00E599',
                          border: '1px solid rgba(0, 229, 153, 0.35)',
                          padding: '4px 12px',
                          borderRadius: '6px',
                          height: '24px',
                          lineHeight: 1,
                        }}
                      >
                        LOW
                      </span>
                    ) : (
                      <span
                        className="inline-flex items-center justify-center text-[10px] font-black tracking-wider uppercase select-none shrink-0"
                        style={{
                          background: 'rgba(255, 77, 109, 0.14)',
                          color: '#FF4D6D',
                          border: '1px solid rgba(255, 77, 109, 0.35)',
                          padding: '4px 12px',
                          borderRadius: '6px',
                          height: '24px',
                          lineHeight: 1,
                        }}
                      >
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
      <div
        className="lg:col-span-4 command-card flex flex-col justify-between min-h-[300px]"
        style={{ padding: '24px 28px' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-3 shrink-0 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Key size={14} className="text-[#A855F7]" />
              <span className="text-[10.5px] font-black tracking-[0.16em] uppercase text-[#A855F7]">
                ACCESS
              </span>
            </div>
            <h3 className="text-base font-bold text-[#F1F5FB] tracking-tight font-display">
              Access control
            </h3>
            <p className="text-[12px] text-[#8A9BB8] mt-0.5 font-medium">Pending 4 policies</p>
          </div>
        </div>

        {/* 3 Sub-Cards matching Sentinel standards with generous padding */}
        <div className="space-y-3.5 my-auto">
          {/* Card 1: MFA Coverage */}
          <div
            className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0A1220]/80 shadow-sm"
            style={{ padding: '16px 20px', borderRadius: '14px', minHeight: '70px' }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="flex items-center justify-center bg-[#00E599]/10 border border-[#00E599]/30 text-[#00E599] shrink-0"
                style={{ width: '40px', height: '40px', borderRadius: '10px' }}
              >
                <ShieldCheck size={18} />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wider uppercase text-[#8A9BB8] mb-1">
                  MFA COVERAGE
                </div>
                <div className="font-mono text-lg font-black text-[#EEF2FA] leading-none">96.4%</div>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#00E599] font-mono-num shrink-0">+1.2%</span>
          </div>

          {/* Card 2: Privileged Accounts */}
          <div
            className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0A1220]/80 shadow-sm"
            style={{ padding: '16px 20px', borderRadius: '14px', minHeight: '70px' }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="flex items-center justify-center bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF] shrink-0"
                style={{ width: '40px', height: '40px', borderRadius: '10px' }}
              >
                <Key size={18} />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wider uppercase text-[#8A9BB8] mb-1">
                  PRIVILEGED ACCOUNTS
                </div>
                <div className="font-mono text-lg font-black text-[#EEF2FA] leading-none">48</div>
              </div>
            </div>
            <span className="text-[11px] text-[#8A9BB8] font-medium shrink-0">2 reviewed</span>
          </div>

          {/* Card 3: Failed Logins */}
          <div
            className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0A1220]/80 shadow-sm"
            style={{ padding: '16px 20px', borderRadius: '14px', minHeight: '70px' }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="flex items-center justify-center bg-[#F5B72B]/10 border border-[#F5B72B]/30 text-[#F5B72B] shrink-0"
                style={{ width: '40px', height: '40px', borderRadius: '10px' }}
              >
                <ShieldAlert size={18} />
              </div>
              <div>
                <div className="text-[10px] font-bold tracking-wider uppercase text-[#8A9BB8] mb-1">
                  FAILED LOGINS
                </div>
                <div className="font-mono text-lg font-black text-[#EEF2FA] leading-none">114</div>
              </div>
            </div>
            <span className="text-[11px] text-[#F5B72B] font-bold shrink-0">↑ above baseline</span>
          </div>
        </div>
      </div>
    </div>
  );
}
