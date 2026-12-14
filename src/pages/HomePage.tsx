import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Clock, MapPin, Phone, Star } from 'lucide-react';
import {
  BOOKING_STEPS,
  CONTACT,
  DESTINATIONS,
  MARQUEE_ITEMS,
  TESTIMONIALS,
  TOURS,
} from '../data';
import { Reveal } from '../components/Reveal';
import WhyUs from '../components/WhyUs';

const HERO_IMAGE =
  'https://images.pexels.com/photos/11629009/pexels-photo-11629009.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function HomePage() {
  useEffect(() => {
    document.title = 'La.Litha Tours | Discover Sri Lanka';
  }, []);

  return (
    <>
      <section className="relative flex min-h-screen flex-col overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Sri Lankan beach at sunset" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-night/75 via-night/45 to-night/85" />
        </div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-36 text-center sm:px-8">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-spice-400 text-spice-400" />
            Authentic Sri Lankan Journeys
          </span>

          <h1
            className="animate-fade-up mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.08] text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '120ms' }}
          >
            Discover the Pearl of the <span className="italic text-spice-400">Indian Ocean</span>
          </h1>

          <p
            className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-white/85"
            style={{ animationDelay: '240ms' }}
          >
            Ancient rock fortresses, misty tea hills, and golden beaches — private journeys
            arranged by people who call this island home.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-col items-center gap-4 sm:flex-row"
            style={{ animationDelay: '360ms' }}
          >
            <Link
              to="/tours"
              className="rounded-full bg-spice-400 px-8 py-4 text-sm font-bold uppercase tracking-wider text-night shadow-xl shadow-spice-600/30 transition-all hover:-translate-y-0.5 hover:bg-spice-500"
            >
              Explore Tour Packages
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 py-4 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20"
            >
              <Phone className="h-4 w-4" /> Book on {CONTACT.phoneDisplay}
            </Link>
          </div>

          <dl
            className="animate-fade-up mt-16 grid w-full max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4"
            style={{ animationDelay: '480ms' }}
          >
          </dl>
        </div>

        <div className="relative overflow-hidden border-t border-white/10 bg-night/40 py-4 backdrop-blur">
          <div className="flex w-max animate-marquee gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="whitespace-nowrap font-display text-sm uppercase tracking-[0.25em] text-white/60"
              >
                {item}
                <span className="ml-10 text-spice-400">*</span>
              </span>
            ))}
          </div>
        </div>

        <Link
          to="/about"
          aria-label="Go to about page"
          className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 text-white/60 md:block"
        >
          <ChevronDown className="h-7 w-7 animate-bounce" />
        </Link>
      </section>

      <section className="bg-sand-100 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-3">
          {BOOKING_STEPS.map((item) => (
            <Reveal key={item.step}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-sand-200">
                <p className="font-display text-3xl font-semibold text-spice-500">{item.step}</p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-ocean-950">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-night/65">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-spice-600">Where we take you</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ocean-950">Places worth the journey</h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ocean-700"
            >
              All destinations <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DESTINATIONS.slice(0, 3).map((dest) => (
              <Link
                key={dest.name}
                to="/destinations"
                className="group relative block h-80 overflow-hidden rounded-3xl"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-spice-400">
                    <MapPin className="h-3.5 w-3.5" /> {dest.region}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{dest.name}</h3>
                  <p className="mt-1 text-sm text-white/75">{dest.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ocean-950 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-spice-400">Packages</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-white">Start with a favourite route</h2>
              <p className="mt-4 text-white/65">
                Prices start from US$799 upwards, per person. Open a package for the full day-by-day plan, then book it from the contact page.
              </p>
            </div>
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-spice-400"
            >
              All tour packages <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TOURS.slice(0, 3).map((tour) => (
              <article key={tour.slug} className="overflow-hidden rounded-3xl bg-white">
                <img src={tour.image} alt={tour.name} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ocean-700">
                    <Clock className="h-3.5 w-3.5" /> {tour.duration}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ocean-950">{tour.name}</h3>
                  <p className="mt-2 font-display text-xl font-semibold text-spice-600">
                    {tour.price} <span className="text-sm font-medium text-night/50">per person</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-night/65">{tour.summary}</p>
                  <Link
                    to={`/tours?package=${tour.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ocean-700"
                  >
                    View package details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-white/15 px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-white/75">
              Need a different route? Build a custom trip. The cost is calculated on WhatsApp, not listed here.
            </p>
            <Link
              to="/customize"
              className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-ocean-900"
            >
              Customize a trip
            </Link>
          </div>
        </div>
      </section>

      <WhyUs />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-spice-600">Traveller stories</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ocean-950">
              “{TESTIMONIALS[0].text}”
            </h2>
            <p className="mt-5 text-sm font-semibold text-night/70">
              {TESTIMONIALS[0].name} · {TESTIMONIALS[0].origin}
            </p>
            <Link
              to="/testimonials"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ocean-700 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white"
            >
              Read testimonials <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-3xl bg-ocean-950 p-8 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-spice-400">Ready when you are</p>
            <h2 className="mt-3 font-display text-3xl font-semibold">Call or message us to hold your dates</h2>
            <a href={`tel:${CONTACT.phoneIntl}`} className="mt-6 block font-display text-4xl font-semibold text-spice-400">
              {CONTACT.phoneDisplay}
            </a>
            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-ocean-900"
            >
              Go to contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
