'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { NAV } from '@/src/data/navigation';
import { LOGIN_URL, STAGING } from '@/src/lib/site';
import DemoButton from '../ui/DemoButton';
import Logo from '../ui/Logo';
import ThemeToggle from './ThemeToggle';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Last group shown on desktop; null when the menu was opened from the burger.
  const [group, setGroup] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => { setOpen(false); setGroup(null); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      openerRef.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open, close]);

  // Move focus into the panel when a desktop group opens
  useEffect(() => {
    if (open && group !== null) deskRef.current?.querySelector('a')?.focus();
  }, [open, group]);

  const current = NAV[group ?? 0];

  return (
    <header className={`top${scrolled || open ? ' solid' : ''}`} ref={headerRef}>
      <div className="wrap bar">
        <a className="logo" href="#top" aria-label="Oprava home" onClick={close}><Logo /></a>
        <nav className="nav" aria-label="Primary">
          {NAV.map((g, i) => (
            <button
              key={g.k}
              type="button"
              aria-expanded={open && group === i}
              aria-controls="menu"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                if (open && group === i) { close(); return; }
                setGroup(i);
                setOpen(true);
              }}
            >
              {g.k}
            </button>
          ))}
        </nav>
        <div className="acts">
          <ThemeToggle />
          <a className="login" href={LOGIN_URL}>Client Login</a>
          <DemoButton>Request a Demo</DemoButton>
        </div>
        <ThemeToggle className="mob" />
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={(e) => {
            openerRef.current = e.currentTarget;
            if (open) close(); else setOpen(true);
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      <div
        className={`menu${open ? ' open' : ''}`}
        id="menu"
        onClick={(e) => { if ((e.target as Element).closest('a, .btn')) close(); }}
      >
        <div className="wrap" ref={deskRef}>
          <div className="intro"><h3>{current.k}</h3><p>{current.d}</p></div>
          <div className="mgrid">
            {current.items.map(([title, desc, href, planned]) => (
              <a key={title} href={href}>
                <b>{title}</b>
                <span>{desc}</span>
                {STAGING && <small>{planned}</small>}
              </a>
            ))}
          </div>
        </div>
        <div className="mobile">
          {NAV.map((g) => (
            <details key={g.k}>
              <summary>{g.k}</summary>
              {g.items.map(([title, , href]) => <a key={title} href={href}>{title}</a>)}
            </details>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20 }}>
            <a className="btn line" href={LOGIN_URL}>Client Login</a>
            <DemoButton>Request a Demo</DemoButton>
          </div>
        </div>
      </div>
    </header>
  );
}
