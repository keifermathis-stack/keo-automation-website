export default function Quote() {
  return (
    <section className="relative bg-keo-black grain py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
        <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-10">
          The Point
        </p>
        <blockquote className="reveal reveal-delay-1 font-display text-4xl md:text-6xl lg:text-7xl text-keo-white leading-[1.15] max-w-5xl mx-auto">
          I'm trying to build systems that solve{' '}
          <span className="italic text-keo-amber">real problems</span>, save{' '}
          <span className="italic text-keo-amber">real time</span>, or create{' '}
          <span className="italic text-keo-amber">real value</span>.
          <br />
          AI is just the tool.
        </blockquote>
      </div>
    </section>
  );
}
