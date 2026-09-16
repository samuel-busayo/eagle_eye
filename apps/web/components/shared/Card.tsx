import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'standard' | 'elevated' | 'highlighted' | 'warning' | 'critical';
  className?: string;
}

export function Card({ children, variant = 'standard', className = '', ...props }: CardProps) {
  let variantClass = 'command-card';
  if (variant === 'elevated') variantClass = 'command-card-elevated';
  if (variant === 'highlighted')
    variantClass = 'command-card border-[#F5B72B]/60 shadow-[0_0_16px_rgba(245,183,43,0.12)]';
  if (variant === 'warning')
    variantClass = 'command-card border-[#F59E0B]/50 shadow-[0_0_16px_rgba(245,158,11,0.1)]';
  if (variant === 'critical')
    variantClass = 'command-card border-[#EF4444]/60 shadow-[0_0_16px_rgba(239,68,68,0.14)]';

  return (
    <div className={`${variantClass} p-4 text-[#F3F6FC] ${className}`} {...props}>
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  actionText?: string;
  onActionClick?: () => void;
  className?: string;
}

export function CardHeader({
  title,
  icon,
  action,
  actionText,
  onActionClick,
  className = '',
}: CardHeaderProps) {
  return (
    <div className={`flex items-center justify-between gap-2 mb-3 pb-1 ${className}`}>
      <div className="flex items-center gap-2">
        {icon && <span className="text-[#8B9AB5] flex items-center justify-center">{icon}</span>}
        <h3 className="section-title text-[13px] tracking-wider text-[#F3F6FC]">{title}</h3>
      </div>
      <div>
        {action ? (
          action
        ) : actionText ? (
          <button
            type="button"
            onClick={onActionClick}
            className="text-[11px] font-semibold text-[#8B9AB5] hover:text-[#F5B72B] transition-colors flex items-center gap-1 cursor-pointer"
          >
            {actionText}
          </button>
        ) : null}
      </div>
    </div>
  );
}
