import { ArrowUpRight, History, Plane, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pricing } from '@/routes';
import { contactEmail } from '@/data/content';
import Page from '@/components/Page';

export default function ExpressTracker() {
  return (
    <Page>
      <section className="bg-gradient-to-br from-white to-blue-50">
        <div className="wrap grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center py-14 lg:py-20">
          <div>
            <p className="label mb-5">FedEx contractor app</p>
            <h1 className="headline">
              Express Tracker
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              See when Express freight should reach each terminal in the same app you use for fleet maintenance.
              Use the truck’s estimated arrival to decide when to dispatch
              drivers, who can handle rescues and how many people to have on hand.
            </p>
            <p className="mt-5 font-semibold text-blue-950">{pricing}</p>
          </div>
          <figure className="mx-auto max-w-xs">
            <img
              className="w-full rounded-2xl border border-slate-200 shadow-lg shadow-blue-950/10"
              src="/images/fedex-contractor-app-express-tracker.jpg"
              alt="FedEx contractor app Express Tracker showing the Express truck on the way to your terminal"
              width={1152}
              height={2048}
            />
            <figcaption className="mt-3 text-center text-sm font-semibold text-blue-950">
              Express Tracker
            </figcaption>
          </figure>
        </div>
        <div className="wrap pb-14">
          <div className="rounded-xl border border-blue-100 bg-white p-6 sm:p-8 shadow-sm">
            <p className="label">Live example · Arkansas</p>
            <h2 className="mt-4 text-2xl font-bold">From Memphis to the terminal</h2>
            <ol className="my-6 space-y-5">
              <li className="flex gap-4">
                <Plane className="shrink-0 text-blue-800" />
                <div>
                  <strong>Memphis to Tulsa</strong>
                  <p className="mt-1 text-slate-600">Follow the plane on the map and see any delay in minutes.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Truck className="shrink-0 text-blue-800" />
                <div>
                  <strong>Tulsa to the Arkansas terminal</strong>
                  <p className="mt-1 text-slate-600">Check when the truck is expected at the terminal.</p>
                </div>
              </li>
            </ol>
            <p className="mb-4 text-sm leading-6 text-slate-600">
              This route is part of one FedEx Ground contractor’s operation across five terminals in Arkansas and Oklahoma.
            </p>
            <a className="action" href="https://fdx-1466-tracker.vercel.app">
              View live tracker <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="wrap grid md:grid-cols-2 gap-12 py-16">
        <section>
          <History className="text-blue-800 mb-4" />
          <h2 className="text-2xl font-bold">Compare past mornings</h2>
          <p className="mt-3 leading-7 text-slate-600">
            Review flight history, arrival times and delay statistics to see whether a late flight is unusual
            or part of a pattern you can plan for.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold">Plan dispatch in the same app</h2>
          <p className="mt-3 leading-7 text-slate-600">
            Check truck availability in{' '}
            <Link className="text-blue-800 underline" to="/fleet-maintenance-software">Fleet Maintenance</Link>,
            then use the{' '}
            <Link className="text-blue-800 underline" to="/apps#tools">dispatch tools</Link>{' '}
            to broadcast a delay to drivers. Drivers can enter their stop count and pick a finish time
            to see how many stops per hour they need to finish by then.
          </p>
          <a className="action mt-5" href={'mailto:' + contactEmail}>Email Keifer about the app</a>
        </section>
      </div>
    </Page>
  );
}
