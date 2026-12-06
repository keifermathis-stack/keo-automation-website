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

const labelClass = 'block text-[10px] tracking-widest2 uppercase text-keo-amber mb-2';
const inputClass = 'w-full bg-transparent border-b border-keo-border focus:border-keo-amber transition-colors py-3 text-keo-white placeholder-keo-dim/50 outline-none disabled:opacity-50';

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
    <section id="contact" className="relative bg-keo-deep grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl leading-[1.05] text-keo-white md:text-5xl lg:text-6xl">
              Request a demo
            </h2>
            <p className="mt-5 max-w-md text-lg text-keo-mid leading-relaxed font-light">
              Tell us about your fleet and how you manage maintenance today. We’ll follow up to schedule a walkthrough.
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="group inline-flex items-center gap-2 mt-8 text-sm text-keo-light hover:text-keo-amber transition-colors"
            >
              <span className="text-[10px] tracking-widest2 uppercase text-keo-dim">
                Or email directly
              </span>
              <span className="border-b border-keo-border group-hover:border-keo-amber transition-colors">
                {contactEmail}
              </span>
              <ArrowUpRight size={14} aria-hidden="true" className="text-keo-dim group-hover:text-keo-amber transition-colors" />
            </a>
          </div>

          <div className="lg:col-span-6">
            {status === 'success' ? (
              <div className="border border-keo-amber/40 bg-keo-card/50 p-8 md:p-10 text-center">
                <div role="status">
                  <CheckCircle2 size={32} aria-hidden="true" className="text-keo-amber mx-auto mb-4" />
                  <p className="font-display text-2xl text-keo-white mb-2">Demo request sent.</p>
                  <p className="text-sm text-keo-mid font-light">We’ll get back to you shortly.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-[10px] tracking-widest2 uppercase text-keo-dim hover:text-keo-amber transition-colors"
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
                    <div role="alert" className="flex items-center gap-2 text-sm text-red-400">
                      <AlertCircle size={16} aria-hidden="true" className="shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="group flex items-center gap-3 bg-keo-amber text-keo-black px-7 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={16} aria-hidden="true" className="motion-safe:animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        Request a Demo
                        <ArrowUpRight size={16} aria-hidden="true" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
