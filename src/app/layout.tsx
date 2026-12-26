import type { Metadata } from 'next';
import { STAGING } from '../lib/site';
import './globals.css';

export const metadata: Metadata = {
  title: 'Oprava · Execution Intelligence',
  description: 'See the organizational risks, strategic dependencies and operational friction that financial performance alone cannot reveal.',
  ...(STAGING && { robots: { index: false, follow: false } }),
};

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
