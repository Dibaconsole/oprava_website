'use client';
import React, { useEffect, useRef, useState } from 'react';
import { OE, ON, TRACE, TRACE_STEPS, TYPES, type EntityType } from '@/src/data/ontology';
import { useReducedMotion } from '@/src/lib/useReducedMotion';

const ALL_TYPES = Object.keys(TYPES) as EntityType[];
const byId = Object.fromEntries(ON.map((n) => [n.id, n]));
const neighbours = (id: string) => OE.filter((e) => e.includes(id)).map(([a, b]) => (a === id ? b : a));
const HOME = { x: 0, y: 0, w: 900, h: 560 };

export default function OntologyExplorer() {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState<EntityType[]>(ALL_TYPES);
  /** Index of the current trace step, null when not tracing */
  const [trace, setTrace] = useState<number | null>(null);
  const [view, setView] = useState(HOME);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (trace === null || trace >= TRACE.length - 1) return;
    const timer = setTimeout(() => setTrace(trace + 1), reduce ? 120 : 1100);
    return () => clearTimeout(timer);
  }, [trace, reduce]);

  // React's onWheel is passive, and zooming has to prevent the page from scrolling
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey && Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      e.preventDefault();
      const r = svg.getBoundingClientRect();
      setView((v) => {
        const w = Math.min(1800, Math.max(360, v.w * (e.deltaY > 0 ? 1.1 : 0.9)));
        const k = w / v.w;
        const mx = v.x + ((e.clientX - r.left) / r.width) * v.w;
        const my = v.y + ((e.clientY - r.top) / r.height) * v.h;
        return { x: mx - (mx - v.x) * k, y: my - (my - v.y) * k, w, h: v.h * k };
      });
    };
    svg.addEventListener('wheel', onWheel, { passive: false });
    return () => svg.removeEventListener('wheel', onWheel);
  }, []);

  const select = (id: string) => { setTrace(null); setSelected(id); };
  const selectAndFocus = (id: string) => {
    select(id);
    svgRef.current?.querySelector<SVGGElement>(`[data-id="${id}"]`)?.focus();
  };
  const startTrace = () => { setSelected(null); setVisible(ALL_TYPES); setTrace(0); };
  const reset = () => { setTrace(null); setSelected(null); setQuery(''); setVisible(ALL_TYPES); setView(HOME); };
  const toggleType = (t: EntityType) => setVisible((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));

  const hot = trace === null ? [] : TRACE.slice(0, trace + 1);
  const focus = selected ? [selected, ...neighbours(selected)] : null;
  const q = query.trim().toLowerCase();
  const matches = (id: string) => {
    const n = byId[id];
    return !q || n.n.toLowerCase().includes(q) || TYPES[n.t][0].toLowerCase().includes(q);
  };
  const shown = (id: string) => visible.includes(byId[id].t);
  const entity = selected ? byId[selected] : null;

  const endDrag = () => { drag.current = null; setDragging(false); };

  return (
    <>
      <div className="onto-main">
        <div className="onto-tools">
          <input type="search" aria-label="Search entities" placeholder="Search entities" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
          <span className="sp" />
          <button className="tbtn gold" type="button" onClick={startTrace}>Trace risk propagation</button>
          <button className="tbtn" type="button" onClick={reset}>Reset</button>
        </div>
        <div className="onto-tools" role="group" aria-label="Filter by entity type">
          {ALL_TYPES.map((t) => (
            <button key={t} className="chip" type="button" aria-pressed={visible.includes(t)} onClick={() => toggleType(t)}>
              <i style={{ background: TYPES[t][1] }} />{TYPES[t][0]}
            </button>
          ))}
        </div>
        <svg
          id="graph" ref={svgRef} role="group"
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          aria-label="Interactive organizational ontology graph. Use Tab to move between entities and Enter to inspect."
          style={{ cursor: dragging ? 'grabbing' : undefined }}
          onPointerDown={(e) => {
            if ((e.target as Element).closest('.gn')) return;
            drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            const { clientX, clientY } = e;
            const scale = view.w / e.currentTarget.clientWidth;
            setView((v) => ({ ...v, x: d.vx - (clientX - d.x) * scale, y: d.vy - (clientY - d.y) * scale }));
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {OE.filter(([a, b]) => shown(a) && shown(b)).map(([a, b]) => {
            const traced = hot.includes(a) && hot.includes(b) && Math.abs(hot.indexOf(a) - hot.indexOf(b)) === 1;
            const touches = a === selected || b === selected;
            const cls = `ge${traced || touches ? ' hot' : ''}${(focus && !touches) || (hot.length && !traced) ? ' dim' : ''}`;
            return <line key={`${a}-${b}`} className={cls} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} />;
          })}
          {ON.filter((n) => shown(n.id)).map((n) => {
            const dim = !matches(n.id) || (focus && !focus.includes(n.id)) || (hot.length > 0 && !hot.includes(n.id));
            const pulse = trace !== null && TRACE[trace] === n.id;
            const org = n.t === 'org';
            return (
              <g
                key={n.id} data-id={n.id} tabIndex={0} role="button" aria-label={`${n.n}, ${TYPES[n.t][0]}`}
                className={`gn${dim ? ' dim' : ''}${n.id === selected ? ' sel' : ''}${pulse ? ' pulse' : ''}`}
                transform={`translate(${n.x} ${n.y})`}
                onClick={() => select(n.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n.id); } }}
              >
                <circle r={org ? 14 : n.t === 'obj' ? 12 : 9} style={{ fill: TYPES[n.t][1] }} />
                <text y={org ? 32 : 26} textAnchor="middle">{n.n}</text>
                <text className="t" y={org ? 45 : 39} textAnchor="middle">{TYPES[n.t][0]}</text>
              </g>
            );
          })}
        </svg>
        <div className="onto-foot">
          <span className="illus">Interactive demonstration · illustrative data</span>
          <span>Drag to pan · scroll or pinch to zoom · Tab and Enter to select</span>
        </div>
      </div>

      <aside className="side" aria-live="polite">
        {trace !== null ? (
          <>
            <div className="ty">RISK PROPAGATION · STEP {trace + 1} OF {TRACE.length}</div>
            <h4>{byId[TRACE[trace]].n}</h4>
            <p>{TRACE_STEPS[trace]}</p>
            <div className="rel">
              {hot.map((id, i) => (
                <button key={id} type="button" onClick={() => selectAndFocus(id)}>
                  <i style={{ background: TYPES[byId[id].t][1] }} />{i + 1}. {byId[id].n}
                </button>
              ))}
            </div>
          </>
        ) : entity ? (
          <>
            <div className="ty" style={{ color: TYPES[entity.t][1] }}>{TYPES[entity.t][0].toUpperCase()}</div>
            <h4>{entity.n}</h4>
            <p>{entity.d}</p>
            {Object.keys(entity.m).length > 0 && (
              <dl>{Object.entries(entity.m).map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
            )}
            <div className="ty" style={{ marginTop: 8 }}>CONNECTED ENTITIES</div>
            <div className="rel">
              {neighbours(entity.id).map((id) => (
                <button key={id} type="button" onClick={() => selectAndFocus(id)}>
                  <i style={{ background: TYPES[byId[id].t][1] }} />{byId[id].n}
                  <span className="basis">{TYPES[byId[id].t][0]}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="ty">ONTOLOGY EXPLORER</div>
            <h4>Select an entity</h4>
            <p>Each node is an entity Oprava models: objectives, initiatives, leadership roles, business units, signals, risks, exposure and interventions.</p>
            <p>Choose <b style={{ color: 'var(--ivory)', fontWeight: 500 }}>Trace risk propagation</b> to follow one signal through to financial exposure and the intervention that addresses it.</p>
            <p style={{ fontSize: 13 }}>Every link is labelled observed, inferred or assumed in the inspector. Links show dependency, not proven causation.</p>
          </>
        )}
      </aside>
    </>
  );
}
