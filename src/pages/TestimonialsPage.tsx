import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export default function TestimonialsPage() {
  useEffect(() => {
    document.title = 'Testimonials | La.Litha Tours';
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Journeys our guests still talk about"
        text="Honeymoons, hill-country train rides, and island loops planned around real dates — in their words."
        image="https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg?auto=compress&cs=tinysrgb&w=1800"
        imageAlt="Tea country landscape"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-center justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-spice-400 text-spice-400" />
            ))}
            <span className="ml-2 text-sm font-semibold text-night/70">4.9 out of 5 from 2,500+ travellers</span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 80}>
                <figure className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-md shadow-night/5 ring-1 ring-sand-200">
                  <Quote className="h-8 w-8 text-spice-400/70" />
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-night/80">{t.text}</blockquote>
                  <figcaption className="mt-6 border-t border-sand-200 pt-5">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-spice-400 text-spice-400" />
                      ))}
                    </div>
                    <p className="mt-3 font-display text-lg font-semibold text-ocean-950">{t.name}</p>
                    <p className="text-sm text-night/55">
                      {t.origin} · {t.trip}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/tours"
              className="inline-flex rounded-full bg-ocean-700 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white"
            >
              Choose a package
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
