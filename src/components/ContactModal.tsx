import { useState, useEffect, useRef } from 'react';
import { X, ArrowUpRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useContactModal } from '@/context/ContactModalContext';
import { contactEmail } from '@/data/content';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactModal() {
  const { isOpen, close } = useContactModal();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    const timer = setTimeout(() => firstFieldRef.current?.focus(), 100);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(timer);
    };
  }, [isOpen, close]);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setEmail('');
      setMessage('');
      setStatus('idle');
      setErrorMsg('');
    }
  }, [isOpen]);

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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
      onClick={close}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-200/80" />

      {/* Panel */}
      <div
        className="relative z-10 w-full max-w-lg bg-keo-surface border border-keo-border max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 md:p-10">
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="text-[11px] tracking-widest3 uppercase text-keo-accent mb-3">
                Contact
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-keo-ink leading-[1.1]">
                Let's get your
                <br />
                time back<span className="text-keo-accent">.</span>
              </h2>
            </div>
            <button
              onClick={close}
              aria-label="Close"
              className="bg-keo-accent text-white hover:bg-keo-accent-hover transition-colors -mt-1 -mr-1 p-1"
            >
              <X size={22} />
            </button>
          </div>

          {status === 'success' ? (
            <div className="border border-keo-border bg-keo-surface p-8 text-center">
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
            <>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="modal-contact-name"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-accent mb-2"
                  >
                    Name
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="modal-contact-name"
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
                    htmlFor="modal-contact-email"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-accent mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="modal-contact-email"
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
                    htmlFor="modal-contact-message"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-accent mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="modal-contact-message"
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

              <a
                href={`mailto:${contactEmail}`}
                className="group inline-flex items-center gap-2 mt-6 text-sm text-keo-accent hover:text-keo-accent-hover transition-colors"
              >
                <span className="text-[10px] tracking-widest2 uppercase text-keo-secondary">
                  Or email directly
                </span>
                <span className="border-b border-keo-border group-hover:border-keo-accent transition-colors">
                  {contactEmail}
                </span>
                <ArrowUpRight size={14} className="text-keo-secondary group-hover:text-keo-accent transition-colors" />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
