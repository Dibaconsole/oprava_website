import React from 'react';
import Reveal from '../ui/Reveal';
import OntologyExplorer from '../ui/OntologyExplorer';

export default function Ontology() {
  return (
    <section className="chap" id="ontology" aria-labelledby="h-onto">
      <div className="wrap">
        <Reveal className="lbl"><b>03</b>The ontology</Reveal>
        <Reveal as="h2" id="h-onto">Organizations are systems, not spreadsheets.</Reveal>
        <Reveal as="p" className="lead">Oprava models how people, objectives, initiatives and signals depend on one another. Select any entity to inspect it, or trace how a single signal becomes financial exposure.</Reveal>
        <Reveal className="onto"><OntologyExplorer /></Reveal>
      </div>
    </section>
  );
}
