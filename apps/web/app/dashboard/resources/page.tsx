'use client';

import React from 'react';
import { Boxes, Truck, ShieldCheck, BatteryCharging } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-8 sm:gap-9 max-w-[1920px] mx-auto animate-command-fade w-full min-w-0 pb-16">
      <div
        className="command-card rounded-2xl border-l-4 border-l-[#F5B72B] flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden select-none"
        style={{
          padding: '30px 36px',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #0C1830 0%, #081226 50%, #06101E 100%)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 24px rgba(245, 183, 43, 0.04)',
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-4 sm:gap-5">
            <div
              className="rounded-xl bg-[#F5B72B]/10 border border-[#F5B72B]/35 flex items-center justify-center shrink-0 shadow-inner"
              style={{ width: '50px', height: '50px', borderRadius: '14px' }}
            >
              <Boxes size={24} className="text-[#F5B72B]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                FIELD RESOURCE & LOGISTICS INVENTORY
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
                Agent terminal battery telemetry, vehicle dispatch, and emergency liaison support.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-7">
        <div
          className="command-card rounded-2xl flex flex-col justify-between border-l-4 border-l-[#22C55E]"
          style={{
            padding: '28px 32px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minHeight: '160px',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div className="flex items-center gap-2.5 text-[#22C55E] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2">
            <BatteryCharging size={18} />
            <span>Agent Battery Health</span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#F3F6FC] font-mono-num my-1">94.2%</div>
          <div className="text-xs text-[#8A9BB8]">Powerbanks deployed across 52 wards</div>
        </div>

        <div
          className="command-card rounded-2xl flex flex-col justify-between border-l-4 border-l-[#F5B72B]"
          style={{
            padding: '28px 32px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minHeight: '160px',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div className="flex items-center gap-2.5 text-[#F5B72B] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2">
            <Truck size={18} />
            <span>Logistics Vehicles</span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#F3F6FC] font-mono-num my-1">24 / 25</div>
          <div className="text-xs text-[#22C55E] font-semibold">Operational in Abia North</div>
        </div>

        <div
          className="command-card rounded-2xl flex flex-col justify-between border-l-4 border-l-[#3B82F6]"
          style={{
            padding: '28px 32px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            minHeight: '160px',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div className="flex items-center gap-2.5 text-[#3B82F6] text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-2">
            <ShieldCheck size={18} />
            <span>Legal Observers</span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-[#F3F6FC] font-mono-num my-1">18 Lawyers</div>
          <div className="text-xs text-[#3B82F6] font-semibold">Active at LGA Collation Centers</div>
        </div>
      </div>
    </div>
  );
}
