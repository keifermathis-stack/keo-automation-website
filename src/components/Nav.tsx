import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { pages } from '@/routes';
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b">
      <div className="wrap flex flex-wrap items-center justify-between py-5">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 font-['Montserrat',sans-serif] font-extrabold tracking-wide text-sm sm:text-lg"
        >
          <img
            src="/images/keo-automation-logo-mark.jpg"
            alt=""
            className="w-9 rounded-full"
          />
          KEO AUTOMATION
        </Link>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className="lg:hidden p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={
            (open ? 'flex' : 'hidden') +
            ' lg:flex flex-col lg:flex-row lg:items-center w-full lg:w-auto mt-4 lg:mt-0 lg:gap-7 font-medium text-sm'
          }
        >
          {pages.map(
            ([path, label]) =>
              label && (
                <NavLink
                  key={path}
                  to={path}
                  onClick={() => setOpen(false)}
                  className={
                    label === 'Contact'
                      ? 'action'
                      : 'py-3 hover:text-blue-800 aria-[current=page]:text-blue-800'
                  }
                >
                  {label}
                </NavLink>
              ),
          )}
        </nav>
      </div>
    </header>
  );
}
