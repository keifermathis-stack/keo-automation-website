import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const serviceLinks: { label: string; to: string }[] = [
  { label: 'Fleet maintenance software', to: '/fleet-maintenance-software' },
  { label: 'AI agents', to: '/ai-agents' },
  { label: 'AI phone systems', to: '/ai-phone-systems' },
  { label: 'Business automation', to: '/business-automation' },
  { label: 'Websites & workflows', to: '/websites-workflows' },
  { label: 'Lead capture', to: '/lead-capture' },
  { label: 'AI-powered tools', to: '/ai-powered-tools' },
];

const proofItems = [
  '6 terminals running our fleet maintenance software',
  'Under 1 minute from missed call to text back',
  '3 steps from first call to live',
];

const offerings = [
  {
    title: 'Fleet maintenance software',
    description: 'A custom-branded maintenance app for your fleet. Drivers report issues from the road, managers track every truck, mechanics fix what matters.',
    to: '/fleet-maintenance-software',
  },
  {
    title: 'Missed-call text-back',
    description: 'Every missed call gets a text back in under a minute, so the customer books with you instead of calling the next shop.',
    to: '/missed-call-text-back',
  },
  {
    title: 'AI phone callers',
    description: 'An AI caller that answers the phone, qualifies the caller, and books the job — even when your team is out on a job.',
  },
  {
    title: 'Lead capture',
    description: 'Every lead from every channel, captured in one place and followed up automatically. No more leads lost to a missed call or an unanswered form.',
  },
  {
    title: 'Lead generation',
    description: 'Outbound systems that put your business in front of the customers you actually want, and keep the pipeline full.',
  },
  {
    title: 'Custom software and apps',
    description: "Software built around your operation, not the other way around. If the off-the-shelf tools don't fit how you work, we build one that does.",
  },
];

export function ProofStrip() {
  return (
    <div className="border-b border-keo-border bg-keo-subtle">
      <ul className="mx-auto grid max-w-[1400px] gap-3 px-6 py-6 text-sm text-keo-body md:grid-cols-3 md:gap-10 md:px-10">
        {proofItems.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default function Automation() {
  const linkStyle = 'mt-5 inline-block text-sm text-keo-accent hover:underline';

  return (
    <section id="services" className="relative scroll-mt-16 bg-keo-subtle py-20 md:scroll-mt-20 md:py-28">
      <div id="automation" className="mx-auto max-w-[1400px] scroll-mt-24 px-6 md:scroll-mt-28 md:px-10">
        <div className="mb-12 max-w-4xl md:mb-16">
          <p className="mb-6 text-[11px] uppercase tracking-widest3 text-keo-accent">
            What we build
          </p>
          <h2 className="font-display text-4xl leading-[1.05] text-keo-ink md:text-6xl lg:text-7xl">
            Software and automation, built around your operation.
          </h2>
          <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-keo-body md:text-xl">
            Every business we work with runs on the phone and the road. We build the systems that handle the work between the call and the job.
          </p>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-lg border border-keo-border bg-keo-border sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map(({ title, description, to }) => (
            <li key={title} className="flex flex-col items-start bg-keo-surface p-6 md:p-8">
              <h3 className="text-base font-medium text-keo-ink">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-keo-body">{description}</p>
              {to ? (
                <Link to={to} className={linkStyle}>Learn more</Link>
              ) : (
                <a href="#contact" className={linkStyle}>Book a free call</a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhatIBuild() {
  return (
    <section className="relative bg-keo-surface py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* What I build */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <figure className="lg:col-span-6 rounded-lg border border-keo-border bg-keo-surface p-4 sm:p-6">
            <figcaption className="mb-5">
              <p className="text-xs text-keo-body">Example dashboard</p>
              <p className="mt-1 text-lg font-medium text-keo-ink">Fleet maintenance</p>
            </figcaption>
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">Example service queue</caption>
              <thead className="border-y border-keo-border bg-keo-subtle text-keo-body">
                <tr>
                  <th scope="col" className="py-3 pl-2 pr-2 font-medium sm:pl-3">Vehicle</th>
                  <th scope="col" className="py-3 pr-2 font-medium">Service</th>
                  <th scope="col" className="py-3 pr-2 font-medium sm:pr-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-keo-border text-keo-body">
                <tr>
                  <th scope="row" className="py-4 pl-2 pr-2 font-medium text-keo-ink sm:pl-3">Truck 12</th>
                  <td className="pr-2">Oil change</td>
                  <td className="pr-2 text-keo-accent sm:pr-3">Due soon</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 pl-2 pr-2 font-medium text-keo-ink sm:pl-3">Van 04</th>
                  <td className="pr-2">Brake inspection</td>
                  <td className="pr-2 sm:pr-3">Scheduled</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 pl-2 pr-2 font-medium text-keo-ink sm:pl-3">Truck 08</th>
                  <td className="pr-2">Tire rotation</td>
                  <td className="pr-2 sm:pr-3">Complete</td>
                </tr>
              </tbody>
            </table>
          </figure>

          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-widest3 uppercase text-keo-secondary mb-4">
              What I Build
            </p>
            <h3 className="font-display text-4xl md:text-5xl lg:text-6xl text-keo-ink mb-6">
              Custom fleet maintenance software
            </h3>
            <p className="text-base md:text-lg text-keo-body leading-relaxed font-light mb-8 max-w-md">
              Keep preventive maintenance schedules, work orders, and service
              history together in software built around how your fleet operates.
            </p>
            <ul className="space-y-3 max-w-md">
              {serviceLinks.map((item) => (
                <li
                  key={item.label}
                  className="group flex items-center gap-3 text-sm text-keo-body font-light border-b border-keo-border pb-3 transition-colors duration-300 hover:border-keo-accent"
                >
                  <span className="text-keo-accent">—</span>
                  <Link
                    to={item.to}
                    className="flex-1 text-keo-accent hover:underline"
                  >
                    {item.label}
                  </Link>
                  <ArrowUpRight
                    size={14}
                    className="text-keo-accent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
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
