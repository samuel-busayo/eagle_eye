'use client';

import React from 'react';
import { Settings, Shield, Bell, Key, RefreshCw } from 'lucide-react';
import { resetDemo } from '@/lib/api';

export default function SettingsPage() {
  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex items-center justify-between border-l-4 border-l-[#F5B72B]">
        <div>
          <div className="flex items-center gap-2">
            <Settings size={20} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              COMMAND CENTRE CONFIGURATION
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Security tokens, transmission thresholds, simulation controls, and user access roles.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="command-card p-4 space-y-3">
          <div className="flex items-center gap-2 text-[#F5B72B]">
            <Shield size={16} />
            <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
              RECONCILIATION TOLERANCE ENGINE
            </h3>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
              <span>Maximum Allowed PU vs Ward Discrepancy</span>
              <span className="font-bold text-[#F5B72B] font-mono">2.5%</span>
            </div>
            <div className="flex justify-between items-center p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
              <span>OCR Minimum Confidence Floor</span>
              <span className="font-bold text-[#22C55E] font-mono">92.0%</span>
            </div>
            <div className="flex justify-between items-center p-2.5 rounded bg-[#111B2B] border border-[#1D304A]">
              <span>Geofence Radius Enforcement</span>
              <span className="font-bold text-[#3B82F6] font-mono">50 meters</span>
            </div>
          </div>
        </div>

        <div className="command-card p-4 space-y-3">
          <div className="flex items-center gap-2 text-[#F5B72B]">
            <RefreshCw size={16} />
            <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
              DEMO SIMULATION MANAGEMENT
            </h3>
          </div>
          <p className="text-xs text-[#8B9AB5] leading-relaxed">
            Reset all election results, seed tables, simulated transmissions, and socket updates to
            initial demonstration state.
          </p>
          <button
            type="button"
            onClick={async () => {
              await resetDemo();
              window.location.reload();
            }}
            className="btn-command-ghost text-xs px-3 py-2 text-[#EF4444] hover:border-[#EF4444] cursor-pointer"
          >
            Reset Entire Database & Simulation
          </button>
        </div>
      </div>
    </div>
  );
}
