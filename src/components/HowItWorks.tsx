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
    <section className="relative bg-keo-subtle py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="mb-14 md:mb-20 max-w-4xl">
          <p className="text-[11px] tracking-widest3 uppercase text-keo-accent mb-6">
            How It Works
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-keo-ink leading-[1.05]">
            From first call to live in{' '}
            <span className="text-keo-accent">three steps.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
          {steps.map((step) => (
            <div
              key={step.num}
              className="border-t border-keo-border pt-6"
            >
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-display text-5xl md:text-6xl text-keo-accent">
                  {step.num}
                </span>
                {step.duration && (
                  <span className="text-[10px] tracking-widest2 uppercase text-keo-secondary">
                    {step.duration}
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl md:text-3xl text-keo-ink mb-4">
                {step.title}
              </h3>
              <p className="text-sm md:text-base text-keo-body leading-relaxed font-light max-w-sm">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        {/* Short line */}
        <div className="text-center mb-10">
          <p className="text-sm md:text-base text-keo-body font-light">
            Most shops are live within <span className="text-keo-accent">a week.</span>
          </p>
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
