'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const mainScroll = document.getElementById('main-scroll-container');
      if (mainScroll) mainScroll.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      const mainScroll = document.getElementById('main-scroll-container');
      if (mainScroll) mainScroll.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[999999] flex items-center justify-center p-4 sm:p-6 md:p-8"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Full-screen Backdrop */}
      <div
        className="fixed inset-0 bg-[#060B14]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
        }}
      />

      {/* Dialog Box - Vertically and Horizontally Centered */}
      <div
        className={`relative w-full ${maxWidth} bg-[linear-gradient(145deg,#111d31_0%,#090f1c_100%)] border border-[#294362] shadow-[0_28px_90px_rgba(0,0,0,0.85)] z-10 flex flex-col`}
        style={{
          borderRadius: '20px',
          maxHeight: 'min(90vh, calc(100vh - 48px))',
          display: 'flex',
          flexDirection: 'column',
          margin: 'auto',
          overflow: 'hidden',
        }}
      >
        {/* Header - Fixed at Top of Modal */}
        <div
          className="flex items-center justify-between border-b border-[#294362] bg-white/[0.025] shrink-0"
          style={{ padding: '20px 28px' }}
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

        {/* Scrollable Body - Only scrolls if content exceeds available height */}
        <div
          className="flex-1 min-h-0 overflow-y-auto custom-scrollbar"
          style={{ padding: '24px 28px' }}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
