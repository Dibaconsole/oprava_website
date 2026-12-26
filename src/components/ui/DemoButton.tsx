'use client';
import React from 'react';
import { useDemo, type DemoPrefill } from '../layout/DemoProvider';

type Props = DemoPrefill & { className?: string; children: React.ReactNode };

export default function DemoButton({ type, objective, className = 'btn gold', children }: Props) {
  const { openDemo } = useDemo();
  return (
    <button type="button" className={className} onClick={() => openDemo({ type, objective })}>
      {children}
    </button>
  );
}
