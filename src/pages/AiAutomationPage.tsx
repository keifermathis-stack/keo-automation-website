import { useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Contact from '@/components/Contact';
import Page from '@/components/Page';

const title = 'AI Automation';
const intro = 'Systems that answer your customers, capture their information, and follow up, so nothing slips through. Built for the way your business actually runs.';

const services = [
  {
    name: 'AI Chatbots',
    description: 'Answers visitors on your website, day or night, and captures their details.',
  },
  {
    name: 'AI Phone Callers',
    description: "Calls that answer, book, and follow up when your team can't pick up.",
  },
  {
    name: 'Missed-Call Text-Back',
    description: 'Every missed call gets a text back in under a minute.',
    to: '/missed-call-text-back',
  },
  {
    name: 'Lead Capture',
    description: 'Every inquiry caught, organized, and followed up on.',
  },
  {
    name: 'Lead Generation',
    description: 'Finding the people who need what you do, and getting in front of them.',
  },
];

const container = 'mx-auto max-w-[1400px] px-6 md:px-10';

export default function AiAutomationPage() {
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
            {services.map(({ name, description, to }) => (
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
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 bg-keo-accent px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-white transition-colors hover:bg-keo-accent-hover"
          >
            Tell us what needs automating.
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
      <Contact />
    </Page>
  );
}
