import React from 'react';
import Reveal from '../ui/Reveal';
import Statement from '../ui/Statement';
import QuarterTimeline from '../ui/QuarterTimeline';

const STATEMENT = 'Financial results reveal outcomes. Execution Intelligence reveals the conditions behind them.';

export default function Problem() {
  return (
    <section className="chap" id="problem" aria-labelledby="h-prob">
      <div className="wrap">
        <Reveal className="lbl"><b>01</b>The problem</Reveal>
        <h2 className="sr-only" id="h-prob">{STATEMENT}</h2>
        <Statement text={STATEMENT} />
        <Reveal as="p" className="lead">Financial reporting remains essential. But it records what has already happened. The conditions that shape the next quarters, from leadership decisions to workforce stability, sit inside the organization, where reporting rarely looks.</Reveal>
        <Reveal className="tl"><QuarterTimeline /></Reveal>
      </div>
    </section>
  );
}
