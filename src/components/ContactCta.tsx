import { ArrowDown } from 'lucide-react';
import { useContactModal } from '@/context/ContactModalContext';

export default function ContactCta() {
  const { open } = useContactModal();

  return (
    <section className="relative bg-keo-surface py-10 md:py-14">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <p className="text-[11px] tracking-widest3 uppercase text-keo-secondary mb-4">
            Just here for Business?
          </p>
          <button
            onClick={open}
            className="inline-flex items-center gap-3 font-display text-2xl md:text-3xl bg-keo-accent px-4 text-white transition-colors hover:bg-keo-accent-hover"
          >
            Skip to contact
            <span className="grid place-items-center w-10 h-10 rounded-full border border-white/40">
              <ArrowDown className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
