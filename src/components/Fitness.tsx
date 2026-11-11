export default function Fitness() {
  return (
    <section id="fitness" className="relative bg-keo-black grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 lg:order-2 reveal-left">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/images/image5 copy.png"
                alt="Gym mirror"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-keo-black/40 to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-1">
            <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
              Fitness
            </p>
            <h3 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl lg:text-6xl text-keo-white mb-6">
              Fitness <span className="text-keo-amber">/</span> Body
            </h3>
            <p className="reveal reveal-delay-2 text-lg text-keo-light leading-relaxed font-light mb-6 max-w-md">
              Fitness has always been an important part of my life. I train
              consistently, take my health seriously, and enjoy pushing myself
              physically.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
