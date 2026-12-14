import { Link } from 'react-router-dom';
import { Compass, Mail, Phone } from 'lucide-react';
import { CONTACT, NAV_LINKS, bookingMessage, whatsappHref } from '../data';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  return (
    <footer className="bg-night text-white/70">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ocean-700 text-white">
                <Compass className="h-6 w-6" />
              </span>
              <span className="font-display text-xl font-semibold text-white">La.Litha Tours</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              A family-run Sri Lankan tour operator crafting private, tailor-made journeys across
              the island for over fifteen years.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-spice-400">Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-spice-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-spice-400">Contact</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={`tel:${CONTACT.phoneIntl}`}
                  className="flex items-center gap-3 transition-colors hover:text-spice-400"
                >
                  <Phone className="h-4 w-4 text-spice-400" /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref(bookingMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-spice-400"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 break-all transition-colors hover:text-spice-400"
                >
                  <Mail className="h-4 w-4 text-spice-400" /> {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CONTACT.name}. All rights reserved.
          </p>
          <p className="text-white/50">Crafted with love in Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
