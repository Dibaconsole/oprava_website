'use client';
import React, { useEffect, useRef } from 'react';
import { MARK_PATH } from '@/src/lib/logoPaths';
import { useReducedMotion } from '@/src/lib/useReducedMotion';

type Particle = {
  /** start position */ sx: number; sy: number;
  /** position in the symbol, null for ambient particles */ target: [number, number] | null;
  phase: number; speed: number; r: number; gold: boolean;
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Points spread along the outline of the brand symbol */
function sampleMark(): [number, number][] {
  const points: [number, number][] = [];
  for (const d of MARK_PATH.split(/(?=M)/)) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    const length = path.getTotalLength();
    const n = Math.max(8, Math.round(length / 5));
    for (let i = 0; i < n; i++) {
      const p = path.getPointAtLength((i / n) * length);
      points.push([p.x, p.y]);
    }
  }
  return points;
}

/** Particles that converge into the Oprava symbol, then disperse on scroll. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !ctx || !host) return;

    const targets = sampleMark();
    const total = targets.length + Math.round(targets.length * 0.55);
    const start = performance.now();
    let W = 0, H = 0, raf = 0;
    let particles: Particle[] = [];
    let mouse = [-1e4, -1e4];
    let gold = '', mut = '';

    const readPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      gold = cs.getPropertyValue('--accent-line').trim();
      mut = cs.getPropertyValue('--mut').trim();
    };

    const init = () => {
      let seed = 11;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = W > 900;
      const scale = Math.min(H * 0.62, W * (wide ? 0.36 : 0.7)) / 283;
      const cx = wide ? W * 0.72 : W * 0.5;
      const cy = H * 0.5;
      particles = Array.from({ length: total }, (_, i) => {
        const t = targets[i];
        return {
          sx: rnd() * W, sy: rnd() * H,
          target: t ? [cx + (t[0] - 678) * scale, cy + (t[1] - 340.5) * scale] : null,
          phase: rnd() * 6.28, speed: 0.3 + rnd() * 0.7,
          r: t ? 1.3 : 0.9 + rnd() * 1.1,
          gold: t ? true : rnd() < 0.08,
        };
      });
    };

    const draw = (now: number) => {
      raf = 0;
      const t = (now - start) / 1000;
      const k = reduce ? 1 : ease(Math.min(1, Math.max(0, (t - 0.3) / 2.6)));
      const gather = k * (1 - Math.min(1, window.scrollY / window.innerHeight) * 0.9);
      const markAlpha = W > 900 ? 1 : 0.35;
      ctx.clearRect(0, 0, W, H);
      for (const p of particles) {
        const dx = Math.sin(t * p.speed + p.phase) * 14;
        const dy = Math.cos(t * p.speed * 0.8 + p.phase) * 14;
        let x: number, y: number;
        if (p.target) {
          x = p.sx + dx + (p.target[0] - p.sx) * gather + Math.sin(t * 1.5 + p.phase) * 0.6;
          y = p.sy + dy + (p.target[1] - p.sy) * gather;
          ctx.globalAlpha = (0.35 + 0.65 * k) * markAlpha;
        } else {
          x = (p.sx + dx * 2 + t * 6 * p.speed) % W;
          y = p.sy + dy;
          ctx.globalAlpha = 0.35 * (1 - k * 0.5);
        }
        const mx = x - mouse[0], my = y - mouse[1], dist = Math.hypot(mx, my);
        if (!reduce && dist > 0 && dist < 90) {
          x += (mx / dist) * (90 - dist) * 0.35;
          y += (my / dist) * (90 - dist) * 0.35;
        }
        ctx.fillStyle = p.gold ? gold : mut;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) go();
    };

    // Only animates while the hero is on screen and the tab is visible
    const go = () => {
      if (!raf && !document.hidden && window.scrollY < window.innerHeight * 1.2) raf = requestAnimationFrame(draw);
    };
    const refresh = () => { if (reduce) draw(performance.now()); else go(); };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse = [e.clientX - r.left, e.clientY - r.top];
    };
    const onLeave = () => { mouse = [-1e4, -1e4]; };
    const onTheme = () => { readPalette(); refresh(); };

    readPalette();
    const resize = new ResizeObserver(() => { init(); refresh(); });
    resize.observe(canvas);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', refresh, { passive: true });
    document.addEventListener('visibilitychange', refresh);
    document.addEventListener('themechange', onTheme);
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', refresh);
      document.removeEventListener('visibilitychange', refresh);
      document.removeEventListener('themechange', onTheme);
    };
  }, [reduce]);

  return <canvas id="field" ref={ref} aria-hidden="true" />;
}
