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
    <section id="contact" className="relative bg-keo-deep grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-6">
            <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
              Contact
            </p>
            <h2 className="reveal reveal-delay-1 font-display text-5xl md:text-7xl lg:text-9xl text-keo-white leading-[1] mb-8">
              Let's get your
              <br />
              time back<span className="text-keo-amber">.</span>
            </h2>
            <p className="reveal reveal-delay-2 text-lg text-keo-mid leading-relaxed font-light max-w-md">
              If your business is losing calls, leads, or hours, let's talk.
              Let's build the system that fixes it.
            </p>

            <a
              href={`mailto:${contactEmail}`}
              className="reveal reveal-delay-3 group inline-flex items-center gap-2 mt-8 text-sm text-keo-light hover:text-keo-amber transition-colors"
            >
              <span className="text-[10px] tracking-widest2 uppercase text-keo-dim">
                Or email directly
              </span>
              <span className="border-b border-keo-border group-hover:border-keo-amber transition-colors">
                {contactEmail}
              </span>
              <ArrowUpRight size={14} className="text-keo-dim group-hover:text-keo-amber transition-colors" />
            </a>
          </div>

          <div className="lg:col-span-6 lg:pt-10">
            {status === 'success' ? (
              <div className="reveal border border-keo-amber/40 bg-keo-card/50 p-8 md:p-10 text-center">
                <CheckCircle2 size={32} className="text-keo-amber mx-auto mb-4" />
                <p className="font-display text-2xl text-keo-white mb-2">
                  Message sent.
                </p>
                <p className="text-sm text-keo-mid font-light">
                  I'll get back to you shortly.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-[10px] tracking-widest2 uppercase text-keo-dim hover:text-keo-amber transition-colors"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-amber mb-2"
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
                    className="w-full bg-transparent border-b border-keo-border focus:border-keo-amber transition-colors py-3 text-keo-white placeholder-keo-dim/50 outline-none disabled:opacity-50"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-amber mb-2"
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
                    className="w-full bg-transparent border-b border-keo-border focus:border-keo-amber transition-colors py-3 text-keo-white placeholder-keo-dim/50 outline-none disabled:opacity-50"
                    placeholder="you@business.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-amber mb-2"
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
                    className="w-full bg-transparent border-b border-keo-border focus:border-keo-amber transition-colors py-3 text-keo-white placeholder-keo-dim/50 outline-none resize-none disabled:opacity-50"
                    placeholder="What problem are you trying to solve?"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-sm text-red-400">
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="group flex items-center gap-3 bg-keo-amber text-keo-black px-7 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
