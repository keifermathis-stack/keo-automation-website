export type Service = {
  slug: string;
  label: string;
  tagline: string;
  headline: string;
  intro: string;
  bullets: string[];
  closing: string;
};

export const services: Service[] = [
  {
    slug: 'ai-agents',
    label: 'AI Agents',
    tagline: 'AI Agents',
    headline: 'Agents that work around the clock',
    intro:
      'AI agents that handle customer questions, qualify leads, and book appointments without human intervention. They never sleep, never miss a message, and never forget a follow-up — so your business stays responsive even when you are not around.',
    bullets: [
      '24/7 customer handling across chat, email, and web',
      'Automatic lead qualification and scoring',
      'Appointment booking synced to your calendar',
      'Context-aware conversations that remember prior interactions',
      'Handoff to a human when the conversation needs it',
      'Detailed logs of every interaction for review',
    ],
    closing:
      'Every question answered and every appointment booked — without lifting a finger.',
  },
  {
    slug: 'ai-phone-systems',
    label: 'AI Phone Systems',
    tagline: 'AI Phone Systems',
    headline: 'Every call answered, every time',
    intro:
      'AI-powered phone answering that picks up every call on the first ring, routes conversations naturally, and never lets a customer hang up unheard. No more missed calls, no more voicemail tag, no more revenue walking out the door.',
    bullets: [
      'Answers every call instantly, 24/7',
      'Natural conversation handling — not a rigid phone tree',
      'Routes calls to the right person or department',
      'Books appointments and answers FAQs directly',
      'Captures caller details and reason for calling',
      'Forwards complex issues to a human with full context',
    ],
    closing:
      'Your customers always reach a live, intelligent response — no matter when they call.',
  },
  {
    slug: 'business-automation',
    label: 'Business Automation',
    tagline: 'Business Automation',
    headline: 'Give the owner their time back',
    intro:
      'Automating the repetitive back-office work that eats hours every week — scheduling, follow-ups, data entry, invoicing, and reporting. The work that has to happen but should not be done by you. I build the systems that handle it automatically.',
    bullets: [
      'Automated scheduling and calendar management',
      'Follow-up sequences for leads and customers',
      'Data entry and sync between your tools',
      'Automated invoicing and payment reminders',
      'Report generation and delivery on a schedule',
      'Workflow triggers that connect your existing apps',
    ],
    closing:
      'Stop spending your hours on work that should be automated. Focus on what actually grows the business.',
  },
  {
    slug: 'websites-workflows',
    label: 'Websites & Workflows',
    tagline: 'Websites & Workflows',
    headline: 'Sites that do the work, not just show it',
    intro:
      'Building websites that are connected to automated workflows, so every visitor action flows straight into your systems. A form submission triggers a follow-up, a booking updates your calendar, a new lead lands in your CRM — no manual steps in between.',
    bullets: [
      'Custom websites built to convert, not just inform',
      'Form submissions routed directly to your CRM',
      'Booking flows synced live to your calendar',
      'Automated follow-up triggered by visitor actions',
      'Integrated analytics so you see what is working',
      'Connected to your existing tools and databases',
    ],
    closing:
      'A website that is not just a brochure — it is an active part of how your business runs.',
  },
  {
    slug: 'ai-powered-tools',
    label: 'AI-powered Tools',
    tagline: 'AI-powered Tools',
    headline: 'Custom tools built for your business',
    intro:
      'Custom AI tools built for the specific needs of your business — from internal dashboards that surface the right data, to customer-facing features that make your product smarter. Not off-the-shelf software. Tools built around how you actually work.',
    bullets: [
      'Internal dashboards that surface the data that matters',
      'Customer-facing AI features for your product',
      'Custom integrations between your existing systems',
      'Document processing and extraction tools',
      'Predictive insights from your business data',
      'Built to fit your workflow, not the other way around',
    ],
    closing:
      'Tools that fit your business exactly — because they were built for it and nothing else.',
  },
  {
    slug: 'lead-capture',
    label: 'Lead Capture',
    tagline: 'Lead Capture',
    headline: 'No lead slips through',
    intro:
      'Systems that capture every inbound lead from forms, calls, and chats — then route and follow up with them instantly. Most businesses lose leads because the response is too slow or the lead never gets logged. I build the systems that make sure that never happens.',
    bullets: [
      'Capture leads from every channel — forms, calls, chat, email',
      'Instant automated response to every new lead',
      'Lead routing to the right person based on rules',
      'Every lead logged in your CRM automatically',
      'Follow-up sequences that nurture leads until they convert',
      'Alerts so you know the moment a hot lead comes in',
    ],
    closing:
      'Every lead captured, every lead followed up, every opportunity kept.',
  },
];
