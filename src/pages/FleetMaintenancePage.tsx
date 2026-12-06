import { ArrowDown, Check, Truck } from 'lucide-react';
import DemoRequestForm from '@/components/DemoRequestForm';
import Page from '@/components/Page';

const features = [
  { title: 'Custom company branding', detail: 'Use your company name, logo, and colors.' },
  { title: 'Driver vehicle issue reporting', detail: 'Drivers can report vehicle issues from their phones.' },
  { title: 'Centralized maintenance dashboard', detail: 'See reported issues and repair activity in one place.' },
  { title: 'Manager and mechanic access', detail: 'Give managers and mechanics access to the same maintenance records.' },
  { title: 'Vehicle repair status tracking', detail: 'Follow each repair from the initial report through completion.' },
  { title: 'Automated maintenance notifications', detail: 'Keep the team informed as maintenance work progresses.' },
  { title: 'Spreadsheet reporting and data exports', detail: 'Export maintenance records for reporting and analysis.' },
  { title: 'Multiple terminal support', detail: 'Manage maintenance across multiple terminals in one application.' },
  { title: 'Role-based permissions', detail: 'Control what drivers, managers, and mechanics can see and do.' },
  { title: 'Unlimited users and maintenance reports', detail: 'Add as many users and reports as needed per subscribed terminal.' },
  { title: 'Mobile and desktop access', detail: 'Use the application on a phone or desktop.' },
  { title: 'Hosting, updates, and support', detail: 'Keo handles ongoing hosting, maintenance, security updates, and technical support.' },
];

const benefits = [
  'Reduce vehicle downtime',
  'Eliminate scattered maintenance communications',
  'Improve accountability',
  'Centralize vehicle maintenance records',
  'Give management greater operational visibility',
  'Simplify communication between drivers and mechanics',
  'Scale across multiple terminals',
];

const pricing = [
  {
    title: 'Initial Implementation',
    price: '$2,000',
    items: [
      'Company-branded application',
      'Initial software configuration',
      'User and permission setup',
      'Terminal configuration',
      'Application deployment and onboarding',
    ],
  },
  {
    title: 'Ongoing Service',
    price: '$200',
    interval: '/month per terminal',
    items: [
      'Software hosting',
      'Unlimited users',
      'Unlimited maintenance reports',
      'Technical support',
      'Standard software updates',
      'Infrastructure maintenance',
    ],
  },
];

const applicationExamples = [
  'Crossno Maintenance',
  'Smith Logistics Maintenance',
  'Express Transportation Maintenance',
];

const exampleRepairs = [
  { vehicle: 'Truck 12', issue: 'Brake warning light', terminal: 'North', status: 'Reported', style: 'border-keo-amber/40 text-keo-amber' },
  { vehicle: 'Van 04', issue: 'Sliding door sticking', terminal: 'West', status: 'Scheduled', style: 'border-keo-muted text-keo-light' },
  { vehicle: 'Truck 08', issue: 'Coolant leak', terminal: 'North', status: 'In progress', style: 'border-keo-amber/40 text-keo-amber' },
  { vehicle: 'Truck 17', issue: 'Headlight out', terminal: 'West', status: 'Complete', style: 'border-keo-muted text-keo-light' },
];

const container = 'mx-auto max-w-[1400px] px-6 md:px-10';
const sectionPadding = 'py-20 md:py-28';
const heading = 'font-display text-4xl leading-[1.05] text-keo-white md:text-5xl lg:text-6xl';

export default function FleetMaintenancePage() {
  return (
    <Page>
      <section className="border-b border-keo-border bg-keo-black">
        <div className={`${container} pb-20 pt-36 md:pb-28 md:pt-48`}>
          <p className="mb-6 text-xs font-medium uppercase tracking-widest2 text-keo-amber">
            Fleet maintenance software
          </p>
          <h1 className="max-w-5xl font-display text-5xl leading-[1.05] tracking-tight text-keo-white sm:text-6xl lg:text-8xl">
            Your Fleet. Your Brand. Your Software.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-keo-light md:text-lg">
            A custom-branded fleet maintenance system that connects drivers, managers, and mechanics — without the paperwork, scattered messages, or unnecessary complexity.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-keo-amber px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-keo-black transition-colors hover:bg-keo-white"
            >
              Request a Demo
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center border border-keo-muted px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-keo-white transition-colors hover:border-keo-amber hover:text-keo-amber"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      <section id="features" className={`bg-keo-deep ${sectionPadding}`}>
        <div className={container}>
          <h2 className={heading}>Core features</h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-keo-muted bg-keo-muted sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ title, detail }) => (
              <li key={title} className="bg-keo-card p-6 md:p-8">
                <h3 className="text-base font-medium text-keo-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-keo-light">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`bg-keo-black ${sectionPadding}`}>
        <div className={`${container} grid gap-10 lg:grid-cols-3 lg:gap-16`}>
          <h2 className={heading}>Operational benefits</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 border-t border-keo-muted py-4 text-keo-light">
                <Check size={16} className="mt-1 shrink-0 text-keo-amber" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`bg-keo-deep ${sectionPadding}`}>
        <div className={container}>
          <h2 className={heading}>Pricing</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-keo-light">
            Get a dedicated application customized for your fleet and powered by Keo Automation’s proprietary technology.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {pricing.map(({ title, price, interval, items }) => (
              <div key={title} className="rounded-lg border border-keo-muted bg-keo-card p-6 md:p-8">
                <h3 className="font-medium text-keo-white">{title}</h3>
                <p className="mt-3 text-keo-light">
                  <span className="font-display text-5xl leading-none text-keo-amber">{price}</span>
                  {interval && <span className="text-sm">{interval}</span>}
                </p>
                <ul className="mt-6 space-y-3 border-t border-keo-muted pt-6 text-sm text-keo-light">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={15} className="mt-0.5 shrink-0 text-keo-amber" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-keo-light">
            Additional custom features and significant development requests are quoted separately.
          </p>
        </div>
      </section>

      <section className={`bg-keo-black ${sectionPadding}`}>
        <div className={`${container} grid items-start gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <h2 className={heading}>Your brand, managed by Keo</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-keo-light">
              Keo Automation operates the underlying software infrastructure. Each client receives their own branded application, which can display a subtle “Powered by Keo Automation” label.
            </p>
          </div>
          <div className="rounded-lg border border-keo-muted bg-keo-card p-6">
            <h3 className="text-sm font-medium text-keo-amber">Example application names</h3>
            <ul className="mt-3 divide-y divide-keo-muted text-keo-white">
              {applicationExamples.map((name) => (
                <li key={name} className="flex items-center gap-3 py-3">
                  <Truck size={17} className="shrink-0 text-keo-light" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`border-y border-keo-border bg-keo-deep ${sectionPadding}`}>
        <div className={container}>
          <h2 className={heading}>Software preview</h2>
          <figure className="mt-10 max-w-5xl overflow-hidden rounded-lg border border-keo-muted bg-keo-black">
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-keo-muted bg-keo-card px-4 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded border border-keo-muted text-keo-amber">
                  <Truck size={18} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-keo-white">Crossno Maintenance</span>
              </div>
              <span className="text-xs text-keo-light">Sample data</span>
            </figcaption>

            <div className="px-4 py-5 sm:px-6">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-medium text-keo-white">Repair queue</h3>
                <p className="text-xs text-keo-light">All terminals</p>
              </div>
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <caption className="sr-only">Sample vehicle repair reports by terminal and status</caption>
                <thead className="border-y border-keo-muted bg-keo-card text-keo-light">
                  <tr>
                    <th scope="col" className="py-3 pl-2 pr-2 font-medium sm:pl-3">Vehicle</th>
                    <th scope="col" className="py-3 pr-2 font-medium">Reported issue</th>
                    <th scope="col" className="py-3 pr-2 font-medium">Terminal</th>
                    <th scope="col" className="py-3 pr-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-keo-muted text-keo-light">
                  {exampleRepairs.map(({ vehicle, issue, terminal, status, style }) => (
                    <tr key={vehicle}>
                      <th scope="row" className="py-4 pl-2 pr-2 font-medium text-keo-white sm:pl-3">{vehicle}</th>
                      <td className="pr-2">{issue}</td>
                      <td className="pr-2">{terminal}</td>
                      <td className="pr-2">
                        <span className={`inline-block rounded border px-1.5 py-0.5 text-xs ${style}`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-keo-muted px-4 py-3 text-xs text-keo-mid sm:px-6">
              Powered by Keo Automation
            </p>
          </figure>
        </div>
      </section>

      <DemoRequestForm />
    </Page>
  );
}
