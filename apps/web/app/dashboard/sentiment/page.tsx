'use client';

import React from 'react';
import { Radio, MessageSquare, Heart, ThumbsDown } from 'lucide-react';

export default function SentimentPage() {
  return (
    <div className="space-y-4 max-w-[1720px] mx-auto animate-command-fade">
      <div className="command-card p-4 flex items-center justify-between border-l-4 border-l-[#F5B72B]">
        <div>
          <div className="flex items-center gap-2">
            <Radio size={20} className="text-[#F5B72B]" />
            <h2 className="text-base font-black text-[#F3F6FC] tracking-wider uppercase">
              PUBLIC SENTIMENT & MEDIA RADAR
            </h2>
          </div>
          <p className="text-xs text-[#8B9AB5] mt-0.5">
            Real-time social sentiment, grassroots feedback, and community sentiment scoring.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#10B981] text-xs font-bold uppercase">
            <Heart size={16} />
            <span>Positive Sentiment</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">64.8%</div>
          <div className="text-xs text-[#10B981] font-semibold">+3.1% in Abia North</div>
        </div>

        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#F5B72B] text-xs font-bold uppercase">
            <MessageSquare size={16} />
            <span>Neutral / Undecided</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">22.4%</div>
          <div className="text-xs text-[#8B9AB5]">Active canvassing focus</div>
        </div>

        <div className="command-card p-4 space-y-1">
          <div className="flex items-center gap-2 text-[#EF4444] text-xs font-bold uppercase">
            <ThumbsDown size={16} />
            <span>Negative Sentiment</span>
          </div>
          <div className="text-2xl font-black text-[#F3F6FC] font-mono-num">12.8%</div>
          <div className="text-xs text-[#EF4444]">-1.4% change</div>
        </div>
      </div>
    </div>
  );
}
