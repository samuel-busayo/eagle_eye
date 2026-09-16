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
  Zap,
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
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`w-[220px] shrink-0 flex flex-col justify-between select-none min-h-screen fixed lg:static inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{
          background: 'linear-gradient(180deg, #05091A 0%, #070E1F 100%)',
          borderRight: '1px solid rgba(35, 58, 92, 0.6)',
        }}
      >
        {/* Subtle vertical accent line */}
        <div
          className="absolute right-0 top-16 bottom-16 w-px pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent, rgba(245,183,43,0.08), transparent)',
          }}
        />

        {/* Top: Brand */}
        <div>
          {/* Brand Mark */}
          <div
            className="h-[60px] flex items-center justify-between px-5 border-b"
            style={{ borderColor: 'rgba(30, 51, 82, 0.5)' }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded flex items-center justify-center shrink-0 relative"
                style={{
                  background: 'linear-gradient(135deg, rgba(245,183,43,0.2) 0%, rgba(245,183,43,0.05) 100%)',
                  border: '1px solid rgba(245,183,43,0.35)',
                  boxShadow: '0 0 16px rgba(245,183,43,0.2)',
                }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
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
                <div className="text-[13px] font-black tracking-[0.14em] text-[#EEF2FA] leading-none">
                  EAGLE EYE
                </div>
                <div
                  className="text-[6.5px] font-black tracking-[0.2em] mt-1 uppercase"
                  style={{ color: '#F5B72B' }}
                >
                  TRUTH · INTELLIGENCE · VICTORY
                </div>
              </div>
            </div>

            {/* Close Button on Mobile Drawer */}
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded text-[#8A9BB8] hover:text-[#EEF2FA] hover:bg-white/5 transition-colors"
              aria-label="Close menu"
            >
              <X size={16} />
            </button>
          </div>

        {/* Navigation */}
        <nav className="pt-3 pb-4">
          {NAV_SECTIONS.map((section, si) => (
            <div key={section.title} className={si > 0 ? 'mt-3' : ''}>
              <div
                className="px-5 py-2 text-[9px] font-black tracking-[0.18em] uppercase"
                style={{ color: '#3A5070' }}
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
                        className="flex items-center gap-2.5 px-5 py-[7px] relative transition-all duration-150"
                        style={{
                          color: isActive ? '#F5B72B' : '#506080',
                          fontWeight: isActive ? 600 : 500,
                          fontSize: '0.72rem',
                          letterSpacing: '0.01em',
                          background: isActive
                            ? 'linear-gradient(90deg, rgba(245,183,43,0.06) 0%, transparent 100%)'
                            : 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          if (!isActive) {
                            (e.currentTarget as HTMLElement).style.color = '#8A9BB8';
                            (e.currentTarget as HTMLElement).style.background =
                              'rgba(30,51,82,0.15)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isActive) {
                            (e.currentTarget as HTMLElement).style.color = '#506080';
                            (e.currentTarget as HTMLElement).style.background = 'transparent';
                          }
                        }}
                      >
                        {/* Active indicator bar */}
                        {isActive && (
                          <div
                            className="absolute left-0 top-1/2 -translate-y-1/2 rounded-r-full"
                            style={{
                              width: '2px',
                              height: '12px',
                              background: '#F5B72B',
                              boxShadow: '0 0 8px rgba(245,183,43,0.6)',
                            }}
                          />
                        )}

                        <Icon
                          size={13}
                          style={{ color: isActive ? '#F5B72B' : '#364E6E', flexShrink: 0 }}
                        />
                        <span className="truncate flex-1">{item.name}</span>

                        {item.badge && (
                          <span
                            className="text-[8px] font-black px-1.5 py-0.5 rounded-full ml-auto"
                            style={{
                              background: 'rgba(239,68,68,0.15)',
                              color: '#F87171',
                              border: '1px solid rgba(239,68,68,0.25)',
                              lineHeight: 1.2,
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

      {/* Bottom Defense Posture Card (Behance SOC Style) */}
      <div className="p-4 border-t border-white/10 mt-auto">
        <div className="p-3 rounded-xl bg-gradient-to-b from-[#0E1728] to-[#080E1C] border border-white/10 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-[9px] font-bold tracking-wider uppercase text-[#8A9BB8]">
              <Shield size={12} className="text-[#00F0FF]" />
              <span>System Posture</span>
            </div>
            <span className="text-[10px] font-black text-[#00E599] px-1.5 py-0.5 rounded bg-[#00E599]/15 border border-[#00E599]/30">
              A+
            </span>
          </div>
          <div className="text-[10.5px] text-[#EEF2FA] font-bold">
            Audit Engine Active
          </div>
          <div className="text-[8.5px] text-[#8A9BB8] mt-0.5">
            100% cryptographic integrity
          </div>
        </div>

        <div className="flex items-center justify-between mt-3 px-1 text-[8.5px] font-mono text-[#506080]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E599] animate-pulse" />
            <span className="text-[#00E599] font-bold">ONLINE</span>
          </span>
          <span>EAGLE EYE 2027</span>
        </div>
      </div>
    </aside>
    </>
  );
}
