import { ArrowUpRight, History, Plane, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Page from '@/components/Page';

export default function ExpressTracker() {
  return (
    <Page>
      <section className="bg-gradient-to-br from-white to-blue-50">
        <div className="wrap grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center py-14 lg:py-20">
          <div>
            <p className="label mb-5">Express Tracker</p>
            <h1 className="headline">
              Know when Express will hit your terminal, before the truck does.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              When the plane runs late, see what that means for your morning.
              Use the truck’s estimated arrival to decide when to dispatch
              drivers, who can handle rescues and how many people to have on hand.
            </p>
          </div>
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
              I built this tracker for one FedEx Ground operation in Arkansas.
              It’s running there now. I’ll set yours up for your flight and terminal.
            </p>
            <a className="action" href="https://fdx-1466-tracker.vercel.app">
              View their live tracker <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
      <div className="wrap grid md:grid-cols-2 gap-12 py-16">
        <section>
          <History className="text-blue-800 mb-4" />
          <h2 className="text-2xl font-bold">Compare past mornings</h2>
          <p className="mt-3 leading-7 text-slate-600">
            The Arkansas tracker records flight history every day. Look back
            at arrival times and delays to see whether a late flight is unusual
            or part of a pattern you can plan for.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-bold">Pricing for your terminal</h2>
          <p className="mt-3 leading-7 text-slate-600">
            The $2,000 starting price is for custom crew apps. Express Tracker’s
            monthly cost depends on your setup. Simpler tools cost less.
            I’ll quote the price by email before I build anything.
          </p>
          <Link className="action mt-5" to="/contact">Email me about Express Tracker</Link>
        </section>
      </div>
    </Page>
  );
}
