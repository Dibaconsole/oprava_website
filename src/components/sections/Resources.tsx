import React from 'react';
import Reveal from '../ui/Reveal';

const readMoreArrow = (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

const articles = [
  {
    tag: 'Concept',
    href: '/resources/what-is-execution-friction',
    title: 'What is execution friction?',
    desc: 'Execution friction is the hidden organizational drag that slows strategy, creates handoff failures, and delays results before it appears in financial reporting.',
  },
  {
    tag: 'Analysis',
    href: '/resources/why-financial-dashboards-identify-problems-too-late',
    title: 'Why financial dashboards identify execution problems too late',
    desc: 'Financial reporting shows outcomes. Oprava focuses on the organizational conditions that create those outcomes before the damage appears.',
  },
  {
    tag: 'Private Equity',
    href: '/resources/pe-portfolio-execution-risk',
    title: 'How PE operating partners can see portfolio execution risk earlier',
    desc: 'Private equity value creation depends on early visibility into leadership alignment, operating cadence, transformation risk, and organizational health.',
  },
];

export default function Resources() {
  return (
    <section id="resources">
      <div className="wrap">
        <Reveal><div className="eyebrow"><span className="num">12</span><span className="ln" /><span className="lbl">Resources</span></div></Reveal>
        <Reveal><h2 className="head">Learn how execution friction becomes financial risk.</h2></Reveal>

        <div className="res-grid">
          {articles.map((a) => (
            <Reveal key={a.href}>
              <article className="res-card">
                <div className="res-tag">{a.tag}</div>
                <h3><a href={a.href}>{a.title}</a></h3>
                <p>{a.desc}</p>
                <a href={a.href} className="res-link">Read more {readMoreArrow}</a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
