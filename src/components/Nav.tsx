import { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useContactModal } from '@/context/ContactModalContext';

type NavItem = {
  label: string;
  to: string;
  hash?: string;
  openModal?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', to: '/' },
  { label: 'AI AUTOMATION', to: '/', hash: 'automation' },
  { label: 'ABOUT ME', to: '/about-me' },
  { label: 'CONTACT', to: '/', openModal: true },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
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

    if (item.hash) {
      if (location.pathname === '/') {
        const el = document.getElementById(item.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(`/#${item.hash}`);
      }
    } else {
      navigate(item.to);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-keo-black/80 backdrop-blur-md border-b border-keo-border'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-xl md:text-2xl tracking-widest2 text-keo-white"
          >
            {'KEOAUTOMATION'}
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.hash ? `/#${item.hash}` : item.to}
                onClick={(e) => handleNavClick(e, item)}
                className="nav-link text-[10px] tracking-widest2 uppercase text-keo-light hover:text-keo-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => openModal()}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full border border-keo-border text-[10px] tracking-widest2 uppercase text-keo-light hover:text-keo-black hover:bg-keo-amber hover:border-keo-amber transition-all duration-300"
          >
            Get in Touch
          </button>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-keo-white p-2 -mr-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-keo-black md:hidden transition-opacity duration-400 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-5">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.label}
              href={item.hash ? `/#${item.hash}` : item.to}
              onClick={(e) => handleNavClick(e, item)}
              className="font-display text-2xl text-keo-white hover:text-keo-amber transition-colors"
              style={{
                transitionDelay: open ? `${i * 60}ms` : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'translateY(0)' : 'translateY(12px)',
                transitionProperty: 'opacity, transform, color',
                transitionDuration: '0.4s',
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
