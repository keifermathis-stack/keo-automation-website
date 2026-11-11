import { ArrowDown } from 'lucide-react';
import { useContactModal } from '@/context/ContactModalContext';

export default function ContactCta() {
  const { open } = useContactModal();

  return (
    <section className="relative bg-keo-black grain py-10 md:py-14">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col items-center text-center">
          <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-dim mb-4">
            Just here for Business?
          </p>
          <button
            onClick={open}
            className="group inline-flex items-center gap-3 font-display text-2xl md:text-3xl text-keo-white transition-colors duration-300 hover:text-keo-amber"
          >
            Skip to contact
            <span className="grid place-items-center w-10 h-10 rounded-full border border-keo-border text-keo-amber transition-all duration-300 group-hover:border-keo-amber group-hover:translate-y-1">
              <ArrowDown className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
