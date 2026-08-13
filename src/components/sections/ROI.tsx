import React from 'react';
import Reveal from '../ui/Reveal';

const cards = [
  {
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8.5" stroke="#1F4DDB" strokeWidth="1.5"/><path d="M7 11l3 3 5-5" stroke="#1F4DDB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    h: 'Find risk earlier',
    p: 'Detect decision delays, ownership gaps, workforce instability, change fatigue, and execution slippage before they appear in financial results.',
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="12" width="3" height="7" rx="1" stroke="#1F4DDB" strokeWidth="1.5"/><rect x="9.5" y="8" width="3" height="11" rx="1" stroke="#1F4DDB" strokeWidth="1.5"/><rect x="16" y="4" width="3" height="15" rx="1" stroke="#1F4DDB" strokeWidth="1.5"/></svg>,
    h: 'Prioritize what matters',
    p: 'Translate scattered organizational signals into the top risks leadership should investigate first.',
  },
  {
    icon: <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 17V9l7-5 7 5v8" stroke="#1F4DDB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="8.5" y="12" width="5" height="5" rx="0.5" stroke="#1F4DDB" strokeWidth="1.5"/></svg>,
    h: 'Protect enterprise value',
    p: 'Estimate where friction may create financial exposure, margin pressure, missed milestones, or value-creation risk.',
  },
];

const flow = [
  { label: 'Signal', def: 'Measurable evidence from systems, workflows, assessments, operating rhythms, or leadership inputs.' },
  { label: 'Friction Pattern', def: 'Recurring organizational drag such as decision latency, unclear ownership, coordination breakdown, or change fatigue.' },
  { label: 'Execution Risk', def: 'The business activity, initiative, or operating priority most likely to be affected.' },
  { label: 'Potential Exposure', def: 'Estimated value at risk or operational impact range, connecting friction to financial stakes.', variant: 'amber' },
  { label: 'Recommended Action', def: 'What leadership should investigate or change first, ranked by potential impact.', variant: 'green' },
];

export default function ROI() {
  return (
    <section id="roi">
      <div className="wrap">
        <Reveal><div className="eyebrow"><span className="num">10</span><span className="ln" /><span className="lbl">ROI</span></div></Reveal>
        <Reveal><h2 className="head">The return comes from acting before the damage is visible.</h2></Reveal>
        <Reveal><p className="lead">Oprava helps leadership teams identify where organizational friction may be slowing execution, creating financial exposure, or putting value-creation plans at risk.</p></Reveal>

        <div className="roi-cards">
          {cards.map((c) => (
            <Reveal key={c.h}>
              <div className="roi-card">
                <div className="roi-ic">{c.icon}</div>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="roi-note">
            <div className="roi-note-icon" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/><path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg></div>
            <p>Oprava does not treat estimated exposure as a guaranteed loss. It gives leaders a structured way to identify where earlier action may prevent avoidable performance deterioration.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="roi-framework">
            <div className="roi-fw-head">
              <h3>How Oprava frames financial exposure</h3>
              <p>Oprava estimates exposure by connecting friction signals to the business outcomes they may influence. The goal is not to claim a guaranteed loss. The goal is to help leadership compare risks, prioritize investigation, and intervene earlier.</p>
            </div>
            <div className="roi-flow">
              {flow.map((f, i) => (
                <React.Fragment key={f.label}>
                  <div className={`roi-flow-step${f.variant ? ` roi-flow-step--${f.variant}` : ''}`}>
                    <div className="rfs-label">{f.label}</div>
                    <div className="rfs-def">{f.def}</div>
                  </div>
                  {i < flow.length - 1 && (
                    <div className="roi-flow-arr" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
