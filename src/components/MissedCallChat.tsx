const chatSteps = [
  {
    side: 'incoming',
    label: '7:42 PM — Missed call',
    text: "A call comes in while your techs are on jobs. Nobody picks up.",
  },
  {
    side: 'outgoing',
    label: 'Within a minute — Text back',
    text: "Hi, this is [Your Business] — sorry we missed your call. Is this a clog, a leak, or a water heater issue? Reply with what's going on and we'll get you booked.",
  },
  {
    side: 'incoming',
    label: 'Customer replies',
    text: "It's a clog in the kitchen sink, getting worse.",
  },
  {
    side: 'outgoing',
    label: 'System follows up',
    text: "Got it. How urgent is this — can it wait until tomorrow morning, or do you need someone tonight? And what's the best time for us to come out?",
  },
  {
    side: 'incoming',
    label: 'Customer books',
    text: "Tomorrow morning works. Anytime after 8.",
  },
  {
    side: 'outgoing',
    label: 'Job booked',
    text: "You're on the schedule for tomorrow between 8–10 AM. We'll text a reminder the night before. Thanks for reaching out!",
  },
];

export default function MissedCallChat() {
  return (
    <div className="max-w-2xl mx-auto mb-12 md:mb-16">
      <div className="space-y-4">
        {chatSteps.map((step, i) => (
          <div
            key={i}
            className={`flex flex-col ${
              step.side === 'outgoing' ? 'items-end' : 'items-start'
            }`}
          >
            <span className="text-[10px] tracking-widest2 uppercase text-keo-secondary mb-2 px-1">
              {step.label}
            </span>
            <div
              className={`max-w-[85%] px-5 py-4 text-sm leading-relaxed font-light ${
                step.side === 'outgoing'
                  ? 'bg-keo-accent text-white rounded-2xl rounded-br-sm'
                  : 'bg-keo-surface text-keo-body border border-keo-border rounded-2xl rounded-bl-sm'
              }`}
            >
              {step.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
