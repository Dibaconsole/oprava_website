'use client';
import React, { useEffect, useRef, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  as?: 'div' | 'p' | 'h2';
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}

/** Fades its content in the first time it scrolls into view. */
export default function Reveal({ children, as = 'div', id, className = '', style, delay = 0 }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => el.classList.add('in'), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  return React.createElement(
    as,
    { ref: (el: HTMLElement | null) => { ref.current = el; }, id, className: `rv ${className}`.trim(), style },
    children
  );
}
