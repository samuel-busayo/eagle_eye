import React from 'react';

interface ProgressBarProps {
  value: number; // 0 to 100
  max?: number;
  height?: number;
  variant?: 'teal' | 'gold' | 'green' | 'red';
  className?: string;
  showText?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  height = 5,
  variant = 'teal',
  className = '',
  showText = false,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  let fillGradient = 'linear-gradient(90deg, #06B6D4 0%, #10B981 100%)'; // default teal/cyan matching reference screenshot
  if (variant === 'gold') {
    fillGradient = 'linear-gradient(90deg, #D99616 0%, #F5B72B 100%)';
  } else if (variant === 'green') {
    fillGradient = 'linear-gradient(90deg, #16A34A 0%, #22C55E 100%)';
  } else if (variant === 'red') {
    fillGradient = 'linear-gradient(90deg, #DC2626 0%, #EF4444 100%)';
  }

  return (
    <div className={`flex items-center gap-2 w-full ${className}`}>
      <div
        className="flex-1 bg-[#111B2B] rounded-full overflow-hidden border border-[#1D304A]/60"
        style={{ height }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%`, background: fillGradient }}
        />
      </div>
      {showText && (
        <span className="text-[11px] font-mono font-medium text-[#F3F6FC] shrink-0">
          {percentage.toFixed(1)}%
        </span>
      )}
    </div>
  );
}
