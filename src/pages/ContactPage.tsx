import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import { CONTACT, bookingMessage, customTripMessage, findTour, whatsappHref } from '../data';
import type { CustomTripRequest } from '../data';
import PageHero from '../components/PageHero';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function ContactPage() {
  const [params] = useSearchParams();
  const search = params.toString();
  const customRequest = useMemo<CustomTripRequest | null>(() => {
    const current = new URLSearchParams(search);
    if (current.get('custom') !== '1') return null;
    return {
      base: current.get('base') || undefined,
      places: (current.get('places') || '').split('|').filter(Boolean),
      nights: current.get('nights') || '',
      pace: current.get('pace') || '',
      stay: current.get('stay') || '',
      interests: (current.get('interests') || '').split('|').filter(Boolean),
      wishes: current.get('wishes') || '',
    };
  }, [search]);
  const isCustom = customRequest !== null;
  const tour = isCustom ? undefined : findTour(new URLSearchParams(search).get('package'));
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [note, setNote] = useState('');

  useEffect(() => {
    document.title = 'Contact | La.Litha Tours';
  }, []);

  useEffect(() => {
    setNote(customRequest?.wishes ?? '');
    setSent(false);
  }, [search, customRequest]);

  const whatsAppMessage = useMemo(() => {
    const details = { name, date, travellers, note };
    return customRequest ? customTripMessage(customRequest, details) : bookingMessage(tour, details);
  }, [customRequest, tour, name, date, travellers, note]);

  const openWhatsApp = (message: string) => {
    window.open(whatsappHref(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    openWhatsApp(whatsAppMessage);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={isCustom ? 'Your custom trip has no price yet' : 'Call us, or send the booking on WhatsApp'}
        text={
          isCustom
            ? 'Send the plan on WhatsApp. We calculate the cost and any other charges in that chat.'
            : 'Tell us the package and your dates. We reply with availability and a clear quote.'
        }
        image="https://images.pexels.com/photos/34861076/pexels-photo-34861076.jpeg?auto=compress&cs=tinysrgb&w=1800"
        imageAlt="Sri Lankan coast at sunset"
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            {isCustom && customRequest ? (
              <article className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-sand-200">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-spice-600">Custom trip</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ocean-950">Price not set</h2>
                <p className="mt-2 text-sm leading-relaxed text-night/70">
                  The cost, hotels, tickets, and any other charges are calculated after the WhatsApp
                  chat. Nothing on this page is a quotation.
                </p>
                <ul className="mt-4 space-y-1 text-sm text-night/75">
                  <li>
                    {findTour(customRequest.base)
                      ? `Starts from ${findTour(customRequest.base)?.name}`
                      : 'New route'}
                  </li>
                  <li>{customRequest.nights ? `${customRequest.nights} nights` : 'Nights flexible'}</li>
                  <li>{customRequest.pace} pace · {customRequest.stay}</li>
                  {customRequest.places.length > 0 && <li>{customRequest.places.join(', ')}</li>}
                </ul>
                <Link to="/customize" className="mt-4 inline-block text-sm font-semibold text-ocean-700">
                  Edit this plan
                </Link>
              </article>
            ) : tour ? (
              <article className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-sand-200">
                <img src={tour.image} alt="" className="h-40 w-full object-cover" />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-spice-600">
                    You are booking
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-ocean-950">{tour.name}</h2>
                  <p className="mt-1 text-sm text-night/60">{tour.duration}</p>
                  <p className="mt-3 font-display text-3xl font-semibold text-spice-600">{tour.price}</p>
                  <p className="text-xs font-medium uppercase tracking-wider text-night/50">{tour.priceBasis}</p>
                  <Link to={`/tours?package=${tour.slug}`} className="mt-4 inline-block text-sm font-semibold text-ocean-700">
                    Review package details
                  </Link>
                </div>
              </article>
            ) : (
              <div className="rounded-3xl bg-sand-100 p-6">
                <p className="font-display text-xl font-semibold text-ocean-950">No package selected yet</p>
                <p className="mt-2 text-sm leading-relaxed text-night/65">
                  Choose a priced package, or build a custom route. A custom trip has no price until
                  we calculate it on WhatsApp.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold">
                  <Link to="/tours" className="text-ocean-700">
                    Browse tour packages
                  </Link>
                  <Link to="/customize" className="text-ocean-700">
                    Customize a trip
                  </Link>
                </div>
              </div>
            )}

            <a
              href={`tel:${CONTACT.phoneIntl}`}
              className="flex items-center gap-4 rounded-3xl bg-ocean-950 p-6 text-white transition-transform hover:-translate-y-0.5"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-spice-400 text-night">
                <Phone className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                  Call this number
                </span>
                <span className="mt-1 block font-display text-3xl font-semibold">{CONTACT.phoneDisplay}</span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => openWhatsApp(whatsAppMessage)}
              className="flex w-full items-center gap-4 rounded-3xl bg-[#25D366] p-6 text-left text-white transition-transform hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <WhatsAppIcon className="h-7 w-7" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-white/80">
                  Chat on WhatsApp
                </span>
                <span className="mt-1 block font-display text-2xl font-semibold">{CONTACT.phoneDisplay}</span>
              </span>
            </button>

            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-4 rounded-3xl bg-white p-6 ring-1 ring-sand-200"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sand-100 text-ocean-800">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-night/50">Email</span>
                <span className="mt-1 block font-semibold text-ocean-950">{CONTACT.email}</span>
              </span>
            </a>
          </div>

          <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-7 shadow-xl shadow-night/5 ring-1 ring-sand-200 sm:p-10">
            <h2 className="font-display text-3xl font-semibold text-ocean-950">
              {isCustom ? 'Send the custom plan on WhatsApp' : 'Send your details on WhatsApp'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-night/60">
              {isCustom
                ? 'Add your name and dates. The message asks us to calculate the cost and other charges in the chat. It does not include a price.'
                : `Add your name and dates. We open WhatsApp with the message ready, including${
                    tour ? ` the ${tour.name} package` : ' your trip notes'
                  }.`}
            </p>

            <div className="mt-8 space-y-5">
              <label className="block text-sm font-semibold text-night/80">
                Your name
                <input
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-night/80">
                  Travel date
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
                  />
                </label>
                <label className="block text-sm font-semibold text-night/80">
                  Travellers
                  <input
                    required
                    min={1}
                    type="number"
                    value={travellers}
                    onChange={(event) => setTravellers(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-night/80">
                Personal note
                <textarea
                  rows={3}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Anything we should know before we reply..."
                  className="mt-2 w-full resize-none rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
                />
              </label>

              <WhatsAppPreview message={whatsAppMessage} />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1ebe5d]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {isCustom ? 'Calculate cost on WhatsApp' : 'Book on WhatsApp'}
              </button>

              {sent && (
                <p className="flex items-start gap-2 rounded-2xl bg-leaf-500/10 px-4 py-3 text-sm text-leaf-600">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  WhatsApp should be open with your message. If it did not, call {CONTACT.phoneDisplay}.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function WhatsAppPreview({ message }: { message: string }) {
  const lines = message.split('\n');
  return (
    <div className="rounded-3xl bg-[#efeae2] p-4">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#667781]">
        WhatsApp message
      </p>
      <div className="ml-8 whitespace-pre-wrap rounded-2xl rounded-tr-md bg-[#d9fdd3] px-4 py-3 text-sm leading-relaxed text-[#111b21] shadow-sm">
        {lines.map((line, index) => (
          <span key={`${index}-${line}`}>
            <WhatsAppLine text={line} />
            {index < lines.length - 1 ? '\n' : null}
          </span>
        ))}
      </div>
    </div>
  );
}

function WhatsAppLine({ text }: { text: string }) {
  const parts = text.split(/(\*[^*\n]+\*|_[^_\n]+_)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <strong key={index} className="font-semibold">
              {part.slice(1, -1)}
            </strong>
          );
        }
        if (part.startsWith('_') && part.endsWith('_') && part.length > 2) {
          return <em key={index}>{part.slice(1, -1)}</em>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
