import { ArrowRight, Bell, Truck, Calculator, Plane, Users, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import Page from '@/components/Page';
import DemoRequestForm from '@/components/DemoRequestForm';
import { pricing } from '@/routes';
import { contactEmail } from '@/data/content';

const offers = {
  home: [
    'Maintenance and dispatch',
    'The all-in-one app for FedEx contractors',
    'Track truck repairs, check when Express freight will arrive and calculate stops per hour. Drivers, mechanics and managers stay in touch in one app.',
  ],
  apps: [
    'FedEx contractor app',
    'One app for the shop, dispatch and drivers',
    'Check which trucks are ready, compare Express arrival estimates across terminals and send drivers an update before they leave the lot.',
  ],
  fleet: [
    'FedEx contractor app',
    'Track truck repairs across terminals',
    'Fleet Maintenance connects drivers and mechanics in the same app you use for Express tracking and dispatch. Follow each truck from the first report to its return to service.',
  ],
};
function Board() {
  return (
    <figure className="rounded-xl border bg-white shadow-xl shadow-blue-950/10 overflow-hidden">
      <figcaption className="bg-blue-950 text-white flex items-center justify-between p-5 gap-2 flex-wrap">
        <span className="flex items-center gap-3 font-semibold">
          <Truck />
          Maintenance
        </span>
        <span className="text-xs text-blue-100">Example view</span>
      </figcaption>
      <div className="px-5">
        {[
          [
            'Truck 14',
            'Brake warning light',
            'Reported',
            'bg-orange-50 text-orange-900',
          ],
          ['Van 06', 'Coolant leak', 'In repair', 'bg-blue-50 text-blue-900'],
          [
            'Truck 03',
            'Replace hose',
            'Ready',
            'bg-emerald-50 text-emerald-900',
          ],
        ].map(([unit, issue, status, color]) => (
          <div
            key={unit}
            className="flex items-center justify-between gap-2 py-5 border-b text-sm"
          >
            <div>
              <strong>{unit}</strong>
              <p className="text-slate-600 mt-1">{issue}</p>
            </div>
            <span
              className={'rounded-full px-3 py-1 text-xs shrink-0 ' + color}
            >
              {status}
            </span>
          </div>
        ))}
        <div className="flex gap-3 items-center py-5 text-sm text-blue-800">
          <Bell size={18} />
          Mechanic alerted about Truck 14
        </div>
      </div>
    </figure>
  );
}
export function Pricing({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  const Subheading = standalone ? 'h2' : 'h3';
  return (
    <section className="wrap py-16">
      <Heading className="text-3xl font-bold tracking-tight">
        FedEx contractor app pricing
      </Heading>
      <p className="mt-4 text-xl font-semibold text-blue-900">{pricing}</p>
      <div className="grid md:grid-cols-2 gap-6 my-8">
        <div className="border rounded-lg p-6">
          <Subheading className="text-xl font-semibold">Getting started</Subheading>
          <p className="mt-3 text-slate-600">
            The setup fee covers app configuration, data migration and training for your team.
          </p>
        </div>
        <div className="border rounded-lg p-6">
          <Subheading className="text-xl font-semibold">Each month</Subheading>
          <p className="mt-3 text-slate-600">
            Each terminal’s monthly fee covers hosting, alerts and text messages, updates and support.
          </p>
        </div>
      </div>
      <p className="mb-5">I’ll confirm your total price by email before I start building.</p>
      <a className="action" href={'mailto:' + contactEmail}>
        Email Keifer for a quote <ArrowRight size={16} />
      </a>
    </section>
  );
}
export default function Offer({ kind }: { kind: keyof typeof offers }) {
  const fleet = kind === 'fleet';
  const [label, title, intro] = offers[kind];
  const features = [
    {
      Icon: Truck,
      title: fleet ? 'Driver reports' : 'Fleet Maintenance',
      body: 'Drivers select a truck on their phone and describe the problem. Managers can follow the repair and see when the truck is ready.',
      to: fleet ? undefined : '/fleet-maintenance-software',
    },
    {
      Icon: Plane,
      title: 'Express Tracker',
      body: 'Check when Express freight should reach each terminal. Review flight history and delay statistics to plan for late arrivals.',
      to: '/express-tracker',
    },
    {
      Icon: Calculator,
      title: 'Stops per hour',
      body: 'Calculate a driver’s pace from stops completed and time worked. Use it to decide where to send help during a shift.',
    },
    {
      Icon: Bell,
      title: 'Mechanic alerts (AMM)',
      body: 'Mechanics get a text when a driver reports a problem. They can update the repair status so dispatch knows which trucks are available.',
    },
    {
      Icon: Users,
      title: 'Multi-terminal manager view',
      body: 'Managers can review maintenance reports across terminals. Separate manager and driver roles control what each person can access.',
    },
    {
      Icon: MessageSquare,
      title: 'Direct messages and broadcasts',
      body: 'Message one driver about a truck change or broadcast a new dispatch time to the team.',
    },
  ];
  return (
    <Page>
      <section className="bg-gradient-to-br from-white to-blue-50">
        <div className="wrap grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center py-14 lg:py-20">
          <div>
            <p className="label mb-5">{label}</p>
            <h1 className="headline">{title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              {intro}
            </p>
            <p className="mt-5 font-semibold text-blue-950">
              {pricing}
            </p>
            <div className="flex flex-wrap items-center gap-6 mt-7">
              {fleet ? (
                <a href="#contact" className="action">
                  Request a demo
                </a>
              ) : (
                <Link to="/contact" className="action">
                  Request an example <ArrowRight size={16} />
                </Link>
              )}
              <Link
                className="text-blue-800 font-medium text-sm hover:underline"
                to={kind === 'home' ? '/apps' : fleet ? '/apps#tools' : '/pricing'}
              >
                {kind === 'home'
                  ? 'Explore apps'
                  : fleet
                    ? 'See all tools'
                    : 'See pricing'}
              </Link>
            </div>
          </div>
          <Board />
        </div>
      </section>
      <div className="bg-blue-900 text-white">
        <div className="wrap py-6 flex flex-wrap justify-between gap-4">
          <strong>One FedEx Ground contractor uses this app across five terminals in Arkansas and Oklahoma.</strong>
          {fleet ? (
            <Link className="underline underline-offset-4" to="/express-tracker">
              Plan dispatch with Express Tracker →
            </Link>
          ) : (
            <Link
              className="underline underline-offset-4"
              to="/fleet-maintenance-software"
            >
              See Fleet Maintenance →
            </Link>
          )}
        </div>
      </div>
      <section id="tools" className="wrap grid md:grid-cols-3 gap-10 pt-16">
        {features.map(({ Icon, title, body, to }) => (
          <div key={title}>
            <Icon className="text-blue-800 mb-4" />
            <h2 className="font-bold text-xl">
              {to ? <Link className="text-blue-800 hover:underline" to={to}>{title} →</Link> : title}
            </h2>
            <p className="mt-3 leading-7 text-slate-600">{body}</p>
          </div>
        ))}
      </section>
      {kind === 'apps' && (
        <section className="wrap pt-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Custom crew apps for other trades
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            I also turn spreadsheets into custom apps for plumbing, HVAC and other field crews. Send the column names from a sheet you use every day. Leave out
            customer details. I’ll show you an example of what dispatch would
            see at a desk and what a technician would see on a phone.
          </p>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            We’ll decide who can assign jobs, which issues trigger a mechanic
            alert, and what counts as a finished repair. I’ll configure those
            rules, move your existing records into the app and train your team
            using familiar jobs.
          </p>
        </section>
      )}
      <Pricing />
      {fleet && <DemoRequestForm />}
    </Page>
  );
}
