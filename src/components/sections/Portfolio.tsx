'use client';
import React, { useState } from 'react';
import { COLS, DIMS, PF, type Company, type RiskLevel, type SortKey } from '@/src/data/portfolio';
import { C } from '@/src/lib/colors';
import Reveal from '../ui/Reveal';

const RANK: Record<RiskLevel, number> = { Low: 0, Moderate: 1, Elevated: 2 };
const BADGE: Record<RiskLevel, string> = { Low: 'lo', Moderate: 'md', Elevated: 'hi' };
const dimColor = (v: number) => (v >= 70 ? C.green : v >= 58 ? C.amber : C.red);
const sum = (f: (c: Company) => number) => PF.reduce((a, c) => a + f(c), 0);
const range = (c: Company) => `$${c.lo}–${c.hi}M`;

const largest = PF.reduce((a, c) => (c.hi > a.hi ? c : a));
const SUMMARY: [string, string | number, string][] = [
  ['Portfolio health', Math.round(sum((c) => c.h * c.cov) / sum((c) => c.cov)), 'Coverage-weighted'],
  ['Companies at elevated risk', `${PF.filter((c) => c.r === 'Elevated').length} of ${PF.length}`, 'Prioritize first'],
  ['Largest exposure', range(largest), `${largest.n}, 12 months`],
  ['Data coverage', `${Math.round(sum((c) => c.cov) / PF.length)}%`, 'Average across companies'],
];

const sortValue = (c: Company, k: SortKey) => (k === 'r' ? RANK[c.r] : k === 'x' ? c.hi : c[k]);

export default function Portfolio() {
  // Names start A→Z, figures start with the highest
  const [sort, setSort] = useState<{ key: SortKey; asc: boolean }>({ key: 'h', asc: false });
  const [selected, setSelected] = useState(largest.n);
  const company = PF.find((c) => c.n === selected)!;

  const rows = [...PF].sort((a, b) => {
    const va = sortValue(a, sort.key), vb = sortValue(b, sort.key);
    return (va < vb ? -1 : va > vb ? 1 : 0) * (sort.asc ? 1 : -1);
  });

  const onRowKey = (e: React.KeyboardEvent<HTMLTableRowElement>, name: string) => {
    const row = e.currentTarget;
    if (e.key === 'Enter' || e.key === ' ') setSelected(name);
    else if (e.key === 'ArrowDown') (row.nextElementSibling as HTMLElement | null)?.focus();
    else if (e.key === 'ArrowUp') (row.previousElementSibling as HTMLElement | null)?.focus();
    else return;
    e.preventDefault();
  };

  return (
    <section className="chap" id="portfolio" aria-labelledby="h-pc" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal className="lbl"><b>05</b>Portfolio intelligence</Reveal>
        <Reveal as="h2" id="h-pc">From portfolio view to company drill-down.</Reveal>
        <Reveal as="p" className="lead">Sort the portfolio by health, risk, exposure or data coverage, then select a company to see the organizational drivers behind its position.</Reveal>
        <Reveal className="pc">
          <div className="pc-top">
            {SUMMARY.map(([label, value, note]) => <div key={label}><small>{label}</small><strong>{value}</strong><em>{note}</em></div>)}
          </div>
          <div className="pc-body">
            <div className="pc-tbl">
              <table>
                <caption className="sr-only">Synthetic portfolio companies. Select a row for details.</caption>
                <thead>
                  <tr>
                    {COLS.map(([key, label]) => {
                      const on = sort.key === key;
                      return (
                        <th key={key} scope="col" aria-sort={on ? (sort.asc ? 'ascending' : 'descending') : undefined}>
                          <button type="button" onClick={() => setSort({ key, asc: on ? !sort.asc : key === 'n' })}>
                            {label}{on && (sort.asc ? ' ↑' : ' ↓')}
                          </button>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((c) => (
                    <tr key={c.n} tabIndex={0} aria-selected={c.n === selected} onClick={() => setSelected(c.n)} onKeyDown={(e) => onRowKey(e, c.n)}>
                      <td>{c.n}</td>
                      <td><span className="hb"><i style={{ width: `${c.h}%` }} /></span>{c.h}</td>
                      <td><span className={`rk ${BADGE[c.r]}`}>{c.r}</span></td>
                      <td className="mono" style={{ fontSize: 13 }}>{range(c)}</td>
                      <td className="cov">{c.cov}%</td>
                      <td className="cov">{c.fr}d</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="drill" aria-live="polite">
              <h4>{company.n}</h4>
              <div className="s">{company.s} · health {company.h} · {company.r.toLowerCase()} risk · {company.cov}% coverage</div>
              <div style={{ marginTop: 18 }}>
                {DIMS.map((d, i) => (
                  <div key={d} className="dim">
                    <span>{d}</span>
                    <span className="t"><i style={{ width: `${company.d[i]}%`, background: dimColor(company.d[i]) }} /></span>
                    <span className="v">{company.d[i]}</span>
                  </div>
                ))}
              </div>
              <div className="drv">
                <b style={{ fontWeight: 500 }}>Supporting organizational drivers</b>
                <ul style={{ paddingLeft: 18, margin: '8px 0 0' }}>{company.dr.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
          <div className="pc-foot">
            <span className="illus">Interactive demonstration · synthetic portfolio</span>
            <span>Portfolio health is weighted by data coverage, not a simple average. Exposure ranges are shown per company and are not added where risks overlap.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
