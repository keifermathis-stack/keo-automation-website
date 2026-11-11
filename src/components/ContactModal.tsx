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
      <div className="absolute inset-0 bg-keo-black/80 backdrop-blur-sm modal-fade-in" />

      {/* Panel */}
      <div
        className="relative z-10 w-full max-w-lg bg-keo-deep grain border border-keo-border modal-scale-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8 md:p-10">
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className="text-[11px] tracking-widest3 uppercase text-keo-amber mb-3">
                Contact
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-keo-white leading-[1.1]">
                Let's get your
                <br />
                time back<span className="text-keo-amber">.</span>
              </h2>
            </div>
            <button
              onClick={close}
              aria-label="Close"
              className="text-keo-dim hover:text-keo-amber transition-colors -mt-1 -mr-1 p-1"
            >
              <X size={22} />
            </button>
          </div>

          {status === 'success' ? (
            <div className="border border-keo-amber/40 bg-keo-card/50 p-8 text-center">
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
            <>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="modal-contact-name"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-amber mb-2"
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
                    className="w-full bg-transparent border-b border-keo-border focus:border-keo-amber transition-colors py-3 text-keo-white placeholder-keo-dim/50 outline-none disabled:opacity-50"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-contact-email"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-amber mb-2"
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
                    className="w-full bg-transparent border-b border-keo-border focus:border-keo-amber transition-colors py-3 text-keo-white placeholder-keo-dim/50 outline-none disabled:opacity-50"
                    placeholder="you@business.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-contact-message"
                    className="block text-[10px] tracking-widest2 uppercase text-keo-amber mb-2"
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

              <a
                href={`mailto:${contactEmail}`}
                className="group inline-flex items-center gap-2 mt-6 text-sm text-keo-light hover:text-keo-amber transition-colors"
              >
                <span className="text-[10px] tracking-widest2 uppercase text-keo-dim">
                  Or email directly
                </span>
                <span className="border-b border-keo-border group-hover:border-keo-amber transition-colors">
                  {contactEmail}
                </span>
                <ArrowUpRight size={14} className="text-keo-dim group-hover:text-keo-amber transition-colors" />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
