import React from 'react';
import ExposureCalculator from '../ui/ExposureCalculator';
import Reveal from '../ui/Reveal';

export default function FinancialImpact() {
  return (
    <section className="chap" id="impact" aria-labelledby="h-imp" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <Reveal className="lbl"><b>06</b>Financial impact</Reveal>
        <Reveal as="h2" id="h-imp">Understand the business consequences of execution risk.</Reveal>
        <Reveal className="calc"><ExposureCalculator /></Reveal>
      </div>
    </section>
  );
}
