'use client';

import React from 'react';
import { Modal } from '@/components/shared/Modal';
import { demoSimulator, DemoEventType } from '@/lib/demo-simulator';
import { Zap, AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck, ArrowRight } from 'lucide-react';

interface DemoControlsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoControlsModal({ isOpen, onClose }: DemoControlsModalProps) {
  function handleTrigger(type: DemoEventType) {
    demoSimulator.triggerEvent(type);
    onClose();
  }

  function handleReset() {
    demoSimulator.reset();
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Interactive Demo Simulator Controls"
      subtitle="Trigger live election operations events to test responsive multi-component updates."
      maxWidth="max-w-xl"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Reconciliation Flag Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('RECONCILIATION_FLAG')}
            className="flex flex-col text-left p-3.5 rounded bg-[#111B2B] border border-[#EF4444]/40 hover:border-[#EF4444] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2 text-[#EF4444] font-bold text-xs">
              <AlertTriangle size={15} />
              <span>Raise Reconciliation Flag</span>
            </div>
            <p className="text-[11px] text-[#8B9AB5] mt-1">
              Simulates a 5.84% discrepancy in Ward 7 Ohafia. Updates map to critical red, inserts
              warning activity, and increments incident count.
            </p>
            <span className="text-[10px] text-[#F5B72B] font-semibold mt-2.5 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>

          {/* New Result Received Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('RESULT_RECEIVED')}
            className="flex flex-col text-left p-3.5 rounded bg-[#111B2B] border border-[#22C55E]/40 hover:border-[#22C55E] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2 text-[#22C55E] font-bold text-xs">
              <CheckCircle2 size={15} />
              <span>Submit New Result (PU-0312)</span>
            </div>
            <p className="text-[11px] text-[#8B9AB5] mt-1">
              Simulates a new incoming result from Bende LGA. Increments reporting PU count, total
              votes, and adds to live feed.
            </p>
            <span className="text-[10px] text-[#F5B72B] font-semibold mt-2.5 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>

          {/* Result Verified Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('RESULT_VERIFIED')}
            className="flex flex-col text-left p-3.5 rounded bg-[#111B2B] border border-[#3B82F6]/40 hover:border-[#3B82F6] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2 text-[#3B82F6] font-bold text-xs">
              <ShieldCheck size={15} />
              <span>Verify Result (PU-0234)</span>
            </div>
            <p className="text-[11px] text-[#8B9AB5] mt-1">
              Simulates Document AI and Campaign Director verification of extracted candidate votes.
            </p>
            <span className="text-[10px] text-[#F5B72B] font-semibold mt-2.5 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>

          {/* Delayed Incident Scenario */}
          <button
            type="button"
            onClick={() => handleTrigger('INCIDENT_CREATED')}
            className="flex flex-col text-left p-3.5 rounded bg-[#111B2B] border border-[#F59E0B]/40 hover:border-[#F59E0B] transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-2 text-[#F59E0B] font-bold text-xs">
              <Zap size={15} />
              <span>Report Delayed Submission</span>
            </div>
            <p className="text-[11px] text-[#8B9AB5] mt-1">
              Creates a major delayed submission incident in Umunneochi and alerts the command desk.
            </p>
            <span className="text-[10px] text-[#F5B72B] font-semibold mt-2.5 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
              Trigger Event <ArrowRight size={12} />
            </span>
          </button>
        </div>

        {/* Reset */}
        <div className="pt-3 border-t border-[#1D304A] flex justify-between items-center">
          <span className="text-[11px] text-[#53627A]">Reset simulation to baseline state</span>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#162235] hover:bg-[#1D304A] text-xs font-semibold text-[#8B9AB5] hover:text-[#F3F6FC] transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            Reset Baseline
          </button>
        </div>
      </div>
    </Modal>
  );
}
