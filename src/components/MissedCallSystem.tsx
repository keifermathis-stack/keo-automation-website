import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import MissedCallChat from '@/components/MissedCallChat';

export default function MissedCallSystem() {
  return (
    <section className="relative bg-keo-surface py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="mb-12 md:mb-16 max-w-4xl">
          <p className="text-[11px] tracking-widest3 uppercase text-keo-accent mb-6">
            The Missed-Call System
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-keo-ink leading-[1.05]">
            When you miss a call, we text back in{' '}
            <span className="text-keo-accent">under a minute.</span>
          </h2>
          <p className="text-base md:text-lg text-keo-body leading-relaxed font-light mt-8 max-w-2xl">
            Your techs are on jobs. The phone rings. Nobody picks up — and that
            customer calls the next plumber on Google. This system catches them
            before they do.
          </p>
        </div>

        <MissedCallChat />

        {/* Who it's for */}
        <div className="text-center mb-10">
          <p className="text-sm md:text-base text-keo-body font-light">
            Built for{' '}
            <span className="text-keo-accent">plumbing, HVAC, and home-service shops.</span>
          </p>
        </div>

        <div className="mb-6 text-center">
          <Link to="/missed-call-text-back" className="text-sm text-keo-accent hover:underline">
            See the full system →
          </Link>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-keo-accent text-white px-8 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-accent-hover transition-colors"
          >
            Book a free call
            <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
