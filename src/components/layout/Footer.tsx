import Image from 'next/image';
import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              <Image
                src="/assets/images/oprava_white_logo.png"
                alt="Oprava"
                width={120}
                height={40}
                className="logo-icon"
              />
              <span className="foot-brand-name">Oprava</span>
            </div>
            <p className="foot-desc">Organizational Performance Intelligence. Execution friction, made visible.</p>
          </div>
          <div className="foot-col">
            <h5>Platform</h5>
            <a href="#solution">How It Works</a>
            <a href="#product">Product</a>
            <a href="#ontology">Architecture</a>
            <a href="#comparison">Why Oprava</a>
            <a href="/organizational-health-ontology">Org Health Ontology</a>
          </div>
          <div className="foot-col">
            <h5>Solutions</h5>
            <a href="#usecases">Use Cases</a>
            <a href="#pe">For PE</a>
            <a href="#pilot">Diagnostic</a>
            <a href="/execution-friction-diagnostic">Friction Diagnostic</a>
            <a href="/private-equity">PE Overview</a>
          </div>
          <div className="foot-col">
            <h5>Pricing &amp; ROI</h5>
            <a href="#roi">ROI Framework</a>
            {/* <a href="#pricing">Pricing</a> */}
            <a href="#resources">Resources</a>
            <a href="mailto:hello@oprava.com">Contact</a>
          </div>
        </div>
        <div className="foot-bot">
          <span className="foot-tag">You can&apos;t optimize what you cannot see</span>
          <span className="foot-copy">© 2026 Oprava · All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
