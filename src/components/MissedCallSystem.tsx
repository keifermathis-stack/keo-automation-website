import { ArrowDown } from 'lucide-react';

const chatSteps = [
  {
    side: 'incoming',
    label: '7:42 PM — Missed call',
    text: "A call comes in while your techs are on jobs. Nobody picks up.",
  },
  {
    side: 'outgoing',
    label: 'Within a minute — Text back',
    text: "Hi, this is [Your Business] — sorry we missed your call. Is this a clog, a leak, or a water heater issue? Reply with what's going on and we'll get you booked.",
  },
  {
    side: 'incoming',
    label: 'Customer replies',
    text: "It's a clog in the kitchen sink, getting worse.",
  },
  {
    side: 'outgoing',
    label: 'System follows up',
    text: "Got it. How urgent is this — can it wait until tomorrow morning, or do you need someone tonight? And what's the best time for us to come out?",
  },
  {
    side: 'incoming',
    label: 'Customer books',
    text: "Tomorrow morning works. Anytime after 8.",
  },
  {
    side: 'outgoing',
    label: 'Job booked',
    text: "You're on the schedule for tomorrow between 8–10 AM. We'll text a reminder the night before. Thanks for reaching out!",
  },
];

export default function MissedCallSystem() {
  return (
    <section className="relative bg-keo-black grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="mb-12 md:mb-16 max-w-4xl">
          <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
            The Missed-Call System
          </p>
          <h2 className="reveal reveal-delay-1 font-display text-4xl md:text-6xl lg:text-7xl text-keo-white leading-[1.05]">
            When you miss a call, we text back in{' '}
            <span className="text-keo-amber">under a minute.</span>
          </h2>
          <p className="reveal reveal-delay-2 text-base md:text-lg text-keo-mid leading-relaxed font-light mt-8 max-w-2xl">
            Your techs are on jobs. The phone rings. Nobody picks up — and that
            customer calls the next plumber on Google. This system catches them
            before they do.
          </p>
        </div>

        {/* Chat exchange */}
        <div className="reveal reveal-delay-3 max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="space-y-4">
            {chatSteps.map((step, i) => (
              <div
                key={i}
                className={`flex flex-col ${
                  step.side === 'outgoing' ? 'items-end' : 'items-start'
                }`}
              >
                <span className="text-[10px] tracking-widest2 uppercase text-keo-dim mb-2 px-1">
                  {step.label}
                </span>
                <div
                  className={`max-w-[85%] px-5 py-4 text-sm leading-relaxed font-light ${
                    step.side === 'outgoing'
                      ? 'bg-keo-amber text-keo-black rounded-2xl rounded-br-sm'
                      : 'bg-keo-card text-keo-light border border-keo-border rounded-2xl rounded-bl-sm'
                  }`}
                >
                  {step.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Who it's for */}
        <div className="reveal text-center mb-10">
          <p className="text-sm md:text-base text-keo-light font-light">
            Built for{' '}
            <span className="text-keo-amber">plumbing, HVAC, and home-service shops.</span>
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
