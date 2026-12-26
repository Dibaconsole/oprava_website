import React from 'react';
import Arrow from '../ui/Arrow';
import DemoButton from '../ui/DemoButton';
import ParticleField from '../ui/ParticleField';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="h1">
      <ParticleField />
      <div className="wrap">
        <div className="eye">EXECUTION INTELLIGENCE</div>
        <h1 id="h1">Clarity Before Consequence.</h1>
        <p className="sub">See the organizational risks, strategic dependencies and operational friction that financial performance alone cannot reveal.</p>
        <div className="ctas">
          <a className="btn gold" href="#architecture">Explore the Platform <Arrow /></a>
          <DemoButton className="btn line">Request a Demo</DemoButton>
        </div>
      </div>
      <div className="cue"><i />Scroll</div>
      <div className="serve" aria-label="Built for">Private equity · Portfolio companies · Enterprises · Fund managers · Fund-of-funds · Institutional investors</div>
    </section>
  );
}
