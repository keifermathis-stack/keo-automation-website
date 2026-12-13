import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useContactModal } from '@/context/ContactModalContext';

type NavItem = {
  label: string;
  to: string;
  openModal?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'AI Automation', to: '/ai-automation' },
  { label: 'Software Development', to: '/software-development' },
  { label: 'About Me', to: '/about-me' },
  { label: 'Contact', to: '/', openModal: true },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { open: openModal } = useContactModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    setOpen(false);

    if (item.openModal) {
      openModal();
      return;
    }

    navigate(item.to);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-keo-surface border-b transition-colors ${
          scrolled
            ? 'border-keo-border'
            : 'border-transparent'
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-xl md:text-2xl tracking-widest2 text-keo-ink"
          >
            <img
              src="/images/keo-automation-logo-mark.jpg"
              alt="Keo Automation logo"
              className="h-9 w-9 shrink-0 rounded-full"
            />
            <span className="font-['Montserrat',sans-serif] font-extrabold tracking-wide">KEO AUTOMATION</span>
          </Link>

          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.to}
                onClick={(e) => handleNavClick(e, item)}
                className="text-[10px] tracking-widest2 uppercase text-keo-accent hover:underline transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => openModal()}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full border border-keo-accent bg-keo-accent text-[10px] tracking-widest2 uppercase text-white hover:bg-keo-accent-hover transition-colors"
          >
            Get in Touch
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden bg-keo-accent text-white p-2 -mr-2 hover:bg-keo-accent-hover transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-keo-surface md:hidden ${
          open ? 'visible' : 'invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.to}
              onClick={(e) => handleNavClick(e, item)}
              className="font-display text-2xl text-keo-accent hover:underline"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
