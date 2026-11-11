import Page from '@/components/Page';
import Hero from '@/components/Hero';
import Automation, { WhatIBuild } from '@/components/Automation';
import MissedCallSystem from '@/components/MissedCallSystem';
import HowItWorks from '@/components/HowItWorks';
import Quote from '@/components/Quote';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <Page>
      <Hero />
      <Automation />
      <MissedCallSystem />
      <HowItWorks />
      <WhatIBuild />
      <Quote />
      <Contact />
    </Page>
  );
}
