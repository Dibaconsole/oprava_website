'use client';
import React, { useState } from 'react';
import { MEMO } from '@/src/data/memo';
import { MARK_PATH } from '@/src/lib/logoPaths';
import Reveal from '../ui/Reveal';
import { onTabKey } from '../ui/tabs';

export default function Memo() {
  const [active, setActive] = useState(0);
  return (
    <section className="chap" id="memo" aria-labelledby="h-memo" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal className="lbl"><b>07</b>Executive intelligence</Reveal>
        <Reveal as="h2" id="h-memo">Intelligence leaders can act on, in one memo.</Reveal>
        <Reveal className="memo-w">
          <div className="mtabs" role="tablist" aria-label="Memo sections">
            {MEMO.map(({ title }, i) => (
              <button
                key={title} className="mtab" role="tab" type="button" id={`mt${i}`} aria-controls="mbody"
                aria-selected={i === active} tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)} onKeyDown={(e) => onTabKey(e, i, MEMO.length, setActive)}
              >
                {title}
              </button>
            ))}
          </div>
          <article className="paper" aria-label="Sample executive intelligence memo">
            <div className="ph">
              <div className="l">
                <svg viewBox="567 199 222 283" aria-hidden="true"><path fillRule="evenodd" d={MARK_PATH} fill="#B38A42" /></svg>
                Executive Intelligence Memo
              </div>
              <span className="tag">Sample report · synthetic company</span>
            </div>
            <h3>Company C: execution risk to the margin improvement program</h3>
            <div className="meta">Commercial and operations functions · Prepared for the CEO and board sponsor</div>
            <div id="mbody" role="tabpanel" aria-labelledby={`mt${active}`} key={active}>{MEMO[active].body}</div>
            <div className="mfoot">Synthetic company and figures, for demonstration only.</div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
