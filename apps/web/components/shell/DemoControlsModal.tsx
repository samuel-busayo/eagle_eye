'use client';

import React, { useState } from 'react';
import { Modal } from '@/components/shared/Modal';
import { demoSimulator, DemoEventType } from '@/lib/demo-simulator';
import { resetDemo } from '@/lib/api';
import {
  Zap,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
  Loader2,
} from 'lucide-react';

interface DemoControlsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoControlsModal({ isOpen, onClose }: DemoControlsModalProps) {
  const [isResetting, setIsResetting] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  function handleTrigger(type: DemoEventType) {
    demoSimulator.triggerEvent(type);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('eagle_demo_event', { detail: type }));
    }
    onClose();
  }

  async function handleReset() {
    setIsResetting(true);
    setResetSuccess(false);
    try {
      // 1. Tell NestJS backend to clear all result records from SQLite and restart queue from 0
      await resetDemo();

      // 2. Reset local simulator mock store
      demoSimulator.reset();

      // 3. Dispatch global reset event so DashboardPage immediately resets all visual tallies
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('eagle_demo_reset'));
      }

      setResetSuccess(true);
      setTimeout(() => {
        setResetSuccess(false);
        onClose();
      }, 700);
    } catch (err) {
      console.error('Failed to reset demo baseline:', err);
      demoSimulator.reset();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('eagle_demo_reset'));
      }
      onClose();
    } finally {
      setIsResetting(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Interactive Demo Simulator Controls"
      subtitle="Trigger live election operations events to test responsive multi-component updates."
      maxWidth="max-w-xl"
    >
      <div className="space-y-4 select-none">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Reconciliation Flag Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('RECONCILIATION_FLAG')}
            className="flex flex-col text-left bg-[#111B2B] border border-[#EF4444]/40 hover:border-[#EF4444] transition-colors cursor-pointer group shadow-sm"
            style={{ padding: '18px 20px', borderRadius: '12px' }}
          >
            <div className="flex items-center gap-2 text-[#EF4444] font-bold text-xs">
              <AlertTriangle size={15} />
              <span>Raise Reconciliation Flag</span>
            </div>
            <p className="text-[11.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
              Simulates a 5.84% discrepancy in Ward 7 Ohafia. Updates map to critical red, inserts
              warning activity, and increments incident count.
            </p>
            <span className="text-[11px] text-[#F5B72B] font-semibold mt-3 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>

          {/* New Result Received Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('RESULT_RECEIVED')}
            className="flex flex-col text-left bg-[#111B2B] border border-[#22C55E]/40 hover:border-[#22C55E] transition-colors cursor-pointer group shadow-sm"
            style={{ padding: '18px 20px', borderRadius: '12px' }}
          >
            <div className="flex items-center gap-2 text-[#22C55E] font-bold text-xs">
              <CheckCircle2 size={15} />
              <span>Submit New Result (PU-0312)</span>
            </div>
            <p className="text-[11.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
              Simulates a new incoming result from Bende LGA. Increments reporting PU count, total
              votes, and adds to live feed.
            </p>
            <span className="text-[11px] text-[#F5B72B] font-semibold mt-3 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>

          {/* Result Verified Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('RESULT_VERIFIED')}
            className="flex flex-col text-left bg-[#111B2B] border border-[#3B82F6]/40 hover:border-[#3B82F6] transition-colors cursor-pointer group shadow-sm"
            style={{ padding: '18px 20px', borderRadius: '12px' }}
          >
            <div className="flex items-center gap-2 text-[#3B82F6] font-bold text-xs">
              <ShieldCheck size={15} />
              <span>Verify Result (PU-0234)</span>
            </div>
            <p className="text-[11.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
              Simulates Document AI and Campaign Director verification of extracted candidate votes.
            </p>
            <span className="text-[11px] text-[#F5B72B] font-semibold mt-3 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>

          {/* Delayed Incident Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('INCIDENT_CREATED')}
            className="flex flex-col text-left bg-[#111B2B] border border-[#F59E0B]/40 hover:border-[#F59E0B] transition-colors cursor-pointer group shadow-sm"
            style={{ padding: '18px 20px', borderRadius: '12px' }}
          >
            <div className="flex items-center gap-2 text-[#F59E0B] font-bold text-xs">
              <Zap size={15} />
              <span>Report Delayed Submission</span>
            </div>
            <p className="text-[11.5px] text-[#8B9AB5] mt-1.5 leading-relaxed">
              Creates a major delayed submission incident in Umunneochi and alerts the command desk.
            </p>
            <span className="text-[11px] text-[#F5B72B] font-semibold mt-3 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>
        </div>

        {/* Reset to Baseline */}
        <div
          className="border-t border-[#1D304A] flex justify-between items-center"
          style={{ marginTop: '16px', paddingTop: '16px' }}
        >
          <div>
            <span className="text-xs font-bold text-[#EEF2FA]">Return to Baseline</span>
            <p className="text-[10.5px] text-[#53627A]">Clears all tallied ballots & resets simulation to 0</p>
          </div>
          <button
            type="button"
            disabled={isResetting}
            onClick={handleReset}
            className={`flex items-center gap-2.5 text-[13px] font-semibold transition-all cursor-pointer shadow-sm ${
              resetSuccess
                ? 'bg-[#00E599]/20 text-[#00E599] border border-[#00E599]/40'
                : 'bg-[#162235] hover:bg-[#1D304A] text-[#F5B72B] hover:text-[#FFE082] border border-[#F5B72B]/30 hover:border-[#F5B72B]/60'
            }`}
            style={{ height: '38px', padding: '8px 20px', borderRadius: '8px' }}
          >
            {isResetting ? (
              <>
                <Loader2 size={15} className="animate-spin text-[#F5B72B]" />
                <span>Resetting...</span>
              </>
            ) : resetSuccess ? (
              <>
                <CheckCircle2 size={15} className="text-[#00E599]" />
                <span>Baseline Reset!</span>
              </>
            ) : (
              <>
                <RotateCcw size={13} />
                <span>Reset Baseline</span>
              </>
            )}
          </button>
        </div>
      </div>
    </Modal>
  );
}
