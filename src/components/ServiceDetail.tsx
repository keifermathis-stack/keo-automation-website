import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from 'lucide-react';
import Page from '@/components/Page';
import Contact from '@/components/Contact';
import type { Service } from '@/data/services';

export default function ServiceDetail({ service }: { service: Service }) {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Page>
      {/* Hero */}
      <section className="relative bg-keo-surface pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-[10px] tracking-widest2 uppercase text-keo-accent hover:underline transition-colors mb-10"
          >
            <span className="grid place-items-center w-8 h-8 rounded-full border border-keo-border text-keo-accent transition-colors group-hover:border-keo-accent">
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
            </span>
            Back to Home
          </Link>

          <p className="text-[11px] tracking-widest3 uppercase text-keo-accent mb-6">
            {service.tagline}
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-keo-ink leading-[1.05] max-w-4xl">
            {service.headline}
            <span className="text-keo-accent">.</span>
          </h1>
          <p className="text-lg md:text-xl text-keo-body leading-relaxed font-light mt-8 max-w-2xl">
            {service.intro}
          </p>
        </div>
      </section>

      {/* What this includes */}
      <section className="relative bg-keo-subtle py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <p className="text-[11px] tracking-widest3 uppercase text-keo-secondary mb-4">
            What this includes
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-keo-ink mb-12 md:mb-16 max-w-3xl">
            Built to do the work, not just look like it
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-4xl">
            {service.bullets.map((bullet) => (
              <div
                key={bullet}
                className="flex items-start gap-4 border-t border-keo-border pt-5"
              >
                <span className="text-keo-accent font-display text-xl leading-none mt-0.5">
                  —
                </span>
                <p className="text-base text-keo-body leading-relaxed font-light">
                  {bullet}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing line */}
      <section className="relative bg-keo-surface py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
          <blockquote className="font-display text-3xl md:text-5xl lg:text-6xl text-keo-ink leading-[1.15] max-w-4xl mx-auto">
            {service.closing}
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-keo-surface pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex flex-col items-center text-center">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-3 bg-keo-accent text-white px-7 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-accent-hover transition-colors"
            >
              Book a free call
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <Contact />
    </Page>
  );
}
