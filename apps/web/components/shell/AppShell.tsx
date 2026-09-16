'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { isAuthenticated } from '@/lib/api';

interface AppShellProps {
  children: React.ReactNode;
  currentArea?: string;
}

export function AppShell({ children, currentArea = 'ABIA NORTH' }: AppShellProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated()) {
      document.cookie = 'eagle_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
      router.replace('/login');
    } else {
      document.cookie = `eagle_auth=1; path=/; SameSite=Lax`;
      setAuthorized(true);
    }
  }, [router]);

  if (!mounted || !authorized) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: '#060B14' }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-7 h-7 border-2 border-[#F5B72B] border-t-transparent rounded-full animate-spin" />
          <span
            className="text-[11px] tracking-widest uppercase font-semibold"
            style={{ color: '#2B3B50' }}
          >
            Initializing command centre…
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="app-canvas h-screen flex overflow-hidden" style={{ color: '#F1F5FB' }}>
      {/* Persistent Desktop Sidebar / Slide-over Mobile Drawer */}
      <Sidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Header
          currentArea={currentArea}
          onToggleSidebar={() => setMobileMenuOpen((prev) => !prev)}
        />
        <main
          id="main-scroll-container"
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-7 xl:p-8"
          style={{ background: 'transparent' }}
        >
          <div className="content-frame max-w-[1920px] mx-auto pb-10">{children}</div>
        </main>
      </div>
    </div>
  );
}
