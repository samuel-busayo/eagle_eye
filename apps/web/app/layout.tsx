import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Eagle Eye 2027 — Campaign Intelligence',
  description: 'Live election results and campaign performance dashboard for Abia South District',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-eagle-bg text-eagle-text min-h-screen antialiased">{children}</body>
    </html>
  );
}
