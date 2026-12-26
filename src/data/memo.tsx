import React from 'react';

const Pill = ({ tone, children }: { tone: 'hi' | 'md' | 'lo'; children: React.ReactNode }) => (
  <span className={`pill ${tone}`}>{children}</span>
);

export const MEMO: { title: string; body: React.ReactNode }[] = [
  {
    title: 'Executive summary',
    body: (
      <>
        <div className="msec kpis" role="list" aria-label="Headline metrics">
        <div className="kpi" role="listitem">
        <small>Estimated EBITDA at risk</small>
        <b className="neg">$1.5M</b>
        <p>Range $1.1M – $1.9M (low / high)</p>
        <p className="neg"><span aria-hidden="true">▲</span> $0.3M vs. prior quarter</p>
        <p className="q">12-month forward · net of overlap · medium confidence</p>
        </div>
        <div className="kpi" role="listitem">
        <small>Execution risk score</small>
        <b className="neg">64<i>/100</i></b>
        <p>Higher = greater risk · <span aria-hidden="true">▲</span> 8 pts vs. prior quarter</p>
        <p className="q">Above the attention threshold of 55</p>
        </div>
        <div className="kpi" role="listitem">
        <small>Organizational health score</small>
        <b>58<i>/100</i></b>
        <p>Higher = healthier · <span aria-hidden="true">▼</span> 4 pts vs. prior quarter</p>
        <p className="q">Five dimensions · 85% data coverage</p>
        </div>
        <div className="kpi" role="listitem">
        <small>Potential value protection</small>
        <b className="pos">$1.2M</b>
        <p>Estimated, if the three recommended interventions succeed</p>
        <p className="q">Not EBITDA at risk. Not a realized benefit.</p>
        </div>
        </div>
        <details className="kdef">
        <summary>How these are calculated</summary>
        <ul>
        <li><b>EBITDA at risk:</b> midpoint of modelled 12-month exposure ranges, with overlapping risks counted once.</li>
        <li><b>Execution risk score:</b> 0–100 composite of risk severity, evidence strength and time to impact. The demo threshold of 55 is configurable.</li>
        <li><b>Organizational health score:</b> 0–100, weighted across Leadership Effectiveness, Strategy Execution, Culture Alignment, Workforce Stability and Change Readiness.</li>
        <li><b>Value protection:</b> exposure the interventions are expected to avoid if delivered on time. Excludes rejected or deferred actions.</li>
        <li>Illustrative definitions for this demonstration, pending verification against the production methodology.</li>
        </ul>
        </details>
        <div className="msec">
        <h5>Bottom line</h5>
        <p className="bl">Execution risk to the margin improvement program is <b>elevated</b>. Two of four initiatives depend on a stretched operations leadership layer, and pricing decision ownership is unclear. Estimated exposure is <b>$1.1M to $1.9M of EBITDA over 12 months</b>, at medium confidence. Three interventions in the next 30 days address most of it.</p>
        </div>
      </>
    ),
  },
  {
    title: 'Priority risks',
    body: (
      <>
        <div className="msec">
        <h5>Priority execution risks</h5>
        <table className="mt">
        <thead>
        <tr>
        <th>Risk</th><th>Severity</th><th>Objective affected</th></tr>
        </thead>
        <tbody>
        <tr>
        <td>Pricing decisions escalate to the CEO</td><td><Pill tone="hi">Elevated</Pill></td><td>Pricing reset</td></tr>
        <tr>
        <td>No single owner for ERP consolidation</td><td><Pill tone="hi">Elevated</Pill></td><td>Cost-to-serve reduction</td></tr>
        <tr>
        <td>Operations leadership roles interim</td><td><Pill tone="md">Moderate</Pill></td><td>Both programs</td></tr>
        </tbody>
        </table>
        </div>
      </>
    ),
  },
  {
    title: 'Supporting evidence',
    body: (
      <>
        <div className="msec">
        <h5>Supporting evidence</h5>
        <table className="mt">
        <thead>
        <tr>
        <th>Signal</th><th>Source</th><th>Basis</th></tr>
        </thead>
        <tbody>
        <tr>
        <td>11 of 14 pricing exceptions escalated; median approval 9 days</td><td>Workflow records</td><td>Observed</td></tr>
        <tr>
        <td>Three executives named as ERP owner; 4 of 9 milestones late</td><td>Initiative tracker</td><td>Observed</td></tr>
        <tr>
        <td>2 of 6 operations leadership roles interim</td><td>HRIS</td><td>Observed</td></tr>
        <tr>
        <td>Late milestones driven by unclear ownership</td><td>Analysis</td><td>Inferred</td></tr>
        </tbody>
        </table>
        </div>
      </>
    ),
  },
  {
    title: 'Financial exposure',
    body: (
      <>
        <div className="msec">
        <h5>Estimated financial exposure</h5>
        <table className="mt">
        <thead>
        <tr>
        <th>Driver</th><th>Range, 12 months</th><th>Confidence</th></tr>
        </thead>
        <tbody>
        <tr>
        <td>Pricing reset delay</td><td>$0.6M to $1.0M</td><td>Medium</td></tr>
        <tr>
        <td>Cost-to-serve slippage</td><td>$0.5M to $0.9M</td><td>Low to medium</td></tr>
        <tr>
        <td>Leadership capacity</td><td>Not estimated</td><td>Insufficient data</td></tr>
        </tbody>
        </table>
        <p style={{ marginTop: '12px', fontSize: '14px', color: '#4B5563' }}>Modelled estimates, not realized losses. Overlapping risks are not double-counted.</p>
        </div>
      </>
    ),
  },
  {
    title: 'Interventions',
    body: (
      <>
        <div className="msec">
        <h5>Recommended interventions</h5>
        <table className="mt">
        <thead>
        <tr>
        <th>Intervention</th><th>Responsible</th><th>By</th></tr>
        </thead>
        <tbody>
        <tr>
        <td>Delegate pricing approvals below a threshold</td><td>CEO, Commercial</td><td>Day 30</td></tr>
        <tr>
        <td>Name one accountable ERP owner</td><td>CEO, COO</td><td>Day 30</td></tr>
        <tr>
        <td>Fill or cover interim operations roles</td><td>CHRO</td><td>Day 60</td></tr>
        </tbody>
        </table>
        </div>
      </>
    ),
  },
  {
    title: 'Monitoring',
    body: (
      <>
        <div className="msec">
        <h5>Monitoring indicators</h5>
        <table className="mt">
        <thead>
        <tr>
        <th>Indicator</th><th>Current</th><th>Target</th></tr>
        </thead>
        <tbody>
        <tr>
        <td>Median pricing approval time</td><td>9 days</td><td>3 days</td></tr>
        <tr>
        <td>Milestones delivered on time</td><td>5 of 9</td><td>8 of 9</td></tr>
        <tr>
        <td>Interim leadership roles</td><td>2</td><td>0</td></tr>
        </tbody>
        </table>
        </div>
      </>
    ),
  },
  {
    title: 'Confidence and limits',
    body: (
      <>
        <div className="msec">
        <h5>Confidence and limitations</h5>
        <p>Change Readiness rests on partial input (4 of 9 leaders). No cost-overrun data was available for the ERP program, so its range is wide. Workforce Stability shows no material risk, which is reported as a finding.</p>
        </div>
      </>
    ),
  },
];
