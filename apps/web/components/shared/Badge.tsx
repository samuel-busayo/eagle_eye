import React from 'react';

export type BadgeVariant =
  | 'live'
  | 'verified'
  | 'reporting'
  | 'delayed'
  | 'flagged'
  | 'critical'
  | 'major'
  | 'minor'
  | 'open'
  | 'investigating'
  | 'monitoring'
  | 'resolved'
  | 'muted';

interface BadgeProps {
  variant: BadgeVariant;
  children?: React.ReactNode;
  icon?: boolean;
  className?: string;
}

export function Badge({ variant, children, icon = true, className = '' }: BadgeProps) {
  let styleClass = 'status-pill-muted';
  let dotColor = 'bg-[#8B9AB5]';
  let defaultLabel = variant.toUpperCase();

  switch (variant) {
    case 'live':
      styleClass = 'status-pill-red';
      dotColor = 'bg-[#EF4444] animate-pulse';
      defaultLabel = 'LIVE';
      break;
    case 'verified':
      styleClass = 'status-pill-blue';
      dotColor = 'bg-[#3B82F6]';
      defaultLabel = 'VERIFIED';
      break;
    case 'reporting':
    case 'open':
    case 'resolved':
      styleClass = 'status-pill-green';
      dotColor = 'bg-[#22C55E]';
      defaultLabel =
        variant === 'open' ? 'Open' : variant === 'resolved' ? 'Resolved' : 'Reporting';
      break;
    case 'delayed':
    case 'major':
    case 'investigating':
      styleClass = 'status-pill-gold';
      dotColor = 'bg-[#F59E0B]';
      defaultLabel =
        variant === 'delayed' ? 'Delayed' : variant === 'major' ? 'Major' : 'Investigating';
      break;
    case 'flagged':
    case 'critical':
      styleClass = 'status-pill-red';
      dotColor = 'bg-[#EF4444]';
      defaultLabel = variant === 'critical' ? 'Critical' : 'Flagged';
      break;
    case 'minor':
    case 'monitoring':
      styleClass = 'status-pill-muted';
      dotColor = 'bg-[#8B9AB5]';
      defaultLabel = variant === 'minor' ? 'Minor' : 'Monitoring';
      break;
  }

  return (
    <span className={`status-pill ${styleClass} ${className}`}>
      {icon && <span className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`} />}
      <span>{children || defaultLabel}</span>
    </span>
  );
}
