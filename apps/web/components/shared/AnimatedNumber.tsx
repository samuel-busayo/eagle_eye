'use client';

import React, { useEffect, useState, useRef } from 'react';

interface AnimatedNumberProps {
  value: number | string;
  duration?: number; // ms
  className?: string;
  style?: React.CSSProperties;
}

export function AnimatedNumber({
  value,
  duration = 1600,
  className,
  style,
}: AnimatedNumberProps) {
  const isString = typeof value === 'string';
  const rawStr = isString ? value.trim() : String(value);
  const isPercent = rawStr.endsWith('%');
  const cleanStr = rawStr.replace('%', '').replace(/,/g, '').trim();
  const target = parseFloat(cleanStr);
  const isNumeric = !Number.isNaN(target) && Number.isFinite(target);

  const decimals = cleanStr.includes('.') ? (cleanStr.split('.')[1]?.length ?? 0) : 0;
  const hasCommas = isString && (value.includes(',') || (!isPercent && target >= 1000));

  // Current displayed number in state — initialize to target if 0 or startVal
  const [displayNum, setDisplayNum] = useState<number>(() => (isNumeric ? target : 0));

  // Ref tracking current progress across frames & StrictMode remounts
  const currentValRef = useRef<number>(0);

  useEffect(() => {
    if (!isNumeric) return;

    const startVal = currentValRef.current;
    const endVal = target;

    if (startVal === endVal) {
      setDisplayNum(endVal);
      return;
    }

    const startTime = performance.now();
    let animId: number;

    // Gentle ease-out cubic curve
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      const current = startVal + (endVal - startVal) * eased;

      currentValRef.current = current;
      setDisplayNum(current);

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        currentValRef.current = endVal;
        setDisplayNum(endVal);
      }
    };

    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [target, duration, isNumeric]);

  if (!isNumeric) {
    return (
      <span className={className} style={style}>
        {value}
      </span>
    );
  }

  // Format number
  let formatted: string;
  if (decimals > 0) {
    formatted = displayNum.toFixed(decimals);
  } else {
    formatted = Math.round(displayNum).toString();
  }

  if (hasCommas || (!isPercent && target >= 1000)) {
    const parts = formatted.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    formatted = parts.join('.');
  }

  return (
    <span className={className} style={style}>
      {formatted}
      {isPercent ? '%' : ''}
    </span>
  );
}
