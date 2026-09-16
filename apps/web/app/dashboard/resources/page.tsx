'use client';

import React from 'react';
import { Boxes, Truck, ShieldCheck, BatteryCharging } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex items-center justify-between border-l-4 border-l-[#F5B72B]">
        <div>
          <div className="flex items-center gap-2">
            <Boxes size={20} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              FIELD RESOURCE & LOGISTICS INVENTORY
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Agent terminal battery telemetry, vehicle dispatch, and emergency liaison support.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#22C55E] text-xs font-bold uppercase">
            <BatteryCharging size={16} />
            <span>Agent Battery Health</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">94.2%</div>
          <div className="text-xs text-[#8B9AB5]">Powerbanks deployed across 52 wards</div>
        </div>

        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#F5B72B] text-xs font-bold uppercase">
            <Truck size={16} />
            <span>Logistics Vehicles</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">24 / 25</div>
          <div className="text-xs text-[#22C55E] font-semibold">Operational in Abia North</div>
        </div>

        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#3B82F6] text-xs font-bold uppercase">
            <ShieldCheck size={16} />
            <span>Legal Observers</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">18 Lawyers</div>
          <div className="text-xs text-[#3B82F6] font-semibold">
            Active at LGA Collation Centers
          </div>
        </div>
      </div>
    </div>
  );
}
