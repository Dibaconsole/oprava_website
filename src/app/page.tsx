import Nav from '@/src/components/layout/Nav';
import Footer from '@/src/components/layout/Footer';
import DemoProvider from '@/src/components/layout/DemoProvider';
import ScrollProgress from '@/src/components/layout/ScrollProgress';
import Hero from '@/src/components/sections/Hero';
import Problem from '@/src/components/sections/Problem';
import Architecture from '@/src/components/sections/Architecture';
import Ontology from '@/src/components/sections/Ontology';
import Segments from '@/src/components/sections/Segments';
import Portfolio from '@/src/components/sections/Portfolio';
import FinancialImpact from '@/src/components/sections/FinancialImpact';
import Memo from '@/src/components/sections/Memo';
import Trust from '@/src/components/sections/Trust';
import Closing from '@/src/components/sections/Closing';
import { STAGING } from '@/src/lib/site';

export default function Home() {
  return (
    <DemoProvider>
      <ScrollProgress />
      <Nav />
      <main id="top">
        <Hero />
        <Problem />
        <Architecture />
        <Ontology />
        <Segments />
        <Portfolio />
        <FinancialImpact />
        <Memo />
        <Trust />
        <Closing />
      </main>
      <Footer />
      {STAGING && (
        <div className="stage" role="note">
          Staging preview · illustrative data · capability claims pending verification · not for publication
        </div>
      )}
    </DemoProvider>
  );
}
