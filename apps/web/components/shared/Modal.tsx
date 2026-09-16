import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  maxWidth?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'max-w-3xl',
}: ModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#070B12]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Dialog Box */}
      <div
        className={`relative w-full ${maxWidth} bg-[linear-gradient(145deg,#111d31_0%,#090f1c_100%)] border border-[#294362] shadow-[0_28px_90px_rgba(0,0,0,0.72)] overflow-hidden z-10 animate-command-fade`}
        style={{ borderRadius: '20px', margin: 'auto' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b border-[#294362] bg-white/[0.025]"
          style={{ padding: '22px 28px' }}
        >
          <div>
            <h3 className="text-base font-bold text-[#F3F6FC] tracking-wide flex items-center gap-2.5">
              {title}
            </h3>
            {subtitle && <p className="text-xs text-[#8B9AB5] mt-1 font-medium">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#8B9AB5] hover:text-[#F3F6FC] hover:bg-[#162235] transition-colors cursor-pointer shrink-0"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              background: 'rgba(255, 255, 255, 0.03)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div
          className="max-h-[75vh] overflow-y-auto custom-scrollbar"
          style={{ padding: '26px 28px' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
