'use client';

import React from 'react';
import {
  Lightbulb,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
  Shield,
  Radio,
} from 'lucide-react';
import { QuickInsightItem } from '@/lib/mock-data';

interface QuickInsightsProps {
  insights: QuickInsightItem[];
  onItemClick?: (item: QuickInsightItem) => void;
  onViewDetailedReport?: () => void;
  onViewSentimentReader?: () => void;
  className?: string;
}

export function QuickInsights({
  insights,
  onItemClick,
  onViewDetailedReport,
  onViewSentimentReader,
  className = '',
}: QuickInsightsProps) {
  return (
    <div className={`flex flex-col flex-1 min-h-0 w-full select-none ${className}`}>
      {/* Header */}
      <div className="shrink-0 mb-4">
        <div className="flex items-center justify-between pb-4 mb-4 shrink-0 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#F5B72B]/10 border border-[#F5B72B]/30 shadow-[0_0_12px_rgba(245,183,43,0.15)]">
              <Lightbulb size={14} className="text-[#F5B72B]" />
            </div>
            <div>
              <h3 className="text-[13px] font-black tracking-[0.1em] uppercase text-[#EEF2FA] font-display">
                Intel Advisory
              </h3>
              <div className="text-[11px] font-semibold tracking-wide uppercase text-[#8A9BB8] mt-0.5">
                LGA status anomalies & trend
              </div>
            </div>
          </div>
          <span
            className="inline-flex items-center justify-center text-[11px] font-mono-num font-bold text-[#00F0FF] border border-[#00F0FF]/35 select-none shrink-0"
            style={{
              padding: '4px 12px',
              height: '26px',
              borderRadius: '6px',
              background: 'rgba(0, 240, 255, 0.12)',
              boxShadow: '0 0 10px rgba(0, 240, 255, 0.1)',
              lineHeight: 1,
            }}
          >
            5 LGAs
          </span>
        </div>
      </div>

      {/* List of Insights — Scrollable flex-1 container with comfortable item margins */}
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar space-y-3 pr-1.5">
        {insights.map((item) => {
          let Icon = CheckCircle2;
          let iconColor = '#00E599';
          let iconBg = 'rgba(0, 229, 153, 0.12)';
          let borderColor = 'rgba(0, 229, 153, 0.3)';
          let statusPill = 'NOMINAL';

          if (item.type === 'critical') {
            Icon = AlertTriangle;
            iconColor = '#FF4D6D';
            iconBg = 'rgba(255, 77, 109, 0.12)';
            borderColor = 'rgba(255, 77, 109, 0.35)';
            statusPill = 'CRITICAL';
          } else if (item.type === 'warning') {
            Icon = AlertCircle;
            iconColor = '#F5B72B';
            iconBg = 'rgba(245, 183, 43, 0.12)';
            borderColor = 'rgba(245, 183, 43, 0.35)';
            statusPill = 'WARNING';
          } else if (item.icon === 'trending-up') {
            Icon = TrendingUp;
            iconColor = '#00F0FF';
            iconBg = 'rgba(0, 240, 255, 0.12)';
            borderColor = 'rgba(0, 240, 255, 0.3)';
            statusPill = 'SURGING';
          }

          return (
            <div
              key={item.id}
              onClick={() => onItemClick?.(item)}
              className="flex items-center justify-between rounded-xl transition-all duration-150 cursor-pointer group border border-white/[0.08] hover:border-[#00F0FF]/40 hover:bg-[#121A2A]"
              style={{
                background: 'rgba(10, 16, 28, 0.75)',
                padding: '16px 20px',
                borderRadius: '14px',
              }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: iconBg,
                    border: `1px solid ${borderColor}`,
                    boxShadow: `0 0 12px ${iconBg}`,
                    color: iconColor,
                  }}
                >
                  <Icon size={17} />
                </div>
                <div className="truncate">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="text-[13.5px] font-bold text-[#EEF2FA] leading-tight group-hover:text-[#00F0FF] transition-colors">
                      {item.lga}
                    </span>
                    <span
                      className="inline-flex items-center justify-center text-[9.5px] font-black tracking-wider uppercase shrink-0 select-none"
                      style={{
                        background: iconBg,
                        color: iconColor,
                        border: `1px solid ${borderColor}`,
                        padding: '3px 9px',
                        borderRadius: '6px',
                        height: '22px',
                        lineHeight: 1,
                      }}
                    >
                      {statusPill}
                    </span>
                  </div>
                  <div className="text-[12px] text-[#8A9BB8] truncate leading-snug">
                    {item.message}
                  </div>
                </div>
              </div>
              <ChevronRight
                size={14}
                className="text-[#4B5C72] group-hover:text-[#00F0FF] group-hover:translate-x-0.5 transition-all shrink-0 ml-2.5"
              />
            </div>
          );
        })}
      </div>

      {/* Quick Action Navigation Buttons */}
      <div
        className="mt-3 pt-3 border-t border-white/[0.08] shrink-0 flex flex-col sm:flex-row gap-2"
        style={{ padding: '8px 0 2px 0' }}
      >
        <button
          type="button"
          onClick={onViewSentimentReader || (() => { if (typeof window !== 'undefined') window.location.href = '/dashboard/campaign'; })}
          className="btn-soc-ghost flex-1 justify-center text-xs cursor-pointer hover:border-[#00F0FF]/60 hover:bg-[#00F0FF]/10 gap-2 font-bold tracking-wide uppercase text-[#00F0FF]"
          style={{ height: '40px', padding: '8px 12px', borderRadius: '10px' }}
        >
          <Radio size={14} className="text-[#00F0FF]" />
          <span>Campaign & Sentiment →</span>
        </button>

        <button
          type="button"
          onClick={onViewDetailedReport}
          className="btn-soc-ghost flex-1 justify-center text-xs cursor-pointer hover:border-white/30 gap-2 font-bold tracking-wide uppercase text-[#8A9BB8]"
          style={{ height: '40px', padding: '8px 12px', borderRadius: '10px' }}
        >
          <Shield size={14} className="text-[#8A9BB8]" />
          <span>Full Advisory →</span>
        </button>
      </div>
    </div>
  );
}
