import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ServiceButtons from './ServiceButtons';

const serviceLinks: { label: string; to: string }[] = [
  { label: 'Fleet maintenance software', to: '/fleet-maintenance-software' },
];

export function WhatIBuild() {
  return (
    <section id="services" className="relative scroll-mt-16 bg-keo-surface py-20 md:scroll-mt-20 md:py-28">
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
        <div id="automation" className="mt-10 scroll-mt-24 md:scroll-mt-28">
          <ServiceButtons />
        </div>
      </div>
    </section>
  );
}
