import React from 'react';

export default function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg className={size === 14 ? 'arrow' : undefined} width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
