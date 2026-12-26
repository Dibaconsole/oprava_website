'use client';
import React, { useEffect, useRef, useState } from 'react';

/** Large sentence whose words light up as it scrolls into view. Decorative: pair it with a real heading. */
export default function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const words = text.split(' ');
  const count = words.length;

  useEffect(() => {
    const update = () => {
      if (!ref.current) return;
      const { top } = ref.current.getBoundingClientRect();
      const p = (window.innerHeight * 0.85 - top) / (window.innerHeight * 0.6);
      setLit(Math.round(Math.min(1, Math.max(0, p)) * count));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [count]);

  return (
    <p className="statement" ref={ref} style={{ marginTop: 40 }} aria-hidden="true">
      {words.map((w, i) => <span key={i} className={i < lit ? 'lit' : undefined}>{w} </span>)}
    </p>
  );
}
