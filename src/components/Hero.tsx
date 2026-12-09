import { ArrowDown } from 'lucide-react';
import ServiceButtons from './ServiceButtons';

export default function Hero() {
  return (
    <section id="home" className="bg-keo-surface border-b border-keo-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-36 pb-20 md:pt-48 md:pb-32">
        <p className="mb-6 text-xs font-medium uppercase tracking-widest2 text-keo-accent">
          Keo Automation
        </p>
        <h1 className="max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-keo-ink sm:text-6xl lg:text-8xl">
          Software and AI automation for businesses.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-keo-body md:text-lg">
          Keo Automation builds websites, web apps, mobile apps, and AI automation for businesses that live on the phone. Pick the kind of work you need and see what it looks like.
        </p>
        <div className="mt-8">
          <ServiceButtons />
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-keo-accent px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-white transition-colors hover:bg-keo-accent-hover"
          >
            Book a free call
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center border border-keo-accent px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-keo-accent transition-colors hover:bg-keo-subtle"
          >
            See what we build
          </a>
        </div>
      </div>
    </section>
  );
}
