'use client';
import Reveal from '../ui/Reveal';
import { useContact } from '../layout/ContactProvider';

export default function CTA() {
  const { openContact } = useContact();

  return (
    <section id="cta">
      <div className="wrap">
        <Reveal><h2>See execution friction before it becomes financial damage.</h2></Reveal>
        <Reveal><p>Oprava helps CEOs, PE operating partners, and leadership teams detect hidden execution friction, estimate financial exposure, and prioritize action before value leaks away.</p></Reveal>
        <Reveal>
          <div className="cta-btns">
            <button className="btn btn-primary" style={{ padding: '15px 30px', fontSize: '15px' }} onClick={() => openContact()}>
              Run a 30-Day Diagnostic
              <svg className="arr" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              className="btn btn-ghost-d"
              style={{ padding: '15px 26px', fontSize: '15px' }}
              onClick={() => openContact()}
            >
              Contact the Team
            </button>
          </div>
        </Reveal>
        <div className="cta-line" />
        <div className="cta-tag">You can&apos;t optimize what you cannot see</div>
      </div>
    </section>
  );
}
