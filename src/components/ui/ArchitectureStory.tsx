'use client';
import React, { useEffect, useRef, useState } from 'react';
import { RISK, SE, SN, STAGES, type NodeRole } from '@/src/data/architecture';
import { C } from '@/src/lib/colors';
import { useReducedMotion } from '@/src/lib/useReducedMotion';

const ROLE_COLOR: Record<NodeRole, string> = { obj: C.gold, role: C.violet, unit: C.ivory, sig: C.slate, init: C.blue };
const RISK_COLOR = [C.green, C.amber, C.red];
const LABELS: [string, number, number][] = [
  ['Objective', 300, 92], ['Leaders', 170, 172], ['Leaders', 430, 172],
  ['Business units', 300, 350], ['Signals', 300, 520], ['Initiative', 338, 224],
];
const EXPOSURE: [string, number, string][] = [['Pricing reset', 0.62, '$0.6–1.0M'], ['Cost-to-serve', 0.5, '$0.5–0.9M'], ['Capacity', 0.18, 'Not estimated']];
const ACTIONS: [string, string][] = [['Delegate pricing approvals', 'CEO · Day 30'], ['Name one ERP owner', 'COO · Day 30'], ['Cover interim roles', 'CHRO · Day 60']];

// First stage: same nodes, scattered. Seeded so server and client agree.
let seed = 3;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const SCATTER = SN.map(() => [Math.round(60 + rnd() * 480), Math.round(60 + rnd() * 480)]);

const [SIGNALS, ONTOLOGY, INTELLIGENCE, FINANCIAL, ACTION] = [0, 1, 2, 3, 4];
const pad = (i: number) => `0${i + 1} / 0${STAGES.length}`;
const fade = (visible: boolean) => ({ opacity: visible ? 1 : 0, transition: 'opacity .6s' });

function StageDiagram({ stage }: { stage: number }) {
  const late = stage >= FINANCIAL;
  const lift = late ? -70 : 0;
  return (
    <svg viewBox="0 0 600 600" role="img" aria-label={`Diagram: ${STAGES[stage].t}. ${STAGES[stage].d}`}>
      {SE.map(([a, b], i) => (
        <line
          key={i} className="e" x1={SN[a][0]} y1={SN[a][1]} x2={SN[b][0]} y2={SN[b][1]}
          style={{
            opacity: stage === SIGNALS ? 0 : late ? 0.3 : 1,
            stroke: stage === INTELLIGENCE && RISK[a] === 2 && RISK[b] === 2 ? C.red : undefined,
            transform: `translateY(${lift}px)`,
          }}
        />
      ))}
      {SN.map(([gx, gy, role], i) => {
        const [x, y] = stage === SIGNALS ? SCATTER[i] : [gx, gy + lift];
        return (
          <circle
            key={i} className="n" cx="0" cy="0"
            r={stage === SIGNALS ? 5 : stage >= INTELLIGENCE && RISK[i] === 2 ? 10 : 7}
            style={{
              transform: `translate(${x}px,${y}px)`,
              fill: stage === SIGNALS ? C.mut : stage === ONTOLOGY ? ROLE_COLOR[role] : RISK_COLOR[RISK[i]],
              opacity: late ? 0.55 : 1,
            }}
          />
        );
      })}
      {LABELS.map(([t, x, y], i) => (
        <text key={i} className="tag" x={x} y={y} textAnchor="middle" style={{ opacity: stage === ONTOLOGY ? 1 : 0 }}>{t}</text>
      ))}
      <g style={fade(stage === FINANCIAL)}>
        {EXPOSURE.map(([t, w, v], i) => (
          <g key={t} transform={`translate(70 ${380 + i * 48})`}>
            <text className="tag" x="0" y="-6">{t}</text>
            <rect width="460" height="10" style={{ fill: C.se }} />
            <rect width={460 * w} height="10" style={{ fill: i === 2 ? C.slate : C.amber }} />
            <text className="tag" x="460" y="-6" textAnchor="end">{v}</text>
          </g>
        ))}
      </g>
      <g style={fade(stage === ACTION)}>
        {ACTIONS.map(([t, owner], i) => (
          <g key={t} transform={`translate(70 ${400 + i * 46})`}>
            <rect y="-18" width="460" height="36" style={{ fill: C.se, stroke: C.bd }} />
            <circle cx="18" cy="0" r="6" fill={C.green} />
            <text x="34" y="4" fontSize="13" style={{ fill: C.ivory }}>{t}</text>
            <text className="tag" x="448" y="4" textAnchor="end">{owner}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function ArchitectureStory() {
  const [stage, setStage] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const steps = [...(stepsRef.current?.children ?? [])];
    // On small screens the diagram sticks to the top, so the reading line sits lower
    const mq = window.matchMedia('(max-width: 1080px)');
    let observer: IntersectionObserver | undefined;
    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting) setStage(steps.indexOf(e.target)); }),
        { rootMargin: mq.matches ? '-62% 0px -30% 0px' : '-45% 0px -45% 0px' }
      );
      steps.forEach((s) => observer!.observe(s));
    };
    observe();
    mq.addEventListener('change', observe);
    return () => { observer?.disconnect(); mq.removeEventListener('change', observe); };
  }, []);

  const goTo = (i: number) =>
    stepsRef.current?.children[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });

  return (
    <div className="story-grid">
      <div className="steps" ref={stepsRef}>
        {STAGES.map((s, i) => (
          <div key={s.t} className={`st${i === stage ? ' on' : ''}`}>
            <div className="n">{pad(i)}</div>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
            <ul>{s.k.map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="vis">
        <div className="vis-in">
          <StageDiagram stage={stage} />
          <div className="vis-dots">
            {STAGES.map((s, i) => (
              <button key={s.t} type="button" aria-label={`Go to ${s.t}`} aria-current={i === stage} onClick={() => goTo(i)}>{i + 1}</button>
            ))}
          </div>
          <div className="vis-step">{pad(stage)}</div>
          <div className="vis-cap">Illustrative organization · synthetic</div>
        </div>
      </div>
    </div>
  );
}
