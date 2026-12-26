import React from 'react';
import Arrow from '../ui/Arrow';
import DemoButton from '../ui/DemoButton';
import MarkOutline from '../ui/MarkOutline';
import Reveal from '../ui/Reveal';

export default function Closing() {
  return (
    <section className="close" aria-labelledby="h-close">
      <div className="wrap close-grid">
        <div className="close-copy">
          <Reveal className="lbl"><b>09</b>Next step</Reveal>
          <Reveal as="h2" id="h-close">See execution differently.</Reveal>
          <Reveal as="p">Discover how Oprava can help your organization understand execution risk, strengthen organizational performance and make more informed decisions.</Reveal>
          <Reveal className="ctas">
            <DemoButton>Request a Demo <Arrow /></DemoButton>
            <small>A demonstration tailored to your organization type.</small>
          </Reveal>
        </div>
        <MarkOutline />
      </div>
      <Reveal className="wrap paths">
        <a className="path" href="#architecture">
          <span className="pn">01</span><b>Explore the platform<Arrow size={16} /></b>
          <span>Follow signals through the ontology to intelligence, financial impact and action.</span>
        </a>
        <a className="path" href="#ontology">
          <span className="pn">02</span><b>Try the interactive explorer<Arrow size={16} /></b>
          <span>Trace how one signal becomes EBITDA exposure, using illustrative data.</span>
        </a>
        <DemoButton className="path" objective="Security review">
          <span className="pn">03</span><b>Security and governance<Arrow size={16} /></b>
          <span>Request security information for your review team.</span>
        </DemoButton>
      </Reveal>
    </section>
  );
}
