import { ArrowRight, Bell, Truck, ClipboardList, Table2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Page from '@/components/Page';
import DemoRequestForm from '@/components/DemoRequestForm';

const offers = {
  home: [
    'Apps for service crews',
    'Turn shop spreadsheets into one app your crew uses.',
    'Run dispatch, track truck and equipment maintenance, and see what’s broken. Built for plumbing, HVAC, home service and other businesses running crews and trucks.',
  ],
  apps: [
    'Crew apps',
    'Keep the spreadsheet view. Give each crew a simpler way to update it.',
    'Start with the columns your shop already uses. I’ll map your job numbers, crews, equipment and repair statuses into an app your team can update from the field.',
  ],
  fleet: [
    'Fleet maintenance',
    'See which trucks need work and who’s fixing them.',
    'Drivers report problems from their phones. Mechanics get alerts, and managers can follow each repair from the first report to the truck’s return to service.',
  ],
};
function Board() {
  return (
    <figure className="rounded-xl border bg-white shadow-xl shadow-blue-950/10 overflow-hidden">
      <figcaption className="bg-blue-950 text-white flex items-center justify-between p-5">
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
            'Pump 03',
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
function monthlyPricing(fleet: boolean) {
  return fleet
    ? 'Most terminals run $227/month. Simpler setups cost less.'
    : 'Most crew apps run $227/month per location. Simpler tools cost less.';
}

export function Pricing({
  fleet = false,
  standalone = false,
}: {
  fleet?: boolean;
  standalone?: boolean;
}) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section className="wrap py-16">
      <Heading className="text-3xl font-bold tracking-tight">
        App pricing
      </Heading>
      <div className="grid md:grid-cols-2 gap-6 my-8">
        {[
          [
            '$2,000 to start',
            'Setup, configuration, data migration and staff training.' +
              (standalone
                ? ' Typical example: one location = $2,000 to start, then $227/month.'
                : ''),
          ],
          [
            'Monthly depends on the tool.',
            monthlyPricing(fleet) +
              ' Hosting, updates, support and alerts.' +
              (standalone
                ? ' We base your monthly quote on how many people use the app, the alerts and texts it sends, and the support you need. We quote it before we build, so there are no surprises.'
                : ''),
          ],
        ].map(([price, detail]) => (
          <div key={price} className="border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-900">{price}</h3>
            <p className="mt-3 text-slate-600">{detail}</p>
          </div>
        ))}
      </div>
      <Link className="action" to="/contact">
        Get in touch <ArrowRight size={16} />
      </Link>
    </section>
  );
}
export default function Offer({ kind }: { kind: keyof typeof offers }) {
  const fleet = kind === 'fleet';
  const [label, title, intro] = offers[kind];
  const features = [
    {
      Icon: ClipboardList,
      title: fleet ? 'Driver reports' : 'Dispatch and jobs board',
      body: fleet
        ? 'Drivers select the truck, describe the issue and send it to the shop from their phone.'
        : 'Assign a job to a crew and truck. When the crew updates the job on site, dispatch sees the new status on the board.',
    },
    {
      Icon: Bell,
      title: 'Mechanic alerts',
      body: 'Flag a broken tool or truck. The mechanic gets an alert and can update the repair status so dispatch knows when it’s ready.',
    },
    {
      Icon: Table2,
      title: 'Spreadsheet view',
      body: fleet
        ? 'Review repair records across terminals and export them for reporting. Set access by role for drivers, mechanics and managers.'
        : 'Scan jobs and maintenance records in familiar rows and columns. Field updates appear in the same records the office uses.',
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
              $2,000 to start. Monthly depends on the tool. {monthlyPricing(fleet)}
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
                to={kind === 'home' ? '/apps' : fleet ? '/contact' : '/pricing'}
              >
                {kind === 'home'
                  ? 'Explore apps'
                  : fleet
                    ? 'Get in touch'
                    : 'See pricing'}
              </Link>
            </div>
          </div>
          <Board />
        </div>
      </section>
      <div className="bg-blue-900 text-white">
        <div className="wrap py-6 flex flex-wrap justify-between gap-4">
          <strong>Our fleet maintenance app runs across six terminals.</strong>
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
      <section className="wrap grid md:grid-cols-3 gap-10 pt-16">
        {features.map(({ Icon, title, body }) => (
          <div key={title}>
            <Icon className="text-blue-800 mb-4" />
            <h2 className="font-bold text-xl">{title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{body}</p>
          </div>
        ))}
      </section>
      {!fleet && (
        <section className="wrap mt-12">
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-7 md:flex items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold">Express Tracker</h2>
              <p className="mt-2 leading-7 text-slate-600">
                A FedEx Ground operation in Arkansas tracks the Memphis to Tulsa
                flight and the truck trip to the terminal. See how to plan
                dispatch around the estimated arrival.
              </p>
            </div>
            <Link className="action mt-5 md:mt-0 shrink-0" to="/express-tracker">
              See Express Tracker <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      )}
      {kind === 'apps' && (
        <section className="wrap pt-16">
          <h2 className="text-3xl font-bold tracking-tight">
            How a spreadsheet becomes your app
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Send the column names from a sheet you use every day. Leave out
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
      <Pricing fleet={fleet} />
      {fleet && <DemoRequestForm />}
    </Page>
  );
}
