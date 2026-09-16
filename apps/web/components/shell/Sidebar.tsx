'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Brain,
  Megaphone,
  Radio,
  Boxes,
  Tv,
  BarChart3,
  AlertTriangle,
  Layers,
  LineChart,
  FileText,
  Settings,
  Shield,
  X,
  ChevronRight,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'Overview',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'Intelligence',
    items: [
      { name: 'Intelligence', href: '/dashboard/intelligence', icon: Brain },
      { name: 'Campaign', href: '/dashboard/campaign', icon: Megaphone },
      { name: 'Sentiment', href: '/dashboard/sentiment', icon: Radio },
      { name: 'Resources', href: '/dashboard/resources', icon: Boxes },
    ],
  },
  {
    title: 'Operations',
    items: [
      { name: 'Situation Room', href: '/dashboard/situation-room', icon: Tv },
      { name: 'Results', href: '/dashboard/results', icon: BarChart3 },
      { name: 'Incidents', href: '/dashboard/incidents', icon: AlertTriangle, badge: '3' },
    ],
  },
  {
    title: 'Data & Reports',
    items: [
      { name: 'Polling Units', href: '/dashboard/polling-units', icon: Layers },
      { name: 'Analytics', href: '/dashboard/analytics', icon: LineChart },
      { name: 'Reports', href: '/dashboard/reports', icon: FileText },
    ],
  },
  {
    title: 'System',
    items: [
      { name: 'Settings', href: '/dashboard/settings', icon: Settings },
    ],
  },
];

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`w-[256px] shrink-0 flex flex-col justify-between select-none h-screen lg:h-full overflow-y-auto custom-scrollbar fixed lg:static inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{
          background: '#080D18',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Brand */}
        <div>
          <div
            className="h-[64px] flex items-center justify-between px-5"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-3">
              {/* Eagle Eye logo mark */}
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(245,183,43,0.25) 0%, rgba(245,183,43,0.08) 100%)',
                  border: '1px solid rgba(245,183,43,0.3)',
                }}
              >
                <svg className="w-4.5 h-4.5" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3C8 3 4 5 2 9C4.5 8 8 8.5 10 10C8 11.5 5 13 4 17C7 16 10 15 12 17C14 15 17 16 20 17C19 13 16 11.5 14 10C16 8.5 19.5 8 22 9C20 5 16 3 12 3Z"
                    fill="url(#sidebar-eagle-grad)"
                  />
                  <defs>
                    <linearGradient id="sidebar-eagle-grad" x1="2" y1="3" x2="22" y2="17" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FFC947" />
                      <stop offset="1" stopColor="#D99616" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div>
                <div className="text-[13px] font-black tracking-[0.1em] leading-none" style={{ color: '#F1F5FB' }}>
                  Eagle Eye
                </div>
                <div className="text-[9px] font-semibold tracking-[0.14em] mt-0.5 uppercase" style={{ color: '#4B5C72' }}>
                  2027 · Campaign Intel
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-md transition-colors"
              style={{ color: '#4B5C72' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#F1F5FB'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#4B5C72'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              aria-label="Close menu"
            >
              <X size={15} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="pt-4 pb-4">
            {NAV_SECTIONS.map((section, si) => (
              <div key={section.title} className={si > 0 ? 'mt-5' : ''}>
                <div
                  className="px-5 pb-1.5 text-[9.5px] font-bold tracking-[0.16em] uppercase"
                  style={{ color: '#2B3B50' }}
                >
                  {section.title}
                </div>
                <ul>
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg relative transition-all duration-150 group"
                          style={{
                            background: isActive ? 'rgba(245,183,43,0.08)' : 'transparent',
                            color: isActive ? '#F5B72B' : '#6B7A90',
                          }}
                          onMouseEnter={(e) => {
                            if (!isActive) {
                              (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                              (e.currentTarget as HTMLElement).style.color = '#C4CDD9';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isActive) {
                              (e.currentTarget as HTMLElement).style.background = 'transparent';
                              (e.currentTarget as HTMLElement).style.color = '#6B7A90';
                            }
                          }}
                        >
                          <Icon
                            size={14}
                            style={{ color: isActive ? '#F5B72B' : '#3D506A', flexShrink: 0 }}
                          />
                          <span className="text-[13px] font-medium flex-1 truncate">
                            {item.name}
                          </span>

                          {item.badge && (
                            <span
                              className="text-[9px] font-bold px-1.5 py-0.5 rounded-full ml-auto leading-none"
                              style={{
                                background: 'rgba(239,68,68,0.15)',
                                color: '#F87171',
                                border: '1px solid rgba(239,68,68,0.25)',
                              }}
                            >
                              {item.badge}
                            </span>
                          )}

                          {isActive && (
                            <div
                              className="absolute right-3 opacity-50"
                              style={{ color: '#F5B72B' }}
                            >
                              <ChevronRight size={12} />
                            </div>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom — Defense Posture Card (Sentinel-matched) */}
        <div className="p-3 mt-auto" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div
            className="p-4 rounded-xl"
            style={{
              background: 'linear-gradient(135deg, #0E1A2E 0%, #09111F 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {/* Header row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Shield size={12} style={{ color: '#00D4FF' }} />
                <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: '#4B5C72' }}>
                  Campaign Posture
                </span>
              </div>
              <span
                className="text-[11px] font-black px-2 py-0.5 rounded-md"
                style={{
                  background: 'rgba(0,229,153,0.12)',
                  color: '#00E599',
                  border: '1px solid rgba(0,229,153,0.25)',
                }}
              >
                A+
              </span>
            </div>

            {/* Grade display */}
            <div className="text-[24px] font-black leading-none mb-1" style={{ color: '#00E599', fontFamily: 'var(--font-mono, monospace)' }}>
              A+
            </div>
            <div className="text-[13px] font-semibold" style={{ color: '#F1F5FB' }}>
              All systems operational
            </div>
            <div className="text-[11px] mt-0.5" style={{ color: '#4B5C72' }}>
              Audit engine · 100% integrity
            </div>

            {/* Status row */}
            <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <span className="pulse-dot-green" />
              <span className="text-[10px] font-bold" style={{ color: '#00E599' }}>ONLINE</span>
              <span className="text-[10px] ml-auto" style={{ color: '#2B3B50' }}>Eagle Eye 2027</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
