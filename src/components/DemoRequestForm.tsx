import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { contactEmail } from '@/data/content';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const nameLimit = 120;
const emailLimit = 254;
const phoneLimit = 40;
const messageLimit = 5000;
const countLimit = 2_147_483_647; // PostgreSQL integer maximum.

const inputs = [
  { name: 'full_name', label: 'Full name', type: 'text', autoComplete: 'name', maxLength: nameLimit },
  { name: 'company_name', label: 'Company name', type: 'text', autoComplete: 'organization', maxLength: nameLimit },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: emailLimit },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', maxLength: phoneLimit },
  { name: 'terminals', label: 'Number of terminals', type: 'number', min: 1, max: countLimit, step: 1 },
  { name: 'fleet_size', label: 'Approximate fleet size', type: 'number', min: 1, max: countLimit, step: 1 },
];

const labelClass = 'block text-[10px] tracking-widest2 uppercase text-keo-accent mb-2';
const inputClass = 'w-full bg-transparent border-b border-keo-control focus:border-keo-accent transition-colors py-3 text-keo-ink placeholder-keo-secondary disabled:opacity-50';

function isValidCount(value: number) {
  return Number.isInteger(value) && value >= 1 && value <= countLimit;
}

export default function DemoRequestForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const formData = new FormData(event.currentTarget);
    const read = (name: string) => String(formData.get(name) ?? '').trim();
    const fullName = read('full_name');
    const companyName = read('company_name');
    const email = read('email');
    const phone = read('phone');
    const terminals = Number(read('terminals'));
    const fleetSize = Number(read('fleet_size'));
    const currentProcess = read('current_process');
    const additionalRequirements = read('additional_requirements');

    if (
      fullName.length < 1 || fullName.length > nameLimit ||
      companyName.length < 1 || companyName.length > nameLimit ||
      email.length < 3 || email.length > emailLimit ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
      phone.length < 1 || phone.length > phoneLimit ||
      !isValidCount(terminals) || !isValidCount(fleetSize) ||
      currentProcess.length < 1 || currentProcess.length > messageLimit ||
      additionalRequirements.length > messageLimit
    ) {
      setStatus('error');
      setErrorMsg('Please check your details and enter whole numbers of at least 1 for terminals and fleet size.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      if (!supabase) throw new Error("Missing form configuration");
      const { error } = await supabase.from('demo_requests').insert({
        full_name: fullName,
        company_name: companyName,
        email,
        phone,
        terminals,
        fleet_size: fleetSize,
        current_process: currentProcess,
        additional_requirements: additionalRequirements || null,
      });

      if (error) throw error;
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or email me directly.');
    }
  };

  return (
    <section id="contact" className="relative bg-keo-subtle py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl leading-[1.05] text-keo-ink md:text-5xl lg:text-6xl">
              Request a demo
            </h2>
            <p className="mt-5 max-w-md text-lg text-keo-body leading-relaxed font-light">
              Tell us about your fleet and how you manage maintenance today. We’ll follow up by email.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="group inline-flex flex-wrap items-center gap-2 mt-8 text-sm text-keo-accent hover:text-keo-accent-hover transition-colors"
            >
              <span className="text-[10px] tracking-widest2 uppercase text-keo-secondary">
                Or email directly
              </span>
              <span className="border-b border-keo-border group-hover:border-keo-accent transition-colors">
                {contactEmail}
              </span>
              <ArrowUpRight size={14} aria-hidden="true" className="text-keo-secondary group-hover:text-keo-accent transition-colors" />
            </a>
          </div>

          <div className="lg:col-span-6">
            {status === 'success' ? (
              <div className="border border-keo-border bg-keo-surface p-8 md:p-10 text-center">
                <div role="status">
                  <CheckCircle2 size={32} aria-hidden="true" className="text-keo-accent mx-auto mb-4" />
                  <p className="font-display text-2xl text-keo-ink mb-2">Demo request sent.</p>
                  <p className="text-sm text-keo-body font-light">We’ll get back to you shortly.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 bg-keo-accent px-3 py-2 text-[10px] tracking-widest2 uppercase text-white hover:bg-keo-accent-hover transition-colors"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <fieldset disabled={status === 'submitting'} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {inputs.map(({ name, label, ...attributes }) => (
                      <div key={name}>
                        <label htmlFor={`demo-${name}`} className={labelClass}>{label}</label>
                        <input id={`demo-${name}`} name={name} required className={inputClass} {...attributes} />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label htmlFor="demo-current-process" className={labelClass}>
                      Current maintenance management process
                    </label>
                    <textarea
                      id="demo-current-process"
                      name="current_process"
                      required
                      maxLength={messageLimit}
                      rows={4}
                      className={inputClass}
                      placeholder="How do you manage maintenance today?"
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-additional-requirements" className={labelClass}>
                      Additional requirements (optional)
                    </label>
                    <textarea
                      id="demo-additional-requirements"
                      name="additional_requirements"
                      maxLength={messageLimit}
                      rows={4}
                      className={inputClass}
                    />
                  </div>

                  {status === 'error' && (
                    <div role="alert" className="flex items-center gap-2 text-sm text-keo-ink">
                      <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="flex items-center gap-3 bg-keo-accent text-white px-7 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={16} aria-hidden="true" className="motion-safe:animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        Request a Demo
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </fieldset>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
