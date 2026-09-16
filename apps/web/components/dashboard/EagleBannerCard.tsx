'use client';

import React from 'react';
import Image from 'next/image';
import { Radio } from 'lucide-react';

interface EagleBannerCardProps {
  onActionClick?: () => void;
  className?: string;
}

export function EagleBannerCard({ onActionClick, className = '' }: EagleBannerCardProps) {
  return (
    <div
      className={`relative overflow-hidden p-5 flex items-center justify-between h-full select-none ${className}`}
      style={{
        background:
          'linear-gradient(135deg, rgba(14, 23, 40, 0.98) 0%, rgba(9, 15, 27, 0.99) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
      }}
    >
      {/* Top Hairline Gradient Highlight */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px]"
        style={{
          background: 'linear-gradient(90deg, #F5B72B 0%, #00F0FF 60%, transparent 100%)',
          opacity: 0.8,
        }}
      />

      {/* Left Content with proper box-model spacing */}
      <div className="relative z-10 max-w-[55%] sm:max-w-[58%] flex flex-col justify-between h-full py-0.5">
        <div>
          <h4 className="text-xs sm:text-sm font-bold text-[#EEF2FA] leading-snug tracking-tight font-display">
            Accurate data.
            <br />
            Faster decisions.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B72B] via-[#FFD768] to-[#00F0FF] font-black">
              A stronger democracy.
            </span>
          </h4>
          <p className="text-[8px] sm:text-[8.5px] font-black tracking-[0.16em] sm:tracking-[0.2em] text-[#8A9BB8] uppercase mt-1.5 sm:mt-2">
            EAGLE EYE 2027 · SOC PLATFORM
          </p>
        </div>

        <div className="mt-2 sm:mt-3">
          <button
            type="button"
            onClick={onActionClick}
            className="btn-soc-cyan py-1.5 sm:py-2 px-3 sm:px-3.5 text-[9.5px] sm:text-[10px] cursor-pointer whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#04070F] animate-pulse shrink-0" />
            <span>Command Centre</span>
          </button>
        </div>
      </div>

      {/* Right Graphic: Eagle Head with Smooth Gradient Mask */}
      <div className="absolute right-0 top-0 bottom-0 w-[48%] sm:w-[46%] h-full pointer-events-none">
        {/* Soft linear gradient fade on the left edge */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(to right, rgba(9, 15, 27, 1) 0%, rgba(9, 15, 27, 0.6) 35%, transparent 100%)',
          }}
        />
        <div className="relative w-full h-full">
          <Image
            src="/eagle_hero.jpg"
            alt="Eagle Eye 2027"
            fill
            sizes="(max-width: 768px) 100vw, 300px"
            className="object-cover object-center opacity-85"
            priority
          />
        </div>
      </div>
    </div>
  );
}
