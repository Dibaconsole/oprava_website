'use client';
import React, { useEffect, useRef, useState } from 'react';
import { MARK_PATH } from '@/src/lib/logoPaths';
import { useReducedMotion } from '@/src/lib/useReducedMotion';

const DOTS = [0, 0.33, 0.66];

/** Brand symbol that draws itself when visible, with signal dots travelling along its outline. */
export default function MarkOutline() {
  const figureRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const [drawn, setDrawn] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const figure = figureRef.current, path = pathRef.current;
    if (!figure || !path) return;
    const length = path.getTotalLength();
    let raf = 0;
    const tick = (now: number) => {
      [...(dotsRef.current?.children ?? [])].forEach((dot, i) => {
        const p = path.getPointAtLength(((now / 26000 + DOTS[i]) % 1) * length);
        dot.setAttribute('cx', String(p.x));
        dot.setAttribute('cy', String(p.y));
      });
      raf = requestAnimationFrame(tick);
    };
    const start = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDrawn(true); start.disconnect(); } }, { threshold: 0.35 });
    // The dots only move while on screen
    const run = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !reduce) raf = requestAnimationFrame(tick);
    });
    start.observe(figure);
    run.observe(figure);
    return () => { start.disconnect(); run.disconnect(); cancelAnimationFrame(raf); };
  }, [reduce]);

  return (
    <figure className={`close-vis${drawn || reduce ? ' drawn' : ''}`} ref={figureRef} aria-hidden="true" style={{ margin: 0 }}>
      <svg viewBox="555 187 246 307">
        <path className="ofill" fillRule="evenodd" d={MARK_PATH} />
        <path className="oline b" d={MARK_PATH} pathLength={1} transform="translate(678 340.5) scale(1.06) translate(-678 -340.5)" />
        <path className="oline" ref={pathRef} d={MARK_PATH} pathLength={1} />
        {!reduce && <g ref={dotsRef}>{DOTS.map((o) => <circle key={o} className="odot" r="2.6" />)}</g>}
      </svg>
      <figcaption>CLARITY BEFORE CONSEQUENCE</figcaption>
    </figure>
  );
}
