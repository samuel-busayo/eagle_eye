import type { Metadata } from 'next';
import { Inter, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Eagle Eye 2027 — Campaign Intelligence',
  description:
    'Live election results and campaign performance dashboard for Abia South District. Real-time reporting, ward-level analytics, and field agent activity for the 2027 campaign.',
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png' },
    ],
    shortcut: '/icon.png',
  },
  openGraph: {
    title: 'Eagle Eye 2027 — Campaign Intelligence',
    description: 'Live election results and campaign performance dashboard for Abia South District.',
    images: [{ url: '/logo.png', width: 1200, height: 630, alt: 'Eagle Eye 2027' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eagle Eye 2027 — Campaign Intelligence',
    description: 'Live election results and campaign performance dashboard for Abia South District.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-eagle-bg text-eagle-text min-h-screen antialiased">{children}</body>
    </html>
  );
}
