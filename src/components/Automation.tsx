import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const serviceLinks: { label: string; to: string }[] = [
  { label: 'AI agents', to: '/ai-agents' },
  { label: 'AI phone systems', to: '/ai-phone-systems' },
  { label: 'Business automation', to: '/business-automation' },
  { label: 'Websites & workflows', to: '/websites-workflows' },
  { label: 'Lead capture', to: '/lead-capture' },
  { label: 'AI-powered tools', to: '/ai-powered-tools' },
];

const problems = [
  { stat: '62%', label: 'of calls to small businesses go unanswered' },
  { stat: '40%', label: 'of leads never get a response' },
  { stat: '15h', label: 'lost every week to manual scheduling' },
];

export default function Automation() {
  return (
    <section id="automation" className="relative bg-keo-deep grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="mb-14 md:mb-20 max-w-4xl">
          <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
            AI Automation
          </p>
          <h2 className="reveal reveal-delay-1 font-display text-5xl md:text-7xl lg:text-8xl text-keo-white leading-[1.05]">
            Every call answered<span className="text-keo-amber">.</span>
            <br />
            Every appointment booked<span className="text-keo-amber">.</span>
            <br />
            Every hour given back<span className="text-keo-amber">.</span>
          </h2>
          <p className="reveal reveal-delay-2 text-lg md:text-xl text-keo-light leading-relaxed font-light mt-8 max-w-2xl">
            Most businesses lose revenue every day to missed calls, empty
            calendars, and hours spent on work that should be automated. I
            build the systems that fix that.
          </p>
        </div>

        {/* Problem stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {problems.map((p, i) => (
            <div
              key={p.label}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} border-t border-keo-border pt-6 transition-all duration-300 hover:border-keo-amber hover:-translate-y-1`}
            >
              <p className="font-display text-5xl md:text-6xl text-keo-amber mb-3 transition-all duration-300 hover:text-keo-white">
                {p.stat}
              </p>
              <p className="text-sm text-keo-mid leading-relaxed font-light">
                {p.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatIBuild() {
  return (
    <section className="relative bg-keo-deep grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* What I build */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 reveal-left">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="/images/image4.jpeg"
                alt="AI work at night"
                className="w-full h-full object-cover scale-x-[-1]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-keo-black/50 to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-dim mb-4">
              What I Build
            </p>
            <h3 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl lg:text-6xl text-keo-white mb-6">
              AI systems for modern businesses
            </h3>
            <p className="reveal reveal-delay-2 text-base md:text-lg text-keo-mid leading-relaxed font-light mb-8 max-w-md">
              AI agents and automation that answer every call, book every
              appointment, capture every lead, and give the owner their time
              back.
            </p>
            <ul className="reveal reveal-delay-3 space-y-3 max-w-md">
              {serviceLinks.map((item) => (
                <li
                  key={item.label}
                  className="group flex items-center gap-3 text-sm text-keo-mid font-light border-b border-keo-border pb-3 transition-colors duration-300 hover:border-keo-amber"
                >
                  <span className="text-keo-amber">—</span>
                  <Link
                    to={item.to}
                    className="flex-1 text-keo-mid group-hover:text-keo-white transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                  <ArrowUpRight
                    size={14}
                    className="text-keo-dim opacity-0 group-hover:opacity-100 group-hover:text-keo-amber transition-all duration-300"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
