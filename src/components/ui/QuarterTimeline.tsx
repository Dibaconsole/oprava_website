'use client';
import React, { useEffect, useState } from 'react';
import { NOTES, TRACKS, type Status } from '@/src/data/timeline';
import { useReducedMotion } from '@/src/lib/useReducedMotion';

const LABELS: Record<Status, string> = { ok: 'Stable', watch: 'Emerging strain', crit: 'Material impact' };
const LAST = NOTES.length;

export default function QuarterTimeline() {
  const [quarter, setQuarter] = useState(1);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing) return;
    if (quarter >= LAST) { setPlaying(false); return; }
    const timer = setTimeout(() => setQuarter(quarter + 1), reduce ? 400 : 1300);
    return () => clearTimeout(timer);
  }, [playing, quarter, reduce]);

  const toggle = () => {
    if (!playing && quarter >= LAST) setQuarter(1);
    setPlaying(!playing);
  };
  const on = (i: number) => (i + 1 === quarter ? ' on' : '');

  return (
    <>
      <div className="tl-head">
        <span className="illus">Illustrative scenario · not customer data</span>
        <div className="legend">
          {(Object.keys(LABELS) as Status[]).map((s) => <span key={s}><i className={`dot ${s}`} />{LABELS[s]}</span>)}
        </div>
      </div>
      <div className="tl-grid">
        <div className="q" />
        {NOTES.map((_, i) => <div key={i} className={`q c${on(i)}`}>Q{i + 1}</div>)}
        {TRACKS.map(([name, statuses, financial]) => (
          <React.Fragment key={name}>
            <div className={financial ? 'fin' : undefined}>{name}</div>
            {statuses.map((s, i) => {
              const reached = i < quarter;
              return (
                <div key={i} className={`c${on(i)}`}>
                  <i className={`dot${reached ? ` ${s}` : ''}`} role="img" aria-label={`Q${i + 1}: ${reached ? LABELS[s] : 'Not reached'}`} />
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div className="tl-ctl">
        <button type="button" onClick={toggle}>{playing ? 'Pause' : 'Play'}</button>
        <input
          type="range" min={1} max={LAST} value={quarter}
          aria-label="Quarter" aria-valuetext={`Quarter ${quarter}`}
          onChange={(e) => { setPlaying(false); setQuarter(Number(e.target.value)); }}
        />
      </div>
      <p className="tl-note" aria-live="polite">{NOTES[quarter - 1]}</p>
    </>
  );
}
