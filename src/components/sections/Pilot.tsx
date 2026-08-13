'use client';
import React from 'react';
import Reveal from '../ui/Reveal';
import { useContact } from '../layout/ContactProvider';

const steps = [
  { n: '01', label: 'Scope', p: 'Define the business unit, portfolio company, function, transformation effort, or operating priority.' },
  { n: '02', label: 'Map', p: 'Identify available signals across people, execution, process, systems, and change.' },
  { n: '03', label: 'Diagnose', p: 'Connect the signals into an organizational health and execution-risk view.' },
  { n: '04', label: 'Prioritize', p: 'Deliver top risks, estimated exposure, and recommended action priorities to leadership.' },
];

export default function Pilot() {
  const { openContact } = useContact();

  return (
    <section id="pilot">
      <div className="wrap">
        <Reveal><div className="eyebrow"><span className="num">13</span><span className="ln" /><span className="lbl">Get Started</span></div></Reveal>
        <Reveal><h2 className="head">Run a 30-Day Execution Friction Diagnostic.</h2></Reveal>
        <Reveal><p className="lead">Start with one focused scope. Oprava maps the operating context, captures friction signals, identifies the top risks, and delivers an executive-ready view of where to act first.</p></Reveal>

        <Reveal>
          <div className="pilot-steps">
            {steps.map((s, i) => (
              <React.Fragment key={s.n}>
                <div className="pilot-step">
                  <div className="ps-n">{s.n}</div>
                  <div className="ps-label">{s.label}</div>
                  <p>{s.p}</p>
                </div>
                {i < steps.length - 1 && <div className="ps-div" aria-hidden="true" />}
              </React.Fragment>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="pilot-foot2">
            <button type="button" className="btn btn-ink" onClick={() => openContact()}>
              Start a 30-Day Diagnostic
              <svg className="arr" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => openContact()}>
              Contact the Team
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
