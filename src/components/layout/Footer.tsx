import React from 'react';
import { NAV } from '@/src/data/navigation';
import { STAGING } from '@/src/lib/site';
import Logo from '../ui/Logo';

/** [title, on-page anchor, planned route] */
const LEGAL = [
  ['Security', '#trust', '/security'],
  ['Privacy', '#top', '/privacy'],
  ['Terms', '#top', '/terms'],
  ['Accessibility', '#top', '/accessibility'],
];

const FooterLink = ({ title, href, planned }: { title: string; href: string; planned: string }) => (
  <a href={href} title={STAGING ? `Planned page: ${planned}` : undefined}>{title}</a>
);

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo style={{ width: 116, display: 'block' }} />
            <p style={{ marginTop: 18, maxWidth: 300 }}>
              The intelligence layer between strategic ambition and organizational execution.
            </p>
          </div>
          {NAV.map((g) => (
            <div key={g.k}>
              <h5>{g.k}</h5>
              {g.items.map(([title, , href, planned]) => <FooterLink key={title} {...{ title, href, planned }} />)}
              {g.k === 'Company' && LEGAL.map(([title, href, planned]) => <FooterLink key={title} {...{ title, href, planned }} />)}
            </div>
          ))}
        </div>
        <div className="fbot">
          <span>© 2026 Oprava. Execution Intelligence.</span>
          <span>Clarity Before Consequence.</span>
        </div>
      </div>
    </footer>
  );
}
