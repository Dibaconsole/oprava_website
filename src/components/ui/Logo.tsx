import React from 'react';
import { MARK_PATH, WORD_PATH } from '@/src/lib/logoPaths';

export default function Logo({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 1156 384" role="img" aria-label="Oprava" style={style}>
      <svg x="60" y="50" width="222" height="283" viewBox="567 199 222 283">
        <path fillRule="evenodd" d={MARK_PATH} style={{ fill: 'var(--logo-mark)' }} />
      </svg>
      <svg x="336" y="111" width="759" height="222" viewBox="843 260 759 222">
        <path fillRule="evenodd" d={WORD_PATH} style={{ fill: 'var(--logo-word)' }} />
      </svg>
    </svg>
  );
}
