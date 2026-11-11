import { ArrowDown } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Book a free call',
    duration: '15 minutes',
    text: "We talk through your shop — how calls come in, where they get missed, and what a booked job is worth to you.",
  },
  {
    num: '02',
    title: 'We build your system',
    duration: 'A few days',
    text: "We set up the missed-call text-back on your number, tuned to your services and your booking flow.",
  },
  {
    num: '03',
    title: "You're live",
    duration: '',
    text: "Every missed call gets a text back in under a minute. You see every conversation, and the jobs land on your schedule.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-keo-black grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="mb-14 md:mb-20 max-w-4xl">
          <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
            How It Works
          </p>
          <h2 className="reveal reveal-delay-1 font-display text-4xl md:text-6xl lg:text-7xl text-keo-white leading-[1.05]">
            From first call to live in{' '}
            <span className="text-keo-amber">three steps.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} border-t border-keo-border pt-6 transition-all duration-300 hover:border-keo-amber`}
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-display text-5xl md:text-6xl text-keo-amber">
                  {step.num}
                </span>
                {step.duration && (
                  <span className="text-[10px] tracking-widest2 uppercase text-keo-dim">
                    {step.duration}
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-keo-white mb-4">
                {step.title}
              </h3>
              <p className="text-sm md:text-base text-keo-mid leading-relaxed font-light max-w-sm">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        {/* Short line */}
        <div className="reveal text-center mb-10">
          <p className="text-sm md:text-base text-keo-light font-light">
            Most shops are live within <span className="text-keo-amber">a week.</span>
          </p>
        </div>

        {/* CTA */}
        <div className="reveal text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 bg-keo-amber text-keo-black px-8 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-white transition-colors"
          >
            Book a free call
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
