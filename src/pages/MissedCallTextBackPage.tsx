import { ArrowDown } from 'lucide-react';
import Contact from '@/components/Contact';
import MissedCallChat from '@/components/MissedCallChat';
import Page from '@/components/Page';

const steps = [
  {
    title: 'A customer calls.',
    detail: 'Your techs are on jobs. The phone rings and nobody picks up.',
  },
  {
    title: 'We text back in under a minute.',
    detail: "The system replies right away, asks what's wrong, and keeps the customer talking to you.",
  },
  {
    title: 'The job gets booked.',
    detail: 'The conversation books the job on your schedule and sends a reminder the night before.',
  },
];

const container = 'mx-auto max-w-[1400px] px-6 md:px-10';
const sectionPadding = 'py-20 md:py-28';
const heading = 'font-display text-4xl leading-[1.05] text-keo-ink md:text-5xl lg:text-6xl';
const cta = 'mt-8 inline-flex items-center gap-3 bg-keo-accent px-6 py-4 text-[11px] font-medium uppercase tracking-widest2 text-white transition-colors hover:bg-keo-accent-hover';

export default function MissedCallTextBackPage() {
  return (
    <Page>
      <section className="border-b border-keo-border bg-keo-surface">
        <div className={`${container} pb-20 pt-36 md:pb-28 md:pt-48`}>
          <p className="mb-6 text-xs font-medium uppercase tracking-widest2 text-keo-accent">
            Missed-call text-back
          </p>
          <h1 className="max-w-5xl font-display text-5xl leading-[1.05] tracking-tight text-keo-ink sm:text-6xl lg:text-8xl">
            The Fastest Text-Back Automation
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-keo-body md:text-lg">
            When a customer calls and nobody picks up, they call the next shop on Google. Our system texts them back in under a minute — before they do.
          </p>
          <a href="#contact" className={cta}>
            Book a free call
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className={`bg-keo-subtle ${sectionPadding}`}>
        <div className={container}>
          <h2 className={heading}>How it works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
            {steps.map(({ title, detail }, index) => (
              <li key={title} className="border-t border-keo-border pt-6">
                <p className="mb-4 text-[11px] uppercase tracking-widest2 text-keo-accent">
                  Step {index + 1}
                </p>
                <h3 className="mb-4 font-display text-2xl text-keo-ink md:text-3xl">{title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-keo-body md:text-base">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`bg-keo-surface ${sectionPadding}`}>
        <div className={container}>
          <h2 className={`${heading} mb-12 text-center`}>This is what it looks like.</h2>
          <MissedCallChat />
        </div>
      </section>

      <section className={`bg-keo-subtle ${sectionPadding}`}>
        <div className={container}>
          <p className="mb-6 text-[11px] uppercase tracking-widest3 text-keo-accent">Who it's for</p>
          <h2 className={`${heading} max-w-4xl`}>Built for plumbing, HVAC, and home-service shops.</h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-keo-body md:text-lg">
            If your business runs on the phone, a missed call is a lost job. This system makes sure the call is never the end of the conversation.
          </p>
        </div>
      </section>

      <section className={`bg-keo-surface ${sectionPadding}`}>
        <div className={container}>
          <h2 className={heading}>What it handles</h2>
          <ul className="mt-8 list-disc space-y-3 pl-5 text-keo-body">
            <li>Answers every missed call.</li>
            <li>Asks what the problem is.</li>
            <li>Books the job and the time.</li>
            <li>Sends a reminder the night before.</li>
          </ul>
        </div>
      </section>

      <section className={`border-t border-keo-border bg-keo-surface ${sectionPadding}`}>
        <div className={`${container} text-center`}>
          <h2 className={`${heading} mx-auto max-w-4xl`}>
            Your next customer already picked you. A missed call shouldn't change their mind.
          </h2>
          <a href="#contact" className={cta}>
            Book a free call
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      <Contact />
    </Page>
  );
}
