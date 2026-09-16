'use client';

import React from 'react';
import { Settings, Shield, Bell, Key, RefreshCw } from 'lucide-react';
import { resetDemo } from '@/lib/api';

export default function SettingsPage() {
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
              <Settings size={24} className="text-[#F5B72B]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-black text-[#F3F6FC] tracking-wider uppercase font-display">
                COMMAND CENTRE CONFIGURATION
              </h2>
              <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
                Security tokens, transmission thresholds, simulation controls, and user access roles.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-stretch">
        <div
          className="command-card rounded-2xl flex flex-col justify-between"
          style={{
            padding: '32px 36px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center gap-2.5 text-[#F5B72B] pb-4 border-b border-white/10 mb-6">
              <Shield size={18} />
              <h3 className="section-title text-xs sm:text-[13.5px] font-black tracking-wider uppercase text-[#F3F6FC]">
                RECONCILIATION TOLERANCE ENGINE
              </h3>
            </div>
            <div className="space-y-3 text-xs sm:text-[13px]">
              <div
                className="flex justify-between items-center rounded-xl bg-[#080E1A] border border-white/10 shadow-sm"
                style={{ padding: '18px 22px', borderRadius: '14px' }}
              >
                <span className="text-[#EEF2FA]">Maximum Allowed PU vs Ward Discrepancy</span>
                <span className="font-bold text-[#F5B72B] font-mono-num text-sm">2.5%</span>
              </div>
              <div
                className="flex justify-between items-center rounded-xl bg-[#080E1A] border border-white/10 shadow-sm"
                style={{ padding: '18px 22px', borderRadius: '14px' }}
              >
                <span className="text-[#EEF2FA]">OCR Minimum Confidence Floor</span>
                <span className="font-bold text-[#22C55E] font-mono-num text-sm">92.0%</span>
              </div>
              <div
                className="flex justify-between items-center rounded-xl bg-[#080E1A] border border-white/10 shadow-sm"
                style={{ padding: '18px 22px', borderRadius: '14px' }}
              >
                <span className="text-[#EEF2FA]">Geofence Radius Enforcement</span>
                <span className="font-bold text-[#3B82F6] font-mono-num text-sm">50 meters</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="command-card rounded-2xl flex flex-col justify-between"
          style={{
            padding: '32px 36px',
            borderRadius: '18px',
            background: '#0C1420',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center gap-2.5 text-[#F5B72B] pb-4 border-b border-white/10 mb-6">
              <RefreshCw size={18} />
              <h3 className="section-title text-xs sm:text-[13.5px] font-black tracking-wider uppercase text-[#F3F6FC]">
                DEMO SIMULATION MANAGEMENT
              </h3>
            </div>
            <p className="text-xs sm:text-[13.5px] text-[#8B9AB5] leading-relaxed mb-6">
              Reset all election results, seed tables, simulated transmissions, and socket updates to initial demonstration state.
            </p>
          </div>

          <div className="pt-5 border-t border-white/10 mt-auto">
            <button
              type="button"
              onClick={async () => {
                await resetDemo();
                window.location.reload();
              }}
              className="btn-command-ghost inline-flex items-center justify-center text-xs sm:text-[13px] font-bold text-[#EF4444] hover:border-[#EF4444] cursor-pointer shadow-sm"
              style={{ padding: '12px 24px', minHeight: '44px', borderRadius: '8px' }}
            >
              Reset Entire Database & Simulation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
