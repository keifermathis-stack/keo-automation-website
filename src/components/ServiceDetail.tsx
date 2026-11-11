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
      <section className="relative bg-keo-black grain pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-[10px] tracking-widest2 uppercase text-keo-dim hover:text-keo-amber transition-colors mb-10"
          >
            <span className="grid place-items-center w-8 h-8 rounded-full border border-keo-border text-keo-amber transition-all duration-300 group-hover:border-keo-amber group-hover:-translate-x-1">
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
            </span>
            Back to Home
          </Link>

          <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
            {service.tagline}
          </p>
          <h1 className="reveal reveal-delay-1 font-display text-5xl md:text-7xl lg:text-8xl text-keo-white leading-[1.05] max-w-4xl">
            {service.headline}
            <span className="text-keo-amber">.</span>
          </h1>
          <p className="reveal reveal-delay-2 text-lg md:text-xl text-keo-mid leading-relaxed font-light mt-8 max-w-2xl">
            {service.intro}
          </p>
        </div>
      </section>

      {/* What this includes */}
      <section className="relative bg-keo-deep grain py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-dim mb-4">
            What this includes
          </p>
          <h2 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl lg:text-6xl text-keo-white mb-12 md:mb-16 max-w-3xl">
            Built to do the work, not just look like it
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-4xl">
            {service.bullets.map((bullet, i) => (
              <div
                key={bullet}
                className={`reveal reveal-delay-${Math.min(i + 1, 4)} flex items-start gap-4 border-t border-keo-border pt-5 transition-all duration-300 hover:border-keo-amber hover:-translate-y-0.5`}
              >
                <span className="text-keo-amber font-display text-xl leading-none mt-0.5">
                  —
                </span>
                <p className="text-base text-keo-light leading-relaxed font-light">
                  {bullet}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing line */}
      <section className="relative bg-keo-black grain py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
          <blockquote className="reveal reveal-delay-1 font-display text-3xl md:text-5xl lg:text-6xl text-keo-white leading-[1.15] max-w-4xl mx-auto">
            {service.closing}
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-keo-black grain pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex flex-col items-center text-center">
            <button
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 bg-keo-amber text-keo-black px-7 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-white transition-colors"
            >
              Book a free call
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <Contact />
    </Page>
  );
}
