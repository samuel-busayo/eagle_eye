'use client';

import React, { useState, useEffect } from 'react';
import {
  Bell,
  Maximize2,
  Minimize2,
  Zap,
  LogOut,
  Shield,
  Menu,
  ChevronRight,
  ChevronDown,
  Search,
} from 'lucide-react';
import { getUser, logout } from '@/lib/api';
import { DemoControlsModal } from './DemoControlsModal';

interface HeaderProps {
  currentArea?: string;
  onAreaChange?: (area: string) => void;
  onToggleSidebar?: () => void;
}

export function Header({ currentArea = 'Abia North', onToggleSidebar }: HeaderProps) {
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
        className="h-[64px] shrink-0 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-40"
        style={{
          background: 'rgba(6, 11, 20, 0.92)',
          backdropFilter: 'blur(20px) saturate(1.2)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.2)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        {/* ── LEFT — Mobile toggle + Breadcrumb ── */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile toggle */}
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg transition-all cursor-pointer"
            style={{
              color: '#4B5C72',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.04)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#F1F5FB';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#4B5C72';
            }}
            aria-label="Toggle navigation menu"
          >
            <Menu size={15} />
          </button>

          {/* Breadcrumb — Sentinel style */}
          <nav className="hidden sm:flex items-center gap-1.5 text-[13px]" aria-label="Breadcrumb">
            <span style={{ color: '#4B5C72' }}>Workspace</span>
            <ChevronRight size={12} style={{ color: '#2B3B50' }} />
            <span style={{ color: '#4B5C72' }}>Eagle Eye</span>
            <ChevronRight size={12} style={{ color: '#2B3B50' }} />
            <span className="font-semibold" style={{ color: '#F1F5FB' }}>
              {currentArea}
            </span>
          </nav>

          {/* Mobile: just show area name */}
          <span
            className="sm:hidden text-[13px] font-semibold truncate"
            style={{ color: '#F1F5FB' }}
          >
            {currentArea}
          </span>
        </div>

        {/* ── CENTER — Search (hidden on mobile) ── */}
        <div className="hidden md:flex flex-1 max-w-sm mx-6">
          <div className="relative w-full">
            <Search
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: '#4B5C72' }}
            />
            <input
              type="text"
              placeholder="Search wards, LGAs, incidents…"
              className="w-full text-[12.5px] pl-9 pr-4 py-2 rounded-lg outline-none transition-all"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.07)',
                color: '#F1F5FB',
                fontFamily: 'inherit',
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,183,43,0.4)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)';
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
              }}
            />
          </div>
        </div>

        {/* ── RIGHT — Actions + User ── */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Live clock */}
          <div className="hidden lg:flex flex-col items-end leading-tight">
            <span className="text-[13px] font-bold font-mono-num" style={{ color: '#F1F5FB' }}>
              {timeString}
            </span>
            <span className="text-[10px]" style={{ color: '#4B5C72' }}>
              {dateString}
            </span>
          </div>

          {/* Divider */}
          <div
            className="hidden lg:block w-px h-5"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />

          {/* Encrypted badge */}
          <div
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
            style={{ background: 'rgba(0,229,153,0.07)', border: '1px solid rgba(0,229,153,0.15)' }}
          >
            <Shield size={11} style={{ color: '#00E599' }} />
            <span className="text-[10px] font-semibold tracking-wide" style={{ color: '#00E599' }}>
              Encrypted
            </span>
          </div>

          {/* Simulator */}
          <button
            type="button"
            onClick={() => setIsDemoModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer transition-all"
            style={{
              background: 'rgba(245,183,43,0.07)',
              border: '1px solid rgba(245,183,43,0.15)',
              color: '#F5B72B',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(245,183,43,0.12)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,183,43,0.3)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(245,183,43,0.07)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245,183,43,0.15)';
            }}
          >
            <Zap size={12} />
            <span>Simulator</span>
          </button>

          {/* Bell */}
          <button
            type="button"
            className="relative flex items-center justify-center w-8 h-8 rounded-lg cursor-pointer transition-all"
            style={{
              color: '#4B5C72',
              border: '1px solid rgba(255,255,255,0.07)',
              background: 'rgba(255,255,255,0.03)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#F1F5FB';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.12)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#4B5C72';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
            }}
            title="Alerts"
          >
            <Bell size={14} />
            <span
              className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full text-[8px] font-black"
              style={{ background: '#EF4444', color: '#fff', border: '2px solid #060B14' }}
            >
              3
            </span>
          </button>

          {/* Fullscreen */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg cursor-pointer transition-all"
            style={{
              color: '#4B5C72',
              border: '1px solid rgba(255,255,255,0.07)',
              background: 'rgba(255,255,255,0.03)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#F1F5FB';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.12)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#4B5C72';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
            }}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>

          {/* Divider */}
          <div className="w-px h-5" style={{ background: 'rgba(255,255,255,0.08)' }} />

          {/* User avatar */}
          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-2.5 cursor-pointer transition-opacity hover:opacity-80"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[11px] font-black"
                style={{
                  background: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)',
                  color: '#fff',
                  letterSpacing: '0.03em',
                }}
              >
                {roleInitials}
              </div>
              <div className="text-left hidden sm:block">
                <div
                  className="text-[12.5px] font-semibold leading-none"
                  style={{ color: '#F1F5FB' }}
                >
                  {user?.name || 'Chinedu Okafor'}
                </div>
                <div className="text-[10px] mt-0.5" style={{ color: '#4B5C72' }}>
                  {user?.role || 'Campaign Director'}
                </div>
              </div>
              <ChevronDown size={11} style={{ color: '#4B5C72' }} />
            </button>

            {/* Dropdown */}
            {showUserMenu && (
              <div
                className="absolute right-0 top-full mt-2 w-52 rounded-xl py-1 z-50 animate-command-fade"
                style={{
                  background: '#0C1525',
                  border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
                }}
              >
                <div
                  className="px-4 py-3"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="text-[12.5px] font-semibold" style={{ color: '#F1F5FB' }}>
                    {user?.name}
                  </div>
                  <div className="text-[10px] mt-0.5" style={{ color: '#F5B72B' }}>
                    {user?.role}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="w-full text-left px-4 py-2.5 text-[12.5px] flex items-center gap-2.5 cursor-pointer transition-colors"
                  style={{ color: '#EF4444' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.06)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  <LogOut size={13} />
                  <span className="font-medium">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <DemoControlsModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </>
  );
}
