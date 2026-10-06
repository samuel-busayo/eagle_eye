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
      { url: '/icon.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: [{ url: '/icon.png', type: 'image/png' }],
  },
  openGraph: {
    title: 'Eagle Eye 2027 — Campaign Intelligence',
    description: 'Live election results and campaign performance dashboard for Abia South District.',
    images: [{ url: '/logo.png', width: 1254, height: 1254, alt: 'Eagle Eye 2027 Logo' }],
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
      <head>
        {/* Evict stale localStorage user data before React hydrates.
            If the stored name is an old placeholder, clear it so the
            Header falls back to the correct value on next login. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var u=localStorage.getItem('eagle_user');if(u){var p=JSON.parse(u);if(p&&p.name==='Chinedu Okafor'){localStorage.removeItem('eagle_user');localStorage.removeItem('eagle_token');document.cookie='eagle_auth=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';}}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="bg-eagle-bg text-eagle-text min-h-screen antialiased">{children}</body>
    </html>
  );
}
