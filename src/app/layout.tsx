import type { Metadata, Viewport } from 'next';
import { SITE_URL, STAGING } from '../lib/site';
import './globals.css';

const TITLE = 'Oprava · Execution Intelligence';
const DESCRIPTION = 'See the organizational risks, strategic dependencies and operational friction that financial performance alone cannot reveal.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: 'Oprava',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Oprava',
    locale: 'en_US',
    url: '/',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-oprava.png', width: 1200, height: 630, type: 'image/png', alt: 'Oprava. Clarity Before Consequence.' }],
  },
  twitter: { card: 'summary_large_image' },
  ...(STAGING && { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = { themeColor: '#0B0D12' };

// Applies the saved theme before first paint, to avoid a flash.
const THEME_SCRIPT = "try{var s=localStorage.getItem('oprava-theme');if(s==='light'||s==='dark')document.documentElement.dataset.theme=s}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
