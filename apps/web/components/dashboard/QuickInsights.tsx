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
} from 'lucide-react';
import { QuickInsightItem } from '@/lib/mock-data';

interface QuickInsightsProps {
  insights: QuickInsightItem[];
  onItemClick?: (item: QuickInsightItem) => void;
  onViewDetailedReport?: () => void;
  className?: string;
}

export function QuickInsights({
  insights,
  onItemClick,
  onViewDetailedReport,
  className = '',
}: QuickInsightsProps) {
  return (
    <div className={`flex flex-col justify-between h-full select-none ${className}`}>
      {/* Header */}
      <div>
        <div className="flex items-center justify-between pb-3 mb-3 shrink-0 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#F5B72B]/10 border border-[#F5B72B]/30 shadow-[0_0_12px_rgba(245,183,43,0.15)]">
              <Lightbulb size={14} className="text-[#F5B72B]" />
            </div>
            <div>
              <h3 className="text-xs font-black tracking-[0.12em] uppercase text-[#EEF2FA] font-display">
                Intel Advisory
              </h3>
              <div className="text-[9px] font-semibold tracking-wider uppercase text-[#8A9BB8]">
                LGA status anomalies & trend
              </div>
            </div>
          </div>
          <span className="text-[9px] font-mono-num font-bold px-2 py-0.5 rounded-full bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/25">
            5 LGAs
          </span>
        </div>

        {/* List of Insights */}
        <div className="space-y-2">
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
                className="flex items-center justify-between p-2.5 rounded-lg transition-all duration-150 cursor-pointer group border border-white/5 hover:border-[#00F0FF]/30 hover:bg-[#121A2A]"
                style={{
                  background: 'rgba(10, 16, 28, 0.65)',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                    style={{
                      background: iconBg,
                      border: `1px solid ${borderColor}`,
                      boxShadow: `0 0 12px ${iconBg}`,
                      color: iconColor,
                    }}
                  >
                    <Icon size={15} />
                  </div>
                  <div className="truncate">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#EEF2FA] leading-tight group-hover:text-[#00F0FF] transition-colors">
                        {item.lga}
                      </span>
                      <span
                        className="text-[7.5px] font-black tracking-widest uppercase px-1.5 py-0.5 rounded"
                        style={{
                          background: iconBg,
                          color: iconColor,
                        }}
                      >
                        {statusPill}
                      </span>
                    </div>
                    <div className="text-[10.5px] text-[#8A9BB8] truncate leading-tight mt-1">
                      {item.message}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  size={14}
                  className="text-[#364E6E] group-hover:text-[#00F0FF] group-hover:translate-x-0.5 transition-all shrink-0 ml-2"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* View Detailed Report Button */}
      <div className="pt-3 mt-3 border-t border-white/5 shrink-0">
        <button
          type="button"
          onClick={onViewDetailedReport}
          className="btn-soc-ghost w-full justify-center text-[10px] py-2 cursor-pointer hover:border-[#00F0FF]/50"
        >
          <Shield size={12} className="text-[#00F0FF]" />
          <span>Full Intelligence Advisory →</span>
        </button>
      </div>
    </div>
  );
}
