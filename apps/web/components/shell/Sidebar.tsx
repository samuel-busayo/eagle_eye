'use client';

import React, { useState } from 'react';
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
    items: [{ name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }],
  },
  {
    title: 'Intelligence',
    items: [
      { name: 'Intelligence', href: '/dashboard/intelligence', icon: Brain },
      { name: 'Campaign & Sentiment', href: '/dashboard/campaign', icon: Megaphone },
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
    items: [{ name: 'Settings', href: '/dashboard/settings', icon: Settings }],
  },
];

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);

  const expanded = hovered || isOpen;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`shrink-0 flex flex-col justify-between select-none h-screen lg:h-full overflow-y-auto overflow-x-hidden custom-scrollbar fixed lg:static inset-y-0 left-0 z-50 ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        } transition-[transform] lg:transition-none`}
        style={{
          background: '#080D18',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          width: expanded ? '220px' : '64px',
          transition: 'width 0.2s ease-in-out',
        }}
      >
        <div>
          <div
            className="h-[64px] flex items-center px-4 shrink-0"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 p-0.5 overflow-hidden"
              style={{
                background: 'rgba(245,183,43,0.08)',
                border: '1px solid rgba(245,183,43,0.3)',
              }}
            >
              <img src="/logo.png" alt="Eagle Eye" className="w-full h-full object-contain" />
            </div>

            <div
              className="ml-3 overflow-hidden"
              style={{
                opacity: expanded ? 1 : 0,
                width: expanded ? '130px' : '0px',
                transition: 'opacity 0.15s ease, width 0.2s ease',
              }}
            >
              <div className="text-[13px] font-black tracking-[0.1em] leading-none whitespace-nowrap" style={{ color: '#F1F5FB' }}>
                Eagle Eye
              </div>
              <div className="text-[9px] font-semibold tracking-[0.14em] mt-0.5 uppercase whitespace-nowrap" style={{ color: '#4B5C72' }}>
                2027 · Campaign Intel
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-md transition-colors ml-auto"
              style={{ color: '#4B5C72' }}
              aria-label="Close menu"
            >
              <X size={15} />
            </button>
          </div>

          <nav className="pt-3 pb-4">
            {NAV_SECTIONS.map((section, si) => (
              <div key={section.title} className={si > 0 ? 'mt-4' : ''}>
                <div
                  className="pb-1 text-[9.5px] font-bold tracking-[0.16em] uppercase whitespace-nowrap"
                  style={{
                    color: '#2B3B50',
                    paddingLeft: '18px',
                    opacity: expanded ? 1 : 0,
                    height: expanded ? '18px' : '0px',
                    overflow: 'hidden',
                    transition: 'opacity 0.15s ease, height 0.2s ease',
                  }}
                >
                  {section.title}
                </div>
                <ul>
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      pathname === item.href ||
                      (item.href === '/dashboard/campaign' && (pathname.startsWith('/dashboard/campaign') || pathname.startsWith('/dashboard/sentiment')));

                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          title={!expanded ? item.name : undefined}
                          className="flex items-center mx-2 rounded-lg relative transition-all duration-150"
                          style={{
                            background: isActive ? 'rgba(245,183,43,0.08)' : 'transparent',
                            color: isActive ? '#F5B72B' : '#6B7A90',
                            padding: expanded ? '10px 12px' : '10px 0',
                            justifyContent: expanded ? 'flex-start' : 'center',
                            gap: expanded ? '12px' : '0',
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
                          <div className="relative">
                            <Icon size={16} style={{ color: isActive ? '#F5B72B' : '#3D506A', flexShrink: 0 }} />
                            {item.badge && !expanded && (
                              <span
                                className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full"
                                style={{ background: '#F87171' }}
                              />
                            )}
                          </div>

                          <span
                            className="text-[13px] font-medium truncate whitespace-nowrap"
                            style={{
                              opacity: expanded ? 1 : 0,
                              flex: expanded ? 1 : 0,
                              width: expanded ? 'auto' : '0px',
                              overflow: 'hidden',
                              transition: 'opacity 0.15s ease, flex 0.2s ease',
                            }}
                          >
                            {item.name}
                          </span>

                          {item.badge && expanded && (
                            <span
                              className="inline-flex items-center justify-center text-[10.5px] font-bold px-2 py-0.5 rounded-md ml-auto leading-normal min-w-[20px]"
                              style={{
                                background: 'rgba(239,68,68,0.15)',
                                color: '#F87171',
                                border: '1px solid rgba(239,68,68,0.25)',
                              }}
                            >
                              {item.badge}
                            </span>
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

        <div className="p-2.5 mt-auto shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {expanded ? (
            <div
              className="p-3.5 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, #0E1A2E 0%, #09111F 100%)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <Shield size={12} style={{ color: '#00D4FF' }} />
                  <span className="text-[9.5px] font-bold tracking-widest uppercase" style={{ color: '#6B7A90' }}>
                    Campaign Posture
                  </span>
                </div>
                <span className="inline-flex items-center justify-center text-[10px] font-black leading-none min-w-[24px]" style={{ background: 'rgba(0,229,153,0.12)', color: '#00E599', border: '1px solid rgba(0,229,153,0.25)', padding: '5px 12px', borderRadius: '8px' }}>
                  A+
                </span>
              </div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-lg font-black leading-none" style={{ color: '#00E599', fontFamily: 'var(--font-mono, monospace)' }}>A+</span>
                <span className="text-xs font-semibold text-[#F1F5FB] truncate">All systems operational</span>
              </div>
              <div className="text-[10px] text-[#4B5C72] truncate">Audit engine · 100% integrity</div>
              <div className="flex items-center gap-2 mt-2.5 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <span className="pulse-dot-green" />
                <span className="text-[9.5px] font-bold text-[#00E599]">ONLINE</span>
                <span className="text-[9.5px] ml-auto text-[#4B5C72] font-mono-num">Eagle Eye 2027</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 py-2">
              <div className="relative">
                <Shield size={18} style={{ color: '#3D506A' }} />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border-2 border-[#080D18]" style={{ background: '#00E599' }} />
              </div>
              <span className="text-[7px] font-bold tracking-wider uppercase" style={{ color: '#2B3B50' }}>A+</span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
