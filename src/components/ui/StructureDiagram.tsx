import React from 'react';
import { EST, type Diagram, type NodeKind } from '@/src/data/segments';

const KIND: Record<NodeKind, { fill: string; stroke: string; text: string; sub: string }> = {
  gold: { fill: '#F3D28F', stroke: '#E2BC6E', text: '#0B0D12', sub: '#3B3220' },
  muted: { fill: 'var(--sd)', stroke: 'var(--mut)', text: 'var(--ivory)', sub: 'var(--mut)' },
  dark: { fill: 'var(--node)', stroke: 'var(--node-bd)', text: 'var(--ivory)', sub: 'var(--mut)' },
};
const height = (sub: string) => (sub ? 54 : 40);

/** Ownership / management structure, with a legend for the edge styles it uses. */
export default function StructureDiagram({ diagram: D }: { diagram: Diagram }) {
  const node = Object.fromEntries(D.n.map(([id, cx, cy, , label, sub]) => [id, { cx, cy, label, h: height(sub) }]));
  const used = [...new Set(D.e.map((e) => e[2]))];
  const description = D.e.map(([a, b, st]) => `${node[a].label} to ${node[b].label}: ${EST[st].l.toLowerCase()}`).join('; ');

  return (
    <>
      <svg viewBox={`0 0 720 ${D.h}`} role="img" aria-label={`Illustrative structure. ${description}`}>
        {D.e.map(([a, b, st, mid, dx], i) => {
          const p = node[a], c = node[b];
          let d: string;
          if (mid === 'up') {
            d = `M${p.cx} ${p.cy - p.h / 2} V${c.cy + c.h / 2}`;
          } else {
            const y1 = p.cy + p.h / 2, x2 = c.cx + (dx ?? 0), y2 = c.cy - c.h / 2;
            d = p.cx === x2 ? `M${p.cx} ${y1} V${y2}` : `M${p.cx} ${y1} V${mid ?? (y1 + y2) / 2} H${x2} V${y2}`;
          }
          return <path key={i} d={d} fill="none" style={{ stroke: EST[st].s }} strokeWidth="1.6" strokeDasharray={EST[st].d || undefined} />;
        })}
        {D.t?.map(([x, y, t]) => <text key={t} x={x} y={y} fontSize="11.5" style={{ fill: 'var(--mut)' }}>{t}</text>)}
        {D.n.map(([id, cx, cy, w, label, sub, kind]) => {
          const k = KIND[kind], h = height(sub);
          return (
            <g key={id} className="sn" style={{ animationDelay: `${Math.round(cy * 1.6)}ms` }}>
              <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx="4" style={{ fill: k.fill, stroke: k.stroke }} strokeDasharray={kind === 'muted' ? '3 3' : undefined} />
              <text x={cx} y={sub ? cy - 3 : cy + 5} textAnchor="middle" fontSize="15" fontWeight="500" style={{ fill: k.text }}>{label}</text>
              {sub && <text x={cx} y={cy + 15} textAnchor="middle" fontSize="12.5" style={{ fill: k.sub }}>{sub}</text>}
            </g>
          );
        })}
        {D.foot && <text x={D.foot[0]} y={D.foot[1]} textAnchor="middle" fontSize="13" style={{ fill: 'var(--mut)' }}>{D.foot[2]}</text>}
      </svg>
      <div className="dleg">
        {used.map((k) => (
          <span key={k}>
            <svg width="26" height="8" aria-hidden="true"><line x1="0" y1="4" x2="26" y2="4" style={{ stroke: EST[k].s }} strokeWidth="2" strokeDasharray={EST[k].d || undefined} /></svg>
            {EST[k].l}
          </span>
        ))}
      </div>
    </>
  );
}
