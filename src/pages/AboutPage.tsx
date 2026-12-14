import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, Check, MapPin } from 'lucide-react';
// import { STATS } from '../data';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const ABOUT_IMAGE =
  'https://images.pexels.com/photos/30076444/pexels-photo-30076444.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const POINTS = [
  'Locally owned and operated with genuine island insight',
  'Private air-conditioned vehicles with expert driver-guides',
  'Flexible itineraries built around your pace and interests',
  'Hand-picked hotels, boutique stays, and authentic cuisine',
  'A real person on the phone and on WhatsApp while you travel',
];

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About | La.Litha Tours';
  }, []);

  return (
    <>
      <PageHero
        eyebrow="About La.Litha Tours"
        title="A family company that still answers the phone"
        text="Fifteen years of private journeys across Sri Lanka, planned by people who live here and travel these roads every week."
        image="https://images.pexels.com/photos/322437/pexels-photo-322437.jpeg?auto=compress&cs=tinysrgb&w=1800"
        imageAlt="Temple and lake in Kandy"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <img
              src={ABOUT_IMAGE}
              alt="Traditional stilt fishermen in Sri Lanka"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl shadow-night/15 sm:aspect-square"
            />
            <div className="absolute -bottom-6 -right-2 rounded-2xl bg-ocean-700 p-6 text-white shadow-2xl sm:-right-6">
              <div className="flex items-center gap-3">
                <Award className="h-9 w-9 text-spice-400" />
                <div>
                  <p className="font-display text-2xl font-semibold">15+</p>
                  <p className="text-xs uppercase tracking-wider text-white/70">Years of craft</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-4xl font-semibold leading-tight text-ocean-950">
                Travel Sri Lanka with someone who knows the side roads
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-night/70">
                La.Litha Tours began as a family welcome for friends of friends. The work is still
                the same: a private vehicle, a driver who explains the place you are passing, and
                an itinerary that can change when you fall in love with a town and want another night.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-night/70">
                We cover the island door to door — cultural triangle, tea country, national parks,
                and the coast — and we stay reachable on the phone and on WhatsApp from the day you
                enquire until you are back at the airport.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <ul className="mt-8 space-y-4">
                {POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-leaf-500/15 text-leaf-600">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="text-night/80">{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-10 inline-flex rounded-full bg-ocean-700 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-ocean-700/25 transition-all hover:-translate-y-0.5 hover:bg-ocean-800"
              >
                Plan my trip
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ocean-950 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 sm:px-8 lg:grid-cols-4">
          {/* {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl font-semibold text-white">{stat.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/60">{stat.label}</p>
            </div>
          ))} */}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-3">
          {[
            {
              title: 'How we plan',
              text: 'You tell us the dates, the pace, and what you care about. We reply with a route, the stays, and a clear quote.',
            },
            {
              title: 'On the road',
              text: 'One vehicle and one driver-guide stay with you. Stops can shift. The phone number you booked with still answers.',
            },
            {
              title: 'Where we are',
              text: 'Based in Sri Lanka, with island-wide pickups from the airport, hotels, and rail stations.',
              icon: true,
            },
          ].map((item) => (
            <article key={item.title} className="rounded-3xl bg-sand-100 p-8">
              {item.icon && <MapPin className="mb-4 h-7 w-7 text-leaf-500" />}
              <h2 className="font-display text-2xl font-semibold text-ocean-950">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-night/70">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
