'use client';
import React, { useSyncExternalStore } from 'react';

// The theme lives on <html data-theme>; "themechange" tells the canvas and the toggles to refresh.
const subscribe = (cb: () => void) => {
  document.addEventListener('themechange', cb);
  return () => document.removeEventListener('themechange', cb);
};
const isLight = () => document.documentElement.dataset.theme === 'light';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  const label = light ? 'Switch to dark mode' : 'Switch to light mode';

  const toggle = () => {
    const next = isLight() ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('oprava-theme', next); } catch { /* storage unavailable */ }
    document.dispatchEvent(new Event('themechange'));
  };

  return (
    <button className={`themebtn ${className}`.trim()} type="button" onClick={toggle} aria-label={label} title={label}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <g className="sun">
          <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <path className="moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
