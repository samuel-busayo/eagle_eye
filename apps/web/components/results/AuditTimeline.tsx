'use client';

import React from 'react';
import { Camera, Cpu, Eye, Edit3, Send, ShieldCheck, AlertTriangle } from 'lucide-react';
import { SAMPLE_EVIDENCE } from '@/lib/mock-data';

interface AuditTimelineProps {
  events?: typeof SAMPLE_EVIDENCE.auditTrail;
}

export function AuditTimeline({ events = SAMPLE_EVIDENCE.auditTrail }: AuditTimelineProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-[#F3F6FC] mb-2">
        Chronological Audit Trail
      </h4>

      <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-[#1D304A]">
        {events.map((evt, idx) => {
          let Icon = Camera;
          let iconColor = 'text-[#8B9AB5] bg-[#111B2B] border-[#1D304A]';

          if (evt.type === 'capture') {
            Icon = Camera;
            iconColor = 'text-[#3B82F6] bg-[#3B82F6]/15 border-[#3B82F6]/40';
          } else if (evt.type === 'extraction') {
            Icon = Cpu;
            iconColor = 'text-[#10B981] bg-[#10B981]/15 border-[#10B981]/40';
          } else if (evt.type === 'review') {
            Icon = Eye;
            iconColor = 'text-[#8B9AB5] bg-[#111B2B] border-[#1D304A]';
          } else if (evt.type === 'edit') {
            Icon = Edit3;
            iconColor = 'text-[#F5B72B] bg-[#F5B72B]/15 border-[#F5B72B]/40';
          } else if (evt.type === 'submission') {
            Icon = Send;
            iconColor = 'text-[#3B82F6] bg-[#3B82F6]/15 border-[#3B82F6]/40';
          } else if (evt.type === 'verification') {
            Icon = ShieldCheck;
            iconColor = 'text-[#22C55E] bg-[#22C55E]/15 border-[#22C55E]/40';
          } else if (evt.type === 'reconciliation') {
            Icon = AlertTriangle;
            iconColor = 'text-[#EF4444] bg-[#EF4444]/15 border-[#EF4444]/40';
          }

          return (
            <div key={idx} className="relative group">
              {/* Dot Icon */}
              <div
                className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${iconColor}`}
              >
                <Icon size={10} />
              </div>

              {/* Content */}
              <div className="bg-[#111B2B]/60 border border-[#1D304A]/60 rounded p-2.5 hover:border-[#1D304A] transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#F3F6FC]">
                    {evt.action}
                  </span>
                  <span className="text-[10px] font-mono-num text-[#53627A]">
                    {evt.time}
                  </span>
                </div>
                <p className="text-[11px] text-[#8B9AB5] mt-1 leading-relaxed">
                  {evt.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
