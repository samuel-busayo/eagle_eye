'use client';

import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Bell,
  Maximize2,
  Minimize2,
  Zap,
  LogOut,
  User,
  Shield,
  Menu,
} from 'lucide-react';
import { getUser, logout } from '@/lib/api';
import { DemoControlsModal } from './DemoControlsModal';

interface HeaderProps {
  currentArea?: string;
  onAreaChange?: (area: string) => void;
  onToggleSidebar?: () => void;
}

export function Header({ currentArea = 'ABIA NORTH', onToggleSidebar }: HeaderProps) {
  const [user, setUser] = useState<any>(null);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [timeString, setTimeString] = useState('');
  const [dateString, setDateString] = useState('');

  useEffect(() => {
    setUser(getUser() || { name: 'Chinedu Okafor', role: 'Campaign Director' });

    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
      );
      setDateString(
        now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) +
          ' 2027'
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  }

  const roleInitials = user?.name
    ? user.name
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'CO';

  return (
    <>
      <header
        className="h-[60px] flex items-center justify-between px-3 sm:px-6 sticky top-0 z-40"
        style={{
          background: 'rgba(4, 7, 15, 0.94)',
          backdropFilter: 'blur(20px) saturate(1.3)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
          borderBottom: '1px solid rgba(30, 51, 82, 0.55)',
          boxShadow: '0 1px 0 rgba(255,255,255,0.02)',
        }}
      >
        {/* ── LEFT ── */}
        <div className="flex items-center gap-2.5 sm:gap-5">
          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg border border-white/10 bg-white/5 text-[#8A9BB8] hover:text-[#00F0FF] hover:border-[#00F0FF]/30 transition-all cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Menu size={16} />
          </button>

          {/* Area Selector */}
          <div
            className="flex items-center gap-2 cursor-pointer group"
            role="button"
            tabIndex={0}
          >
            <div className="flex flex-col">
              <div
                className="flex items-center gap-1.5 leading-none group-hover:opacity-80 transition-opacity"
              >
                <span
                  className="text-[13px] font-black tracking-[0.06em]"
                  style={{ color: '#EEF2FA' }}
                >
                  {currentArea}
                </span>
                <ChevronDown size={12} style={{ color: '#506080' }} />
              </div>
              <span
                className="text-[8.5px] font-bold tracking-[0.14em] uppercase mt-0.5"
                style={{ color: '#F5B72B' }}
              >
                Command Centre
              </span>
            </div>
          </div>

          {/* Divider */}
          <div
            className="w-px h-6 hidden md:block"
            style={{ background: 'rgba(30,51,82,0.7)' }}
          />

          {/* Live broadcast indicator */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="pulse-dot-red" />
              <span
                className="text-[10px] font-black tracking-[0.12em]"
                style={{ color: '#EF4444' }}
              >
                LIVE
              </span>
            </div>
            <div className="flex flex-col items-start">
              <span
                className="text-[13px] font-bold font-mono-num leading-none"
                style={{ color: '#EEF2FA' }}
              >
                {timeString}
              </span>
              <span
                className="text-[8px] font-semibold tracking-wider uppercase mt-0.5"
                style={{ color: '#506080' }}
              >
                {dateString}
              </span>
            </div>
          </div>

          {/* System security badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-2 py-1 rounded"
            style={{
              background: 'rgba(34,197,94,0.07)',
              border: '1px solid rgba(34,197,94,0.15)',
            }}
          >
            <Shield size={10} style={{ color: '#22C55E' }} />
            <span
              className="text-[8.5px] font-bold tracking-[0.12em] uppercase"
              style={{ color: '#22C55E' }}
            >
              Encrypted
            </span>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="flex items-center gap-4">
          {/* Simulator button */}
          <button
            type="button"
            onClick={() => setIsDemoModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded cursor-pointer transition-all"
            style={{
              background: 'rgba(245,183,43,0.08)',
              border: '1px solid rgba(245,183,43,0.2)',
              color: '#F5B72B',
              fontSize: '0.6875rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(245,183,43,0.14)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,183,43,0.35)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(245,183,43,0.08)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,183,43,0.2)';
            }}
          >
            <Zap size={11} />
            <span>Simulator</span>
          </button>

          {/* Bell with badge */}
          <button
            type="button"
            className="relative flex items-center justify-center w-7 h-7 rounded cursor-pointer transition-colors"
            style={{ color: '#506080' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#8A9BB8'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#506080'; }}
            title="Alerts"
          >
            <Bell size={15} />
            <span
              className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-3.5 h-3.5 rounded-full text-[7px] font-black"
              style={{
                background: '#EF4444',
                color: '#fff',
                border: '1px solid rgba(4,7,15,0.8)',
              }}
            >
              3
            </span>
          </button>

          {/* Fullscreen */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center justify-center w-7 h-7 rounded cursor-pointer transition-colors"
            style={{ color: '#506080' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#8A9BB8'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#506080'; }}
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>

          {/* Separator */}
          <div className="w-px h-5" style={{ background: 'rgba(30,51,82,0.7)' }} />

          {/* User */}
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-80"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              {/* Avatar */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[10px] font-black"
                style={{
                  background: 'linear-gradient(135deg, rgba(245,183,43,0.2) 0%, rgba(245,183,43,0.06) 100%)',
                  border: '1px solid rgba(245,183,43,0.3)',
                  color: '#F5B72B',
                  letterSpacing: '0.05em',
                }}
              >
                {roleInitials}
              </div>
              <div className="text-left hidden sm:block">
                <div
                  className="text-[11px] font-bold leading-none"
                  style={{ color: '#EEF2FA' }}
                >
                  {user?.name || 'Chinedu Okafor'}
                </div>
                <div
                  className="text-[8.5px] font-semibold mt-0.5 tracking-wider uppercase"
                  style={{ color: '#8A9BB8' }}
                >
                  {user?.role || 'Campaign Director'}
                </div>
              </div>
              <ChevronDown size={11} style={{ color: '#364E6E' }} />
            </button>

            {/* Dropdown */}
            {showUserMenu && (
              <div
                className="absolute right-0 mt-2 w-52 rounded-lg py-1 z-50 animate-command-fade"
                style={{
                  background: 'linear-gradient(160deg, rgba(15,26,46,0.99) 0%, rgba(10,18,32,0.99) 100%)',
                  border: '1px solid rgba(30,51,82,0.8)',
                  boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
                }}
              >
                <div className="px-4 py-3 border-b" style={{ borderColor: 'rgba(30,51,82,0.5)' }}>
                  <div className="text-[11px] font-bold" style={{ color: '#EEF2FA' }}>
                    {user?.name}
                  </div>
                  <div
                    className="text-[8.5px] font-bold uppercase tracking-widest mt-0.5"
                    style={{ color: '#F5B72B' }}
                  >
                    {user?.role}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="w-full text-left px-4 py-2.5 text-[11px] flex items-center gap-2.5 cursor-pointer transition-colors"
                  style={{ color: '#EF4444' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  <LogOut size={12} />
                  <span className="font-semibold">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <DemoControlsModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </>
  );
}
