'use client';
import React, { useState } from 'react';
import { DIAGRAMS, SEG, type SegmentKey } from '@/src/data/segments';
import DemoButton from '../ui/DemoButton';
import Reveal from '../ui/Reveal';
import StructureDiagram from '../ui/StructureDiagram';
import { onTabKey } from '../ui/tabs';
import type { OrgType } from '../layout/DemoProvider';

const ORG_TYPE: Record<SegmentKey, OrgType> = {
  pe: 'Private equity firm', company: 'Portfolio company', enterprise: 'Enterprise',
  manager: 'Fund manager', fof: 'Fund-of-funds', inst: 'Institutional investor',
};

export default function Segments() {
  const [active, setActive] = useState(0);
  const s = SEG[active];
  return (
    <section className="chap" id="serve" aria-labelledby="h-serve" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal className="lbl"><b>04</b>Who we serve</Reveal>
        <Reveal as="h2" id="h-serve">Six ways to see execution. One platform.</Reveal>
        <Reveal>
          <div className="segtabs" role="tablist" aria-label="Customer segments">
            {SEG.map((x, i) => (
              <button
                key={x.key} role="tab" type="button" id={`sg${i}`} aria-controls="segpanel"
                aria-selected={i === active} tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)} onKeyDown={(e) => onTabKey(e, i, SEG.length, setActive)}
              >
                {x.t}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="seg" role="tabpanel" id="segpanel" aria-labelledby={`sg${active}`}>
          <div>
            <h3>{s.h}</h3>
            <p className="pr">{s.p}</p>
            <h4>Questions it answers</h4>
            <ul>{s.q.map((x) => <li key={x}>{x}</li>)}</ul>
            <DemoButton type={ORG_TYPE[s.key]}>{s.cta}</DemoButton>
          </div>
          <div className="segvis">
            <StructureDiagram key={s.key} diagram={DIAGRAMS[s.key]} />
            <div className="cap">{DIAGRAMS[s.key].cap}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
