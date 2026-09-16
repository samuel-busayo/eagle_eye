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
      // Clear the auth cookie so middleware stays in sync
      document.cookie = 'eagle_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
      router.replace('/login');
    } else {
      // Ensure cookie is present (may have been lost due to browser restart)
      document.cookie = `eagle_auth=1; path=/; SameSite=Lax`;
      setAuthorized(true);
    }
  }, [router]);

  if (!mounted || !authorized) {
    return (
      <div className="min-h-screen bg-[#070B12] flex items-center justify-center text-[#8B9AB5]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#F5B72B] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs tracking-wider uppercase font-semibold text-[#53627A]">
            Initializing Command Centre…
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-[#EEF2FA] flex overflow-x-hidden" style={{ background: '#04070F' }}>
      {/* Persistent Desktop Sidebar / Slide-over Mobile Drawer */}
      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Pane with proper box-model layout */}
      <div className="flex-1 flex flex-col min-w-0 w-full overflow-x-hidden">
        <Header
          currentArea={currentArea}
          onToggleSidebar={() => setMobileMenuOpen((prev) => !prev)}
        />
        <main className="flex-1 p-3.5 sm:p-4 md:p-5 lg:p-6 overflow-y-auto overflow-x-hidden min-w-0" style={{ background: 'transparent' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
