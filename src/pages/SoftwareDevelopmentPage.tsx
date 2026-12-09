import { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Contact from '@/components/Contact';
import Page from '@/components/Page';

const title = 'Software Development';
const intro = "Websites, web apps, and mobile apps, built for your business. If the software you need doesn't exist yet, we build it.";

const services = [
  {
    name: 'Fleet Maintenance App',
    description: 'Maintenance tracking for FedEx contractors, built on our own platform.',
    subtext: '6 terminals running our fleet maintenance software.',
    to: '/fleet-maintenance-software',
  },
  {
    name: 'Websites',
    description: 'Fast, professional sites that say what you do and make it easy to reach you.',
  },
  {
    name: 'Web Apps',
    description: 'Tools your team and your customers use every day, in the browser, no download.',
  },
  {
    name: 'Mobile Apps',
    description: "Apps on your customers' phones, built for the way they actually use them.",
  },
  {
    name: 'Custom Software',
    description: "If it doesn't fit in a box above, we build it from scratch for you.",
  },
];

const container = 'mx-auto max-w-[1400px] px-6 md:px-10';

export default function SoftwareDevelopmentPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    document.title = `${title} | Keo Automation`;
    if (description) {
      description.content = intro;
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
    };
  }, []);

  return (
    <Page>
      <section className="border-b border-keo-border bg-keo-surface">
        <div className={`${container} pb-20 pt-36 md:pb-28 md:pt-48`}>
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-keo-ink sm:text-6xl lg:text-8xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-keo-body md:text-lg">
            {intro}
          </p>
          <ul className="mt-10 max-w-4xl divide-y divide-keo-border border-y border-keo-border text-base leading-relaxed text-keo-body">
            {services.map(({ name, description, subtext, to }) => (
              <li key={name} className="py-4">
                {to ? (
                  <Link to={to} className="text-keo-accent underline hover:text-keo-accent-hover">
                    <strong>{name}:</strong> {description}
                  </Link>
                ) : (
                  <>
                    <strong className="text-keo-ink">{name}:</strong> {description}
                  </>
                )}
                {subtext && <p className="mt-1 text-sm">{subtext}</p>}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 bg-keo-accent px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-white transition-colors hover:bg-keo-accent-hover"
          >
            Tell us what you need built.
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
      <Contact />
    </Page>
  );
}
