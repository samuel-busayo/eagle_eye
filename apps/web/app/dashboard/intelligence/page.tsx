'use client';

import React from 'react';
import { Brain, Cpu, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function IntelligencePage() {
  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex items-center justify-between border-l-4 border-l-[#F5B72B]">
        <div>
          <div className="flex items-center gap-2">
            <Brain size={20} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              CAMPAIGN INTELLIGENCE SYNTHESIS
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Predictive turnout models, discrepancy anomaly detection, and operational intelligence
            briefs.
          </p>
        </div>
        <span className="status-pill status-pill-gold">AI MODEL v3.4 ACTIVE</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="command-card p-4 space-y-3">
          <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
            EXECUTIVE SITUATION BRIEF
          </h3>
          <div className="p-3 rounded bg-[#111B2B] border border-[#1D304A] space-y-2 text-xs text-[#F3F6FC] leading-relaxed">
            <p>
              With <strong>87.4%</strong> of polling units reporting across Abia North, Candidate A
              maintains a lead of <strong>48.2%</strong> to Candidate B&apos;s{' '}
              <strong>40.1%</strong> (margin: +7,167 votes).
            </p>
            <p className="text-[#8B9AB5]">
              Turnout in Ohafia LGA is tracking 4.2% below pre-election polling baselines. High risk
              of collation delay identified in Arochukwu Ward 12 due to transmission network
              degradation.
            </p>
          </div>
        </div>

        <div className="command-card p-4 space-y-3">
          <h3 className="section-title text-xs tracking-wider text-[#F3F6FC]">
            ANOMALY DETECTION SIGNALS
          </h3>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded bg-[#111B2B] border border-[#EF4444]/40 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#EF4444]">
                <AlertTriangle size={15} />
                <span className="font-bold">Ohafia Ward 7</span>
              </div>
              <span className="text-[11px] text-[#8B9AB5]">
                Discrepancy: 5.84% variance detected
              </span>
            </div>
            <div className="p-2.5 rounded bg-[#111B2B] border border-[#10B981]/40 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#10B981]">
                <ShieldCheck size={15} />
                <span className="font-bold">Bende Ward 3</span>
              </div>
              <span className="text-[11px] text-[#8B9AB5]">
                Voter accreditation strictly matched
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
