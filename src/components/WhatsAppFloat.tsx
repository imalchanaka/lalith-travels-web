import { useLocation } from 'react-router-dom';
import { bookingMessage, whatsappHref } from '../data';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppFloat() {
  const { pathname } = useLocation();
  if (pathname === '/contact') return null;

  return (
    <a
      href={whatsappHref(bookingMessage())}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-night/20 transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
