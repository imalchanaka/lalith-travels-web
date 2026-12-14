import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Clock, MapPinned, X } from 'lucide-react';
import { findTour, TOURS } from '../data';
import type { TourPackage } from '../data';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export default function ToursPage() {
  const [params] = useSearchParams();
  const requested = params.get('package');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(requested);
  const selected = findTour(selectedSlug);

  useEffect(() => {
    document.title = 'Tours | La.Litha Tours';
  }, []);

  useEffect(() => {
    if (requested && findTour(requested)) {
      setSelectedSlug(requested);
    }
  }, [requested]);

  useEffect(() => {
    if (!selectedSlug) return;
    const timer = window.setTimeout(() => {
      document.getElementById('package-details')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [selectedSlug]);

  return (
    <>
      <PageHero
        eyebrow="Tour packages"
        title="Choose a route, then read the days below"
        text="Six private-vehicle journeys. Every package shows a starting price, from US$799 upwards, per person for four travellers sharing. Open a package for the route and the day-by-day plan."
        image="https://images.pexels.com/photos/34927580/pexels-photo-34927580.jpeg?auto=compress&cs=tinysrgb&w=1800"
        imageAlt="Coastal Sri Lanka"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-ocean-950 px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-spice-400">Custom trip</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Change the route to suit the client</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
                Pick places, nights, and the style of stay. A customized trip has no price on this
                site. The cost and other charges are calculated after the WhatsApp chat.
              </p>
            </div>
            <Link
              to="/customize"
              className="shrink-0 rounded-full bg-spice-400 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-night"
            >
              Customize a trip
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {TOURS.map((tour, i) => {
              const active = tour.slug === selectedSlug;
              return (
                <Reveal key={tour.slug} delay={(i % 3) * 80}>
                  <article
                    className={`flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg shadow-night/5 ring-1 transition-all ${
                      active ? 'ring-2 ring-spice-500' : 'ring-sand-200'
                    }`}
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img src={tour.image} alt={tour.name} className="h-full w-full object-cover" />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-night/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
                        <Clock className="h-3.5 w-3.5 text-spice-400" />
                        {tour.duration}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-display text-2xl font-semibold text-ocean-950">{tour.name}</h2>
                      <p className="mt-2 font-display text-2xl font-semibold text-spice-600">{tour.price}</p>
                      <p className="text-xs font-medium uppercase tracking-wider text-night/50">{tour.priceBasis}</p>
                      <p className="mt-2 text-sm text-ocean-700">{tour.bestFor}</p>
                      <ul className="mt-4 flex-1 space-y-2">
                        {tour.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-night/70">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => setSelectedSlug(tour.slug)}
                        className={`mt-6 rounded-full px-6 py-3 text-sm font-bold transition-colors ${
                          active
                            ? 'bg-spice-400 text-night'
                            : 'border-2 border-ocean-700 text-ocean-700 hover:bg-ocean-700 hover:text-white'
                        }`}
                      >
                        {active ? 'Details shown below' : 'View package details'}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div id="package-details" className="scroll-mt-28">
            {selected ? (
              <PackageDetails tour={selected} />
            ) : (
              <p className="mt-12 rounded-3xl border border-dashed border-sand-300 bg-sand-100 px-6 py-10 text-center text-night/60">
                Select a package above. The full day-by-day details open here, and Book Now takes you
                to our phone number and WhatsApp.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function PackageDetails({ tour }: { tour: TourPackage }) {
  return (
    <article className="mt-14 overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-night/10 ring-1 ring-sand-200">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        <img src={tour.image} alt={tour.name} className="h-72 w-full object-cover lg:h-full" />
        <div className="p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-spice-600">Package details</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ocean-950">{tour.name}</h2>
          <p className="mt-3 font-display text-4xl font-semibold text-spice-600">{tour.price}</p>
          <p className="mt-1 text-sm font-medium text-night/60">{tour.priceBasis}</p>
          <p className="mt-3 inline-flex flex-wrap items-center gap-2 text-sm font-semibold text-ocean-700">
            <Clock className="h-4 w-4" /> {tour.duration}
            <span className="text-night/30">·</span>
            <MapPinned className="h-4 w-4" /> {tour.bestFor}
          </p>
          <p className="mt-5 leading-relaxed text-night/75">{tour.summary}</p>
          <p className="mt-4 text-sm leading-relaxed text-night/70">
            <span className="font-semibold text-ocean-950">Route. </span>
            {tour.route}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-night/70">
            <span className="font-semibold text-ocean-950">Overnights. </span>
            {tour.overnights}
          </p>
          <p className="mt-4 rounded-2xl bg-sand-100 px-4 py-3 text-sm text-night/70">
            Land only. International flights are not included. Book Now opens Contact with this
            package and price, so you can call or send it on WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/contact?package=${tour.slug}`}
              className="inline-flex rounded-full bg-spice-400 px-8 py-4 text-sm font-bold uppercase tracking-wider text-night shadow-lg transition-all hover:-translate-y-0.5 hover:bg-spice-500"
            >
              Book Now
            </Link>
            <Link
              to={`/customize?base=${tour.slug}`}
              className="inline-flex rounded-full border-2 border-ocean-700 px-8 py-4 text-sm font-bold uppercase tracking-wider text-ocean-700"
            >
              Customize
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-10 border-t border-sand-200 p-7 sm:p-10 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-semibold text-ocean-950">Day by day</h3>
          <ol className="mt-6 space-y-6">
            {tour.itinerary.map((day) => (
              <li key={day.day} className="relative border-l-2 border-spice-400/50 pl-5">
                <p className="text-xs font-bold uppercase tracking-wider text-spice-600">{day.day}</p>
                <p className="mt-1 font-display text-lg font-semibold text-ocean-950">{day.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-night/70">{day.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="font-display text-2xl font-semibold text-ocean-950">What’s included</h3>
          <ul className="mt-6 space-y-3">
            {tour.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-night/75">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-500/15 text-leaf-600">
                  <Check className="h-4 w-4" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-display text-2xl font-semibold text-ocean-950">Not included</h3>
          <ul className="mt-6 space-y-3">
            {tour.excludes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-night/75">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sand-200 text-night/50">
                  <X className="h-4 w-4" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl bg-ocean-950 p-6 text-white">
            <p className="text-sm text-white/70">Ready to hold these dates?</p>
            <p className="mt-2 font-display text-2xl font-semibold">{tour.name}</p>
            <p className="mt-1 font-display text-3xl font-semibold text-spice-400">{tour.price}</p>
            <p className="mt-1 text-xs uppercase tracking-wider text-white/50">{tour.priceBasis}</p>
            <Link
              to={`/contact?package=${tour.slug}`}
              className="mt-5 inline-flex rounded-full bg-spice-400 px-6 py-3 text-sm font-bold uppercase tracking-wider text-night"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
