import { ShieldCheck, Car, Wallet, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Trusted & Licensed',
    text: 'A fully licensed operator with a spotless safety record and hundreds of verified happy travellers.',
  },
  {
    icon: Car,
    title: 'Door-to-Door Comfort',
    text: 'Modern air-conditioned cars and vans with experienced, friendly driver-guides at your service.',
  },
  {
    icon: Wallet,
    title: 'Honest, Fair Pricing',
    text: 'Clear, all-inclusive quotes with no hidden charges - value you can see in every detail.',
  },
  {
    icon: Sparkles,
    title: 'Tailored to You',
    text: 'Honeymoon, family holiday, adventure or culture - every itinerary is built from scratch for you.',
  },
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-sand-100 py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-spice-400/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-ocean-400/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-spice-600">
            Why La.Litha Tours
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ocean-950 sm:text-5xl">
            Small details, unforgettable journeys
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 90}>
              <div className="group h-full rounded-3xl bg-white p-8 shadow-sm ring-1 ring-sand-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:ring-ocean-300">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ocean-700 text-white transition-colors group-hover:bg-spice-400 group-hover:text-night">
                  <f.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-ocean-950">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-night/65">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
