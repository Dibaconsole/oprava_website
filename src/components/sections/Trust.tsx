import React from 'react';
import Reveal from '../ui/Reveal';

const PRINCIPLES = [
  ['Evidence with every finding', 'Each risk traces to the signals behind it, with the strength of that evidence stated.'],
  ['Observed, inferred, assumed', 'Analysis separates what the data shows, what it suggests and what is assumed. Correlation is never presented as cause.'],
  ['Exposure as a range', 'Financial impact is a modelled range with a time horizon and confidence level, never a guaranteed loss.'],
  ['Permissioned by design', 'Intelligence is aggregated only along authorized relationships between investors, managers and companies.'],
];

/** Set `verified` once a capability is confirmed in production: its "pending" tag disappears. */
const CAPABILITIES: { group: string; items: { name: string; verified?: boolean }[] }[] = [
  { group: 'Organizational health', items: [{ name: 'Organizational Health Intelligence' }, { name: 'Leadership Effectiveness' }, { name: 'Strategy Execution' }, { name: 'Culture Alignment' }, { name: 'Workforce Stability' }, { name: 'Change Readiness' }] },
  { group: 'Risk and impact', items: [{ name: 'Execution Risk Intelligence' }, { name: 'Financial Impact Intelligence' }, { name: 'Decision and Intervention Intelligence' }] },
  { group: 'Portfolio and reporting', items: [{ name: 'Portfolio Intelligence' }, { name: 'Fund Manager Intelligence' }, { name: 'Benchmarking' }, { name: 'Executive Intelligence Reporting' }] },
];

export default function Trust() {
  return (
    <section className="chap" id="trust" aria-labelledby="h-trust" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal className="lbl"><b>08</b>Trust and evidence</Reveal>
        <Reveal as="h2" id="h-trust">Confidence is earned in the method.</Reveal>
        <Reveal as="p" className="lead">Customer stories, outcomes and security attestations appear here once verified and approved. Until then, this is how the work is held to account.</Reveal>
        <Reveal className="prin">
          {PRINCIPLES.map(([title, text]) => <div key={title}><b>{title}</b><p>{text}</p></div>)}
        </Reveal>
        <Reveal className="caps-h"><h3>Capabilities</h3><p>Each capability stays marked as pending until it is verified in production.</p></Reveal>
        <Reveal className="caps">
          {CAPABILITIES.map(({ group, items }) => (
            <div key={group} className="cg">
              <h4>{group}</h4>
              <ul>{items.map(({ name, verified }) => <li key={name}><span>{name}</span>{!verified && <em>Pending verification</em>}</li>)}</ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
