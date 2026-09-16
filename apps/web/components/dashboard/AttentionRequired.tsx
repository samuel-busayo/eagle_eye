'use client';

import React from 'react';
import { AlertOctagon, Clock, ArrowRight } from 'lucide-react';
import { CommandCentreState } from '@/lib/demo-simulator';

interface AttentionRequiredProps {
  state: CommandCentreState;
}

const ATTENTION_ITEMS = [
  {
    id: 'a1',
    lga: 'Ohafia LGA',
    issue: 'Reporting Stalled — 45 min delay',
    time: '45m',
    critical: true,
  },
  {
    id: 'a2',
    lga: 'Arochukwu LGA',
    issue: 'Reconciliation Flag — Ward 3',
    time: '12m',
    critical: false,
  },
];

export function AttentionRequired({ state }: AttentionRequiredProps) {
  return (
    <div
      className="rounded-md overflow-hidden relative shrink-0"
      style={{
        background: 'linear-gradient(135deg, rgba(239,68,68,0.06) 0%, rgba(10,18,32,0.95) 100%)',
        border: '1px solid rgba(239,68,68,0.2)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, rgba(239,68,68,0.5) 0%, rgba(239,68,68,0.15) 100%)',
        }}
      />

      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <AlertOctagon size={12} style={{ color: '#EF4444' }} />
            <span
              className="text-[9px] font-black tracking-[0.15em] uppercase"
              style={{ color: '#EF4444' }}
            >
              Attention Required
            </span>
          </div>
          <span
            className="text-[8px] font-bold px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(239,68,68,0.12)',
              color: '#F87171',
              border: '1px solid rgba(239,68,68,0.25)',
            }}
          >
            {ATTENTION_ITEMS.length} alerts
          </span>
        </div>

        <div className="space-y-2">
          {ATTENTION_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-2 rounded cursor-pointer transition-all group"
              style={{
                background: 'rgba(7,12,22,0.5)',
                border: `1px solid ${item.critical ? 'rgba(239,68,68,0.2)' : 'rgba(30,51,82,0.4)'}`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(15,26,46,0.8)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(7,12,22,0.5)';
              }}
            >
              <div className="min-w-0">
                <div
                  className="text-[10px] font-bold truncate group-hover:opacity-80 transition-opacity"
                  style={{ color: item.critical ? '#F87171' : '#D4DCEA' }}
                >
                  {item.lga}
                </div>
                <div className="text-[9px] truncate mt-0.5" style={{ color: '#506080' }}>
                  {item.issue}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0 ml-2">
                <Clock size={9} style={{ color: '#364E6E' }} />
                <span className="text-[8.5px] font-mono font-bold" style={{ color: '#364E6E' }}>
                  {item.time}
                </span>
                <ArrowRight
                  size={9}
                  style={{ color: '#364E6E' }}
                  className="group-hover:text-[#F5B72B] transition-colors"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
