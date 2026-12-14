import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Compass } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '../data';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? 'bg-sand-50/95 shadow-lg shadow-night/5 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
              solid ? 'bg-ocean-700 text-white' : 'bg-white/15 text-white backdrop-blur'
            }`}
          >
            <Compass className="h-6 w-6" />
          </span>
          <span
            className={`font-display text-xl font-semibold tracking-wide transition-colors ${
              solid ? 'text-ocean-900' : 'text-white'
            }`}
          >
            La.Litha Tours
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? solid
                      ? 'bg-ocean-700 text-white'
                      : 'bg-white/20 text-white'
                    : solid
                      ? 'text-night/70 hover:bg-ocean-50 hover:text-ocean-700'
                      : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={`tel:${CONTACT.phoneIntl}`}
            className={`ml-2 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg ${
              solid
                ? 'bg-ocean-700 text-white hover:bg-ocean-800'
                : 'bg-spice-400 text-night hover:bg-spice-500'
            }`}
          >
            <Phone className="h-4 w-4" />
            {CONTACT.phoneDisplay}
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className={`rounded-lg p-2 lg:hidden ${solid ? 'text-ocean-900' : 'text-white'}`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-sand-200 bg-sand-50 px-5 pb-6 pt-2 shadow-xl lg:hidden">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-3 font-medium ${
                  isActive ? 'bg-ocean-50 text-ocean-700' : 'text-night/80 hover:bg-ocean-50 hover:text-ocean-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={`tel:${CONTACT.phoneIntl}`}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-ocean-700 px-5 py-3 font-semibold text-white"
          >
            <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-2 flex items-center justify-center gap-2 rounded-full border border-sand-300 px-5 py-3 text-sm text-night/70"
          >
            <Mail className="h-4 w-4" /> {CONTACT.email}
          </a>
        </div>
      )}
    </header>
  );
}
