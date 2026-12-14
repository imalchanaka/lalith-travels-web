import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export default function DestinationsPage() {
  useEffect(() => {
    document.title = 'Destinations | La.Litha Tours';
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Six places that shape a Sri Lanka trip"
        text="UNESCO cities, tea hills, a living Dutch fort, and a national park — close enough to combine, different enough to feel like several countries."
        image="https://images.pexels.com/photos/34128249/pexels-photo-34128249.jpeg?auto=compress&cs=tinysrgb&w=1800"
        imageAlt="Sigiriya rock fortress"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8">
          {DESTINATIONS.map((dest, i) => (
            <Reveal key={dest.name}>
              <article className="grid overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-night/5 ring-1 ring-sand-200 lg:grid-cols-2">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className={`h-72 w-full object-cover lg:h-full ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                />
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-spice-600">
                    <MapPin className="h-3.5 w-3.5" /> {dest.region}
                  </p>
                  <h2 className="mt-3 font-display text-4xl font-semibold text-ocean-950">{dest.name}</h2>
                  <p className="mt-2 font-display text-lg italic text-ocean-700">{dest.tagline}</p>
                  <p className="mt-5 leading-relaxed text-night/70">{dest.description}</p>
                  <Link
                    to="/tours"
                    className="mt-8 inline-flex w-fit rounded-full border-2 border-ocean-700 px-6 py-3 text-sm font-bold text-ocean-700 transition-colors hover:bg-ocean-700 hover:text-white"
                  >
                    See tours that include {dest.name}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
