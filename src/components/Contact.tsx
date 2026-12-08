import { useState } from 'react';
import { ArrowUpRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { contactEmail } from '@/data/content';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (
      trimmedName.length < 1 ||
      trimmedName.length > 120 ||
      trimmedEmail.length < 3 ||
      trimmedEmail.length > 254 ||
      !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmedEmail) ||
      trimmedMessage.length < 1 ||
      trimmedMessage.length > 5000
    ) {
      setStatus('error');
      setErrorMsg('Please check your name, email, and message, then try again.');
      return;
    }

    const { error } = await supabase
      .from('contact_submissions')
      .insert({ name: trimmedName, email: trimmedEmail, message: trimmedMessage });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or email me directly.');
      return;
    }

    setStatus('success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative bg-keo-subtle py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-widest3 uppercase text-keo-accent mb-6">
              Contact
            </p>
            <h2 className="font-display text-5xl md:text-7xl lg:text-9xl text-keo-ink leading-[1] mb-8">
              Let's get your
              <br />
              time back<span className="text-keo-accent">.</span>
            </h2>
            <p className="text-lg text-keo-body leading-relaxed font-light max-w-md">
              If your business is losing calls, leads, or hours, let's talk.
              Let's build the system that fixes it.
            </p>

            <a
              href={`mailto:${contactEmail}`}
              className="group inline-flex items-center gap-2 mt-8 text-sm text-keo-accent hover:text-keo-accent-hover transition-colors"
            >
              <span className="text-[10px] tracking-widest2 uppercase text-keo-secondary">
                Or email directly
              </span>
              <span className="border-b border-keo-border group-hover:border-keo-accent transition-colors">
                {contactEmail}
              </span>
              <ArrowUpRight size={14} className="text-keo-secondary group-hover:text-keo-accent transition-colors" />
            </a>
          </div>

          <div className="lg:col-span-6 lg:pt-10">
            {status === 'success' ? (
              <div className="border border-keo-border bg-keo-surface p-8 md:p-10 text-center">
                <CheckCircle2 size={32} className="text-keo-accent mx-auto mb-4" />
                <p className="font-display text-2xl text-keo-ink mb-2">
                  Message sent.
                </p>
                <p className="text-sm text-keo-body font-light">
                  I'll get back to you shortly.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 bg-keo-accent px-3 py-2 text-[10px] tracking-widest2 uppercase text-white hover:bg-keo-accent-hover transition-colors"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-accent mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={status === 'submitting'}
                    className="w-full bg-transparent border-b border-keo-control focus:border-keo-accent transition-colors py-3 text-keo-ink placeholder-keo-secondary disabled:opacity-50"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-accent mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === 'submitting'}
                    className="w-full bg-transparent border-b border-keo-control focus:border-keo-accent transition-colors py-3 text-keo-ink placeholder-keo-secondary disabled:opacity-50"
                    placeholder="you@business.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-accent mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    maxLength={5000}
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={status === 'submitting'}
                    className="w-full bg-transparent border-b border-keo-control focus:border-keo-accent transition-colors py-3 text-keo-ink placeholder-keo-secondary resize-none disabled:opacity-50"
                    placeholder="What problem are you trying to solve?"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-sm text-keo-ink">
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex items-center gap-3 bg-keo-accent text-white px-7 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={16} className="motion-safe:animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
