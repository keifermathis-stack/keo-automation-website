import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-keo-black grain"
    >
      {/* Background portrait — positioned right, contained so the full face/jaw is visible */}
      <div className="absolute inset-0 flex justify-end">
        <img
          src="/images/image7.jpeg"
          alt="Keifer Mathis portrait"
          className="h-full w-full md:w-[55%] lg:w-[48%] object-contain object-right opacity-70 fade-in-slow scale-x-[-1]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-keo-black via-keo-black/40 md:via-keo-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-keo-black/50 via-transparent to-keo-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10 max-w-[1400px] mx-auto">
        <h1 className="fade-in font-display text-[14vw] leading-[0.9] md:text-[8vw] lg:text-[7rem] text-keo-white tracking-tight max-w-3xl">
          Never miss <span className="text-keo-amber">another call.</span>
        </h1>

        <div className="fade-in mt-8 md:mt-10 max-w-2xl">
          <p className="text-base md:text-lg text-keo-light leading-relaxed font-light">
            Keo Automation builds AI systems that answer every call, book every
            appointment, and give you your time back.
          </p>
        </div>

        <a
          href="#contact"
          className="fade-in group mt-10 inline-flex items-center gap-3 bg-keo-amber text-keo-black px-8 py-4 text-[11px] tracking-widest2 uppercase font-medium hover:bg-keo-white transition-colors w-fit"
        >
          Book a free call
          <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-widest2 uppercase text-keo-dim">Scroll</span>
        <ArrowDown size={14} className="text-keo-amber scroll-pulse" />
      </div>
    </section>
  );
}
