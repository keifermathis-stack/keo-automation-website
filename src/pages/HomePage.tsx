import Page from '@/components/Page';
import Hero from '@/components/Hero';
import ServiceButtons from '@/components/ServiceButtons';
import Quote from '@/components/Quote';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <Page>
      <Hero />
      <Quote />
      <About />
      <section id="services" aria-label="Services" className="scroll-mt-16 bg-keo-surface md:scroll-mt-20">
        <div id="automation" className="mx-auto max-w-[1400px] scroll-mt-16 px-6 py-10 md:scroll-mt-20 md:px-10">
          <ServiceButtons />
        </div>
      </section>
      <Contact />
    </Page>
  );
}
