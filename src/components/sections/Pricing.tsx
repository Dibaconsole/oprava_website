'use client';
import React from 'react';
import Reveal from '../ui/Reveal';
import { useContact } from '../layout/ContactProvider';

const arrow = (
  <svg className="arr" width="13" height="13" viewBox="0 0 14 14" fill="none"><path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

type PlanCta = { label: string; className: string; href?: string; contact?: boolean };

const plans: {
  label: string;
  title: string;
  price: string;
  priceSuffix?: string;
  entry: string;
  desc: string;
  list: string[];
  cta: PlanCta;
  featured?: boolean;
  custom?: boolean;
}[] = [
  {
    label: 'First engagement',
    title: 'Paid Pilot / Execution Friction Diagnostic',
    price: '$20K–$60K',
    priceSuffix: '+',
    entry: 'Entry point: $20K+',
    desc: 'A focused pilot or diagnostic engagement for one company, function, transformation effort, or value-creation priority.',
    list: [
      'Operating context mapping',
      'Signal inventory and friction assessment',
      'Organizational Health assessment',
      'Top 3–5 execution risks',
      'Estimated financial exposure / value-at-risk range',
      'Executive readout',
      'Recommended action priorities',
      'Pilot-to-platform expansion recommendation',
    ],
    cta: { href: '#pilot', label: 'Start with a Diagnostic', className: 'btn btn-primary pc-cta' },
  },
  {
    label: 'Post-pilot platform',
    title: 'Annual Executive Intelligence Subscription',
    price: '$120K–$250K',
    priceSuffix: '+',
    entry: 'Per company / year',
    desc: 'Ongoing Executive Intelligence for one company after the pilot proves value.',
    list: [
      'Recurring Organizational Health Score',
      'Executive dashboard',
      'Execution-risk monitoring',
      'Intervention tracking',
      'Monthly or quarterly operating reviews',
      'Leadership and operating cadence insights',
      'Ongoing recommendations',
    ],
    cta: { contact: true, label: 'Discuss Annual Platform Fit', className: 'btn btn-primary pc-cta' },
    featured: true,
  },
  {
    label: 'Portfolio scale',
    title: 'Portfolio-Scaled Deployment',
    price: '$60K–$150K',
    priceSuffix: '+',
    entry: 'Per portfolio company / year',
    desc: 'Scaled deployment for private equity firms that want execution-risk visibility across multiple portfolio companies.',
    list: [
      'Portfolio company comparison',
      'Execution-risk visibility across companies',
      'Value-creation plan monitoring',
      'Operating partner reporting',
      'Cross-company risk patterns',
      'Portfolio-level prioritization',
    ],
    cta: { contact: true, label: 'Explore Portfolio Deployment', className: 'btn btn-ghost pc-cta' },
  },
  {
    label: 'Intelligence layer',
    title: 'Custom Benchmark Intelligence',
    price: 'Custom',
    entry: 'Scoped to your requirements',
    desc: 'Custom benchmark intelligence for firms that want deeper comparative insight across diagnostics, companies, interventions, and execution patterns over time.',
    list: [
      'Proprietary benchmark development',
      'Portfolio comparison models',
      'Diagnostic history analysis',
      'Intervention pattern tracking',
      'Organizational health trend intelligence',
      'Custom executive reporting',
    ],
    cta: { contact: true, label: 'Discuss Benchmark Intelligence', className: 'btn btn-ghost pc-cta' },
    custom: true,
  },
];

export default function Pricing() {
  const { openContact } = useContact();

  return (
    <section id="pricing">
      <div className="wrap">
        <Reveal><div className="eyebrow"><span className="num">11</span><span className="ln" /><span className="lbl">Pricing</span></div></Reveal>
        <Reveal><h2 className="head">Start with a focused diagnostic. Expand when the value is clear.</h2></Reveal>
        <Reveal><p className="lead">Oprava begins with a defined pilot or diagnostic engagement that helps leadership identify hidden execution friction, quantify organizational risk, and prioritize action before committing to a broader platform rollout.</p></Reveal>

        <div className="pricing-grid">
          {plans.map((p) => (
            <Reveal key={p.title}>
              <div className={`pricing-card${p.featured ? ' pc-featured' : ''}`}>
                <div className="pc-label">{p.label}</div>
                <h3 className="pc-title">{p.title}</h3>
                <div className={`pc-price${p.custom ? ' pc-custom' : ''}`}>{p.price}{p.priceSuffix && <span>{p.priceSuffix}</span>}</div>
                <div className="pc-entry">{p.entry}</div>
                <p className="pc-desc">{p.desc}</p>
                <ul className="pc-list">
                  {p.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {p.cta.contact ? (
                  <button type="button" className={p.cta.className} onClick={() => openContact(p.cta.label)}>
                    {p.cta.label} {arrow}
                  </button>
                ) : (
                  <a href={p.cta.href} className={p.cta.className}>{p.cta.label} {arrow}</a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal><p className="pricing-disclaimer">Final pricing depends on scope, data availability, number of companies, diagnostic depth, reporting cadence, and benchmark requirements.</p></Reveal>
      </div>
    </section>
  );
}
