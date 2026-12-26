'use client';
import React, { useState } from 'react';

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

function Slider({ id, label, value, max, onChange }: { id: string; label: string; value: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label} <output>{value}%</output></label>
      <input type="range" id={id} min={0} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export default function ExposureCalculator() {
  const [input, setInput] = useState('5000000');
  const [probability, setProbability] = useState(40);
  const [magnitude, setMagnitude] = useState(30);
  const [mitigation, setMitigation] = useState(50);
  const [months, setMonths] = useState('12');

  const value = Math.max(0, Number(input) || 0);
  const p = probability / 100, m = magnitude / 100;
  const base = value * p * m;
  const downside = value * Math.min(1, p + 0.2) * Math.min(1, m + 0.15);
  const mitigated = base * (1 - mitigation / 100);
  const pct = (n: number) => `${((n / Math.max(downside, 1)) * 100).toFixed(1)}%`;

  return (
    <>
      <form onSubmit={(e) => e.preventDefault()}>
        <span className="illus" style={{ marginBottom: 24 }}>Educational example · illustrative inputs</span>
        <div className="field">
          <label htmlFor="cv">Initiative value <output>{usd(value)}</output></label>
          <input type="number" id="cv" min={0} step={100000} inputMode="numeric" value={input} onChange={(e) => setInput(e.target.value)} />
        </div>
        <Slider id="cp" label="Probability of shortfall" value={probability} max={100} onChange={setProbability} />
        <Slider id="cm" label="Shortfall magnitude" value={magnitude} max={100} onChange={setMagnitude} />
        <Slider id="cx" label="Mitigation effectiveness" value={mitigation} max={90} onChange={setMitigation} />
        <div className="field">
          <label htmlFor="ch">Time horizon</label>
          <select id="ch" value={months} onChange={(e) => setMonths(e.target.value)}>
            <option value="6">6 months</option>
            <option value="12">12 months</option>
            <option value="24">24 months</option>
          </select>
        </div>
      </form>
      <div className="out">
        <div className="big">{usd(base)}</div>
        <small>Illustrative expected exposure, base scenario</small>
        <div className="range" aria-hidden="true">
          <div className="rail" />
          <div className="band" style={{ left: pct(mitigated), width: `calc(${pct(downside)} - ${pct(mitigated)})` }} />
          <div className="mk" style={{ left: pct(mitigated) }}><span>Mitigated</span></div>
          <div className="mk" style={{ left: pct(base) }}><span>Base</span></div>
          <div className="mk" style={{ left: `calc(${pct(downside)} - 2px)` }}><span>Downside</span></div>
        </div>
        <div className="scen">
          <div><small>Mitigated</small><strong>{usd(mitigated)}</strong></div>
          <div><small>Base</small><strong>{usd(base)}</strong></div>
          <div><small>Downside</small><strong>{usd(downside)}</strong></div>
        </div>
        <div className="formula">
          exposure = value × probability × magnitude<br />
          {usd(value)} × {probability}% × {magnitude}% = <span style={{ color: 'var(--ivory)' }}>{usd(base)}</span> over {months} months
        </div>
        <details className="m">
          <summary>Assumptions and limitations</summary>
          <ul>
            <li>A simplified expected-value illustration, not Oprava&apos;s proprietary production methodology.</li>
            <li>Downside adds 20 points to probability and 15 to magnitude, capped at 100%. Mitigated applies the mitigation effectiveness to the base.</li>
            <li>Exposure is a modelled estimate, not a forecast loss. Overlapping risks should not be added together. Not an investment valuation.</li>
          </ul>
        </details>
      </div>
    </>
  );
}
