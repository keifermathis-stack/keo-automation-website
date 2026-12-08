export default function Footer() {
  return (
    <footer className="relative bg-keo-surface border-t border-keo-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="font-display text-2xl md:text-3xl tracking-widest2 text-keo-ink">
            KEOAUTOMATION
          </p>

          <p className="text-[11px] tracking-widest2 uppercase text-keo-secondary order-3 md:order-2">
            © 2026 Keo Automation
          </p>
        </div>
      </div>
    </footer>
  );
}
