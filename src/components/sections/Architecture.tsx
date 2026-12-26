import React from 'react';
import Reveal from '../ui/Reveal';
import ArchitectureStory from '../ui/ArchitectureStory';

export default function Architecture() {
  return (
    <section className="story" id="architecture" aria-labelledby="h-arch">
      <div className="wrap">
        <Reveal className="lbl"><b>02</b>The intelligence architecture</Reveal>
        <Reveal as="h2" id="h-arch" style={{ fontSize: 'clamp(38px,5.4vw,80px)', lineHeight: 1.02, marginTop: 28, maxWidth: '12em' }}>
          One connected view of organizational execution.
        </Reveal>
        <ArchitectureStory />
      </div>
    </section>
  );
}
