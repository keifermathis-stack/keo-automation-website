export default function Quote() {
  return (
    <section className="relative bg-keo-surface py-20 md:py-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
        <p className="text-[11px] tracking-widest3 uppercase text-keo-accent mb-10">
          The Point
        </p>
        <blockquote className="font-display text-4xl md:text-6xl lg:text-7xl text-keo-ink leading-[1.15] max-w-5xl mx-auto">
          I'm trying to build systems that solve{' '}
          <span className="italic text-keo-accent">real problems</span>, save{' '}
          <span className="italic text-keo-accent">real time</span>, or create{' '}
          <span className="italic text-keo-accent">real value</span>.
          <br />
          AI is just the tool.
        </blockquote>
      </div>
    </section>
  );
}
