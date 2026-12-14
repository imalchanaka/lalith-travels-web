import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CUSTOM_INTERESTS,
  CUSTOM_PACE,
  CUSTOM_PLACES,
  CUSTOM_STAYS,
  TOURS,
  placesForTour,
} from '../data';
import PageHero from '../components/PageHero';

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export default function CustomizePage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialBase = params.get('base') ?? '';
  const [base, setBase] = useState(initialBase);
  const [places, setPlaces] = useState<string[]>(() => placesForTour(initialBase));
  const [nights, setNights] = useState('7');
  const [pace, setPace] = useState(CUSTOM_PACE[1]);
  const [stay, setStay] = useState(CUSTOM_STAYS[1]);
  const [interests, setInterests] = useState<string[]>([]);
  const [wishes, setWishes] = useState('');

  useEffect(() => {
    document.title = 'Customize your trip | La.Litha Tours';
  }, []);

  const startingTour = useMemo(() => TOURS.find((tour) => tour.slug === base), [base]);

  const onBaseChange = (slug: string) => {
    setBase(slug);
    setPlaces(placesForTour(slug));
    const tour = TOURS.find((item) => item.slug === slug);
    if (tour) {
      const nightCount = tour.duration.match(/(\d+)\s+Nights/i)?.[1];
      if (nightCount) setNights(nightCount);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const query = new URLSearchParams({ custom: '1', nights, pace, stay });
    if (base) query.set('base', base);
    if (places.length) query.set('places', places.join('|'));
    if (interests.length) query.set('interests', interests.join('|'));
    if (wishes.trim()) query.set('wishes', wishes.trim());
    navigate(`/contact?${query.toString()}`);
  };

  return (
    <>
      <PageHero
        eyebrow="Custom trip"
        title="Shape the route. The price comes later."
        text="Tell us the places, the pace, and how you like to stay. We do not set a price here. The cost and any other charges are calculated after the WhatsApp chat."
        image="https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg?auto=compress&cs=tinysrgb&w=1800"
        imageAlt="Sri Lanka hill country"
      />

      <section className="py-16 sm:py-24">
        <form onSubmit={onSubmit} className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="rounded-[2rem] bg-white p-7 shadow-xl shadow-night/5 ring-1 ring-sand-200 sm:p-10">
            <p className="rounded-2xl bg-sand-100 px-4 py-3 text-sm leading-relaxed text-night/70">
              Fixed packages have a listed price. A customized trip does not. After you send this
              plan, we work out the cost, hotels, tickets, and any extra charges on WhatsApp.
            </p>

            <label className="mt-8 block text-sm font-semibold text-night/80">
              Start from
              <select
                value={base}
                onChange={(event) => onBaseChange(event.target.value)}
                className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
              >
                <option value="">A new route</option>
                {TOURS.map((tour) => (
                  <option key={tour.slug} value={tour.slug}>
                    {tour.name} — {tour.duration}
                  </option>
                ))}
              </select>
            </label>
            {startingTour && (
              <p className="mt-2 text-sm text-night/55">
                {startingTour.name} is only a starting idea. Its starting price of {startingTour.price} does
                not apply once you change the trip.
              </p>
            )}

            <fieldset className="mt-8">
              <legend className="text-sm font-semibold text-night/80">Places to include</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {CUSTOM_PLACES.map((place) => {
                  const on = places.includes(place);
                  return (
                    <label
                      key={place}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${
                        on
                          ? 'border-ocean-700 bg-ocean-700 text-white'
                          : 'border-sand-200 bg-sand-50 text-night/75'
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() => setPlaces((current) => toggle(current, place))}
                      />
                      {place}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              <label className="block text-sm font-semibold text-night/80">
                Nights
                <select
                  value={nights}
                  onChange={(event) => setNights(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
                >
                  {Array.from({ length: 18 }, (_, index) => index + 3).map((count) => (
                    <option key={count} value={String(count)}>
                      {count} nights
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold text-night/80">
                Pace
                <select
                  value={pace}
                  onChange={(event) => setPace(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
                >
                  {CUSTOM_PACE.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-semibold text-night/80">
                Stay
                <select
                  value={stay}
                  onChange={(event) => setStay(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
                >
                  {CUSTOM_STAYS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            </div>

            <fieldset className="mt-8">
              <legend className="text-sm font-semibold text-night/80">Interests</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {CUSTOM_INTERESTS.map((interest) => {
                  const on = interests.includes(interest);
                  return (
                    <label
                      key={interest}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${
                        on
                          ? 'border-spice-500 bg-spice-400 text-night'
                          : 'border-sand-200 bg-sand-50 text-night/75'
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() => setInterests((current) => toggle(current, interest))}
                      />
                      {interest}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <label className="mt-8 block text-sm font-semibold text-night/80">
              Anything else
              <textarea
                rows={4}
                value={wishes}
                onChange={(event) => setWishes(event.target.value)}
                placeholder="Birthday, slow mornings, must-see temples, rooms with a view..."
                className="mt-2 w-full resize-none rounded-xl border border-sand-200 bg-sand-50 px-4 py-3 font-normal focus:border-ocean-500 focus:outline-none focus:ring-2 focus:ring-ocean-500/25"
              />
            </label>

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-ocean-700 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-ocean-800"
            >
              Continue to WhatsApp
            </button>
            <p className="mt-3 text-center text-sm text-night/55">
              Next you add your name and dates. No price is shown.{' '}
              <Link to="/tours" className="font-semibold text-ocean-700">
                Back to fixed packages
              </Link>
            </p>
          </div>
        </form>
      </section>
    </>
  );
}
