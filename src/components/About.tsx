export default function About() {
  return (
    <section id="about" className="relative bg-keo-black grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Image */}
          <div className="lg:col-span-5 reveal-scale">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="/images/image0_(1) copy.jpeg"
                alt="Keifer in a parking garage"
                className="w-full h-full object-cover scale-x-[-1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-keo-black/40 to-transparent" />
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7 lg:pt-10">
            <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
              About Me
            </p>

            <h2 className="reveal reveal-delay-1 font-display text-5xl md:text-7xl lg:text-8xl text-keo-white leading-[1.05] mb-10">
              I'm Keifer<span className="text-keo-amber">.</span>
            </h2>

            <div className="space-y-6 max-w-xl">
              <p className="reveal reveal-delay-2 text-lg md:text-xl text-keo-light leading-relaxed font-light">
                I build AI systems that answer calls, book appointments, and
                capture leads — so the phone never gets missed and the
                calendar stays full without someone babysitting it.
              </p>

              <p className="reveal reveal-delay-3 text-base md:text-lg text-keo-mid leading-relaxed font-light">
                I'm not interested in tech for its own sake. I focus on systems
                that solve real problems and save real time — the kind that
                pays for itself within the first month.
              </p>

              <p className="reveal reveal-delay-4 text-base md:text-lg text-keo-mid leading-relaxed font-light">
                I work directly with owners, not through a team of account
                managers. And I measure the work by one thing: the time and
                money it saves the business.
              </p>
            </div>

            <div className="reveal reveal-delay-4 mt-12 flex flex-wrap gap-3">
              {['Founder', 'AI Systems', 'Automation'].map((t) => (
                <span
                  key={t}
                  className="text-[10px] tracking-widest2 uppercase text-keo-light border border-keo-border px-4 py-2"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
