export default function Modeling() {
  const images = [
    { src: '/images/image2.jpeg', label: 'Studio' },
    { src: '/images/image1.jpeg', label: 'B&W' },
    { src: '/images/F8691C96-E6E5-49C3-96C0-4A2A179A7B20 copy.JPG', label: 'Creative' },
    { src: '/images/image0 copy.jpeg', label: 'Travel' },
  ];

  return (
    <section id="modeling" className="relative bg-keo-deep grain py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-10 md:mb-14">
          <div className="lg:col-span-7">
            <p className="reveal text-[11px] tracking-widest3 uppercase text-keo-amber mb-6">
              Modeling
            </p>
            <h2 className="reveal reveal-delay-1 font-display text-5xl md:text-7xl lg:text-8xl text-keo-white leading-[1]">
              Modeling<span className="text-keo-amber">.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="reveal reveal-delay-2 text-base text-keo-mid leading-relaxed font-light max-w-sm">
              A collection of my modeling work.
            </p>
          </div>
        </div>

        {/* Editorial gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {images.map((img, i) => (
            <div
              key={img.src}
              className={`model-card reveal-scale reveal-delay-${Math.min(i + 1, 4)} group relative aspect-[3/4] overflow-hidden bg-keo-card`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:grayscale-[0.3]"
              />
              <div className="absolute inset-0 bg-keo-black/0 group-hover:bg-keo-black/50 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-keo-amber origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <span className="text-[10px] tracking-widest2 uppercase text-keo-white">
                  {img.label}
                </span>
                <span className="text-[10px] tracking-widest2 uppercase text-keo-amber">
                  0{i + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
