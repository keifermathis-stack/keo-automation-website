import Page from '@/components/Page';
import Hero from '@/components/Hero';
import Automation, { ProofStrip, WhatIBuild } from '@/components/Automation';
import MissedCallSystem from '@/components/MissedCallSystem';
import HowItWorks from '@/components/HowItWorks';
import Quote from '@/components/Quote';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <Page>
      <Hero />
      <ProofStrip />
      <Automation />
      <MissedCallSystem />
      <HowItWorks />
      <WhatIBuild />
      <Quote />
      <About />
      <Contact />
    </Page>
  );
}
