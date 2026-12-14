export const CONTACT = {
  name: 'La.Litha Tours',
  phone: '0717477721',
  phoneDisplay: '071 747 7721',
  phoneIntl: '+94717477721',
  email: 'lalithasltours@gmail.com',
};

export function whatsappHref(message: string) {
  const digits = CONTACT.phoneIntl.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Tours', to: '/tours' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
];

export interface Destination {
  name: string;
  tagline: string;
  region: string;
  description: string;
  image: string;
}

export const DESTINATIONS: Destination[] = [
  {
    name: 'Sigiriya',
    tagline: 'The Lion Rock Fortress',
    region: 'Cultural Triangle',
    description:
      'Climb the fifth-century palace rock at sunrise, then wander the water gardens and the mirror wall. Pidurangala nearby is the quieter viewpoint over the same landscape.',
    image:
      'https://images.pexels.com/photos/34128249/pexels-photo-34128249.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Kandy',
    tagline: 'Home of the Sacred Temple',
    region: 'Hill Capital',
    description:
      'The lake, the Temple of the Tooth, and an evening cultural show sit in a green bowl of hills. It is the natural pause between the ancient cities and the tea country.',
    image:
      'https://images.pexels.com/photos/322437/pexels-photo-322437.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Ella',
    tagline: 'Misty Hills & the Nine Arch Bridge',
    region: 'Hill Country',
    description:
      'The train from Kandy arrives through tea estates and tunnels. Walk to the Nine Arch Bridge, Little Adam’s Peak, and a waterfall that is still cool in the afternoon.',
    image:
      'https://images.pexels.com/photos/4769075/pexels-photo-4769075.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Nuwara Eliya',
    tagline: 'Endless Emerald Tea Gardens',
    region: 'Hill Country',
    description:
      'A cool-climate town of tea factories, Gregory Lake, and colonial bungalows. A factory visit shows how a leaf becomes the cup you drink on the veranda.',
    image:
      'https://images.pexels.com/photos/321570/pexels-photo-321570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Galle',
    tagline: 'The Historic Dutch Fort',
    region: 'South Coast',
    description:
      'Ramparts, lighthouse sunsets, and lanes of courtyards inside a living fort. From here the south coast opens toward beaches, river safaris, and stilt fishermen.',
    image:
      'https://images.pexels.com/photos/38143965/pexels-photo-38143965.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Yala',
    tagline: 'Wild Elephants & Leopards',
    region: 'South East',
    description:
      'Open jeep tracks through scrub and lagoons where leopards, elephants, and painted storks share the same morning. Dawn drives are the ones that stay with you.',
    image:
      'https://images.pexels.com/photos/322471/pexels-photo-322471.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export interface ItineraryDay {
  day: string;
  title: string;
  detail: string;
}

export interface TourPackage {
  slug: string;
  name: string;
  duration: string;
  price: string;
  priceBasis: string;
  route: string;
  overnights: string;
  summary: string;
  bestFor: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: ItineraryDay[];
  image: string;
}

const SHARED_EXCLUDES = [
  'International flights and travel insurance',
  'Lunches, dinners, drinks, and personal expenses',
  'Entrance fees and optional activities unless listed as included',
  'Tips, porterage, and costs from delays or itinerary changes',
];

export const TOURS: TourPackage[] = [
  {
    slug: 'budget-explorer',
    name: 'Budget Sri Lanka Explorer',
    duration: '7 Days / 6 Nights',
    price: 'US$799 Upwards',
    priceBasis: 'per person · 4 travellers · twin or double share',
    route: 'Negombo → Sigiriya → Kandy → Ella → Mirissa → Galle → Colombo Airport',
    overnights: 'Negombo 1 · Sigiriya 1 · Kandy 1 · Ella 2 · Mirissa 1',
    bestFor: 'A first loop of culture, hills, and the south coast',
    summary:
      'A land-only private-vehicle journey from the airport beach at Negombo through Sigiriya and Kandy, two nights in Ella, and a last night in Mirissa before Galle Fort on the way out.',
    highlights: ['Sigiriya or Pidurangala', 'Temple of the Tooth', 'Nine Arch Bridge', 'Galle Fort'],
    includes: [
      '6 nights in selected guesthouses or hotels, twin or double sharing',
      'Breakfast during the tour',
      'Private air-conditioned vehicle and driver',
      'Airport pickup and departure transfer',
    ],
    excludes: SHARED_EXCLUDES,
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Negombo',
        detail: 'Airport pickup, hotel check-in, and relaxed beach or lagoon time. Overnight in Negombo.',
      },
      {
        day: 'Day 2',
        title: 'Negombo to Sigiriya',
        detail: 'Drive to the Cultural Triangle. Visit Dambulla Cave Temple if time permits. Overnight in Sigiriya.',
      },
      {
        day: 'Day 3',
        title: 'Sigiriya to Kandy',
        detail: 'Visit Sigiriya Rock Fortress or Pidurangala Rock, then travel to Kandy. Overnight in Kandy.',
      },
      {
        day: 'Day 4',
        title: 'Kandy to Ella',
        detail:
          'Visit the Temple of the Sacred Tooth Relic and Kandy Lake, then travel into the hill country. Overnight in Ella.',
      },
      {
        day: 'Day 5',
        title: 'Ella',
        detail: 'Explore Nine Arch Bridge, Little Adam’s Peak, and Ravana Falls, with free time in Ella. Overnight in Ella.',
      },
      {
        day: 'Day 6',
        title: 'Ella to Mirissa',
        detail: 'Travel south to Mirissa for beach time and a relaxed evening. Overnight in Mirissa.',
      },
      {
        day: 'Day 7',
        title: 'Galle and departure',
        detail: 'Visit Galle Fort on the way, then transfer to Colombo Airport.',
      },
    ],
    image:
      'https://images.pexels.com/photos/34128251/pexels-photo-34128251.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'highland-wildlife',
    name: 'Highland & Wildlife Escape',
    duration: '7 Days / 6 Nights',
    price: 'US$799 Upwards',
    priceBasis: 'per person · 4 travellers · twin or double share',
    route: 'Colombo Airport → Kitulgala → Nuwara Eliya → Ella → Udawalawe → Galle → Colombo Airport',
    overnights: 'Kitulgala 1 · Nuwara Eliya 1 · Ella 2 · Udawalawe 1 · Galle / Unawatuna 1',
    bestFor: 'Tea hills, a scenic train, and one safari',
    summary:
      'Rafting country, tea highlands, Ella on foot, an Udawalawe safari, and a night on the Galle coast. The train to Ella runs when seats are available; otherwise the same leg is by road.',
    highlights: ['Kitulgala rafting', 'Scenic train to Ella', 'Udawalawe safari', 'Galle Fort'],
    includes: [
      '6 nights in selected guesthouses or hotels, twin or double sharing',
      'Breakfast during the tour',
      'Private air-conditioned vehicle and driver',
      'Airport pickup and departure transfer',
      'Rafting, safari jeep, park fees, and train tickets only when confirmed in the final quote',
    ],
    excludes: [
      'International flights and travel insurance',
      'Lunches, dinners, drinks, and personal expenses',
      'Optional activities and entrance fees not listed as included',
      'Tips and costs caused by weather, delays, or service changes',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Airport to Kitulgala',
        detail:
          'Meet and greet, transfer to Kitulgala, and white-water rafting when the river and the operator say it is safe. Overnight in Kitulgala.',
      },
      {
        day: 'Day 2',
        title: 'Kitulgala to Nuwara Eliya',
        detail:
          'Drive into the central highlands. Stop in tea country, at Ramboda Falls, and at Gregory Lake as time allows. Overnight in Nuwara Eliya.',
      },
      {
        day: 'Day 3',
        title: 'Nuwara Eliya to Ella',
        detail:
          'Scenic train from Nanu Oya towards Ella if seats are available; otherwise the journey is by road. Overnight in Ella.',
      },
      {
        day: 'Day 4',
        title: 'Ella exploration',
        detail: 'Visit Nine Arch Bridge, Little Adam’s Peak, and Ravana Falls. Overnight in Ella.',
      },
      {
        day: 'Day 5',
        title: 'Ella to Udawalawe',
        detail: 'Travel to Udawalawe for an afternoon wildlife safari. Overnight in Udawalawe.',
      },
      {
        day: 'Day 6',
        title: 'Udawalawe to Galle',
        detail: 'Drive to the south coast. Explore Galle Fort and the beach around Galle or Unawatuna. Overnight there.',
      },
      {
        day: 'Day 7',
        title: 'Departure',
        detail: 'Transfer to Colombo Airport for the return flight.',
      },
    ],
    image:
      'https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'ultimate-explorer',
    name: 'Ultimate Sri Lanka Explorer',
    duration: '14 Days / 13 Nights',
    price: 'US$1,495 Upwards',
    priceBasis: 'per person · 4 travellers · twin or double share',
    route: 'Negombo → Sigiriya → Kandy → Nuwara Eliya → Ella → Udawalawe → Mirissa → Galle → Colombo → Airport',
    overnights:
      'Negombo 1 · Sigiriya 2 · Kandy 2 · Nuwara Eliya 1 · Ella 2 · Udawalawe 1 · Mirissa 2 · Galle 1 · Colombo 1',
    bestFor: 'The long island route with time in each region',
    summary:
      'Thirteen nights from Negombo to Colombo: the Cultural Triangle, Kandy, tea country, Ella, a safari, the south coast, Galle Fort, and a final night in the city. Land only, with breakfast and a private vehicle.',
    highlights: ['Sigiriya and Dambulla', 'Temple of the Tooth', 'Ella and tea country', 'Udawalawe safari'],
    includes: [
      '13 nights in selected 3-star hotels or guesthouses, twin or double sharing',
      'Breakfast during the tour',
      'Private air-conditioned vehicle and driver',
      'Airport pickup and departure transfer',
      'One Udawalawe safari when the jeep and park fee are confirmed in the final quote',
    ],
    excludes: [
      'International flights and travel insurance',
      'Lunches, dinners, drinks, and personal expenses',
      'Entrance fees and optional activities unless listed as included',
      'Seasonal whale watching, tips, and personal purchases',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Negombo',
        detail: 'Airport pickup, hotel check-in, and a relaxed introduction to the island. Overnight in Negombo.',
      },
      {
        day: 'Day 2',
        title: 'Sigiriya and Dambulla',
        detail: 'Travel to Sigiriya and visit Dambulla Cave Temple. Overnight in Sigiriya.',
      },
      {
        day: 'Day 3',
        title: 'Sigiriya Rock',
        detail: 'Climb Sigiriya Rock Fortress, with time for an optional village experience. Overnight in Sigiriya.',
      },
      {
        day: 'Day 4',
        title: 'Kandy',
        detail: 'Travel to Kandy and visit the Temple of the Sacred Tooth Relic. Overnight in Kandy.',
      },
      {
        day: 'Day 5',
        title: 'Kandy at leisure',
        detail: 'Kandy Lake, cultural sites, and viewpoints. Overnight in Kandy.',
      },
      {
        day: 'Day 6',
        title: 'Nuwara Eliya',
        detail: 'Drive into tea country for a factory or plantation visit and the cool-climate scenery. Overnight in Nuwara Eliya.',
      },
      {
        day: 'Day 7',
        title: 'On to Ella',
        detail: 'Continue to Ella with scenic stops. Overnight in Ella.',
      },
      {
        day: 'Day 8',
        title: 'Ella on foot',
        detail: 'Nine Arch Bridge, Little Adam’s Peak, waterfalls, and local cafés. Overnight in Ella.',
      },
      {
        day: 'Day 9',
        title: 'Udawalawe',
        detail: 'Travel to Udawalawe for a wildlife safari. Overnight in Udawalawe.',
      },
      {
        day: 'Day 10',
        title: 'Mirissa',
        detail: 'Head to the southern coast for beach time and swimming. Overnight in Mirissa.',
      },
      {
        day: 'Day 11',
        title: 'Mirissa',
        detail: 'A second beach day, with optional seasonal whale watching. Overnight in Mirissa.',
      },
      {
        day: 'Day 12',
        title: 'Galle',
        detail: 'Galle Fort: historic streets, ramparts, and the coast. Overnight in Galle.',
      },
      {
        day: 'Day 13',
        title: 'Colombo',
        detail: 'City sightseeing and a final evening. Overnight in Colombo.',
      },
      {
        day: 'Day 14',
        title: 'Departure',
        detail: 'Transfer to Colombo Airport.',
      },
    ],
    image:
      'https://images.pexels.com/photos/34927580/pexels-photo-34927580.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'wild-island',
    name: 'Wild Island Adventure',
    duration: '14 Days / 13 Nights',
    price: 'US$1,499 Upwards',
    priceBasis: 'per person · 4 travellers · twin or double share',
    route:
      'Negombo → Anuradhapura → Trincomalee → Pasikudah → Arugam Bay → Ella → Udawalawe → Tangalle → Mirissa → Galle → Airport',
    overnights:
      'Negombo 1 · Anuradhapura 1 · Trincomalee 2 · Pasikudah 1 · Arugam Bay 2 · Ella 2 · Udawalawe 1 · Tangalle 1 · Mirissa 1 · Galle 1',
    bestFor: 'East-coast beaches, ancient cities, and the south',
    summary:
      'The wide route: Anuradhapura, Trincomalee and the east-coast beaches, then Ella, a safari, and the south coast down to Galle. East-coast surf and sea conditions depend on the month.',
    highlights: ['Anuradhapura', 'Trincomalee and Nilaveli', 'Arugam Bay', 'Udawalawe safari'],
    includes: [
      '13 nights in selected 3-star hotels or guesthouses, twin or double sharing',
      'Breakfast during the tour',
      'Private air-conditioned vehicle and driver',
      'Airport pickup and departure transfer',
      'One safari and selected activities only when they are confirmed in the final quote',
    ],
    excludes: [
      'International flights and travel insurance',
      'Lunches, dinners, drinks, and personal expenses',
      'Surf hire, surf lessons, and snorkelling or Pigeon Island boats unless specified',
      'Entrance fees not listed as included, tips, and personal purchases',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Negombo',
        detail: 'Airport pickup, check-in, and relaxed beach or lagoon time. Overnight in Negombo.',
      },
      {
        day: 'Day 2',
        title: 'Anuradhapura',
        detail:
          'Travel to Anuradhapura and see the ancient-city highlights, including Ruwanwelisaya and Jaya Sri Maha Bodhi. Overnight in Anuradhapura.',
      },
      {
        day: 'Day 3',
        title: 'Trincomalee',
        detail: 'Travel to Trincomalee. Nilaveli Beach and the coast. Overnight in Trincomalee.',
      },
      {
        day: 'Day 4',
        title: 'Trincomalee',
        detail: 'Optional Pigeon Island snorkelling and Koneswaram Temple. Overnight in Trincomalee.',
      },
      {
        day: 'Day 5',
        title: 'Pasikudah',
        detail: 'Transfer to Pasikudah and its shallow-water beach. Overnight in Pasikudah.',
      },
      {
        day: 'Day 6',
        title: 'Arugam Bay',
        detail: 'Travel to Arugam Bay for the beach, cafés, and optional surfing. Overnight in Arugam Bay.',
      },
      {
        day: 'Day 7',
        title: 'Arugam Bay',
        detail: 'A free beach day, with an optional lagoon safari. Overnight in Arugam Bay.',
      },
      {
        day: 'Day 8',
        title: 'Ella',
        detail: 'Travel inland to Ella. Overnight in Ella.',
      },
      {
        day: 'Day 9',
        title: 'Ella',
        detail: 'Nine Arch Bridge, Little Adam’s Peak, waterfalls, and the mountain scenery. Overnight in Ella.',
      },
      {
        day: 'Day 10',
        title: 'Udawalawe',
        detail: 'Transfer to Udawalawe for a wildlife safari. Overnight in Udawalawe.',
      },
      {
        day: 'Day 11',
        title: 'Tangalle',
        detail: 'A relaxed southern-coast beach day. Overnight in Tangalle.',
      },
      {
        day: 'Day 12',
        title: 'Mirissa',
        detail: 'Beach time and optional seasonal whale watching. Overnight in Mirissa.',
      },
      {
        day: 'Day 13',
        title: 'Galle',
        detail: 'Galle Fort and a farewell dinner. Overnight in Galle.',
      },
      {
        day: 'Day 14',
        title: 'Departure',
        detail: 'Transfer to Colombo Airport.',
      },
    ],
    image:
      'https://images.pexels.com/photos/322482/pexels-photo-322482.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'highlights',
    name: 'Sri Lanka Highlights',
    duration: '5 Days / 4 Nights',
    price: 'US$799 Upwards',
    priceBasis: 'per person · 4 travellers · twin or double share',
    route: 'Colombo Airport → Kandy → Nuwara Eliya → Ella → Colombo Airport',
    overnights: 'Kandy 1 · Nuwara Eliya 1 · Ella 2',
    bestFor: 'A short hill-country journey',
    summary:
      'Five days in the hills: Kandy, a tea-country night in Nuwara Eliya, and two nights in Ella, including the scenic train when seats are available.',
    highlights: ['Temple of the Tooth', 'Tea factory visit', 'Scenic train to Ella', 'Nine Arch Bridge'],
    includes: [
      '4 nights’ accommodation, twin or double sharing',
      'Breakfast during the tour',
      'Private air-conditioned vehicle and driver',
      'Airport pickup and departure transfer',
      'Train tickets only when confirmed in the final quote',
    ],
    excludes: SHARED_EXCLUDES,
    itinerary: [
      {
        day: 'Day 1',
        title: 'Kandy',
        detail: 'Airport pickup, transfer to Kandy, the Temple of the Sacred Tooth Relic, and Kandy Lake. Overnight in Kandy.',
      },
      {
        day: 'Day 2',
        title: 'Nuwara Eliya',
        detail: 'Hill-country drive, a tea plantation or factory visit, Ramboda Falls, and Gregory Lake. Overnight in Nuwara Eliya.',
      },
      {
        day: 'Day 3',
        title: 'Ella',
        detail: 'Scenic train from Nanu Oya to Ella, subject to availability, and Nine Arch Bridge. Overnight in Ella.',
      },
      {
        day: 'Day 4',
        title: 'Ella',
        detail: 'Little Adam’s Peak, Ravana Falls, sightseeing, and free time. Overnight in Ella.',
      },
      {
        day: 'Day 5',
        title: 'Departure',
        detail: 'Transfer from Ella to Colombo Airport.',
      },
    ],
    image:
      'https://images.pexels.com/photos/4769075/pexels-photo-4769075.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    slug: 'complete-discovery',
    name: 'Complete Sri Lanka Discovery',
    duration: '12 Days / 11 Nights',
    price: 'US$1,299 Upwards  ',
    priceBasis: 'per person · 4 travellers · twin or double share',
    route: 'Negombo → Sigiriya → Kandy → Nuwara Eliya → Ella → Udawalawe → Mirissa → Galle → Colombo Airport',
    overnights: 'Negombo 1 · Sigiriya 2 · Kandy 2 · Nuwara Eliya 1 · Ella 2 · Udawalawe 1 · Mirissa 1 · Galle 1',
    bestFor: 'Culture, hills, wildlife, and the south coast in twelve days',
    summary:
      'Eleven nights that cover the Cultural Triangle, Kandy, tea country, Ella, Udawalawe, Mirissa, and Galle, then the airport. Land only, with breakfast and a private vehicle.',
    highlights: ['Sigiriya Rock', 'Peradeniya Gardens', 'Tea country', 'Udawalawe and Galle'],
    includes: [
      '11 nights’ accommodation, twin or double sharing',
      'Breakfast during the tour',
      'Private air-conditioned vehicle and driver',
      'Airport pickup and departure transfer',
      'Safari only when the jeep and park fee are confirmed in the final quote',
    ],
    excludes: SHARED_EXCLUDES,
    itinerary: [
      {
        day: 'Day 1',
        title: 'Negombo',
        detail: 'Airport pickup, hotel check-in, and a beach or lagoon visit. Overnight in Negombo.',
      },
      {
        day: 'Day 2',
        title: 'Sigiriya',
        detail: 'Travel to Sigiriya and visit Dambulla Cave Temple. Overnight in Sigiriya.',
      },
      {
        day: 'Day 3',
        title: 'Sigiriya',
        detail: 'Sigiriya Rock Fortress, a village experience, and the surrounding sights. Overnight in Sigiriya.',
      },
      {
        day: 'Day 4',
        title: 'Kandy',
        detail: 'Transfer to Kandy and the Temple of the Sacred Tooth Relic. Overnight in Kandy.',
      },
      {
        day: 'Day 5',
        title: 'Kandy',
        detail: 'Kandy Lake, Peradeniya Botanical Gardens, and cultural sightseeing. Overnight in Kandy.',
      },
      {
        day: 'Day 6',
        title: 'Nuwara Eliya',
        detail: 'Tea plantations, a tea factory, Ramboda Falls, and Gregory Lake. Overnight in Nuwara Eliya.',
      },
      {
        day: 'Day 7',
        title: 'Ella',
        detail: 'Scenic hill-country journey and transfer to Ella. Overnight in Ella.',
      },
      {
        day: 'Day 8',
        title: 'Ella',
        detail: 'Nine Arch Bridge, Little Adam’s Peak, and Ravana Falls. Overnight in Ella.',
      },
      {
        day: 'Day 9',
        title: 'Udawalawe',
        detail: 'Travel to Udawalawe for a wildlife safari. Overnight in Udawalawe.',
      },
      {
        day: 'Day 10',
        title: 'Mirissa',
        detail: 'Transfer to the southern coast for beach time. Overnight in Mirissa.',
      },
      {
        day: 'Day 11',
        title: 'Galle',
        detail: 'Galle Fort, coastal sightseeing, and beach time. Overnight in Galle.',
      },
      {
        day: 'Day 12',
        title: 'Departure',
        detail: 'Transfer to Colombo Airport.',
      },
    ],
    image:
      'https://images.pexels.com/photos/11116033/pexels-photo-11116033.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export function findTour(slug: string | null | undefined) {
  if (!slug) return undefined;
  return TOURS.find((tour) => tour.slug === slug);
}

export interface EnquiryDetails {
  name?: string;
  date?: string;
  travellers?: string;
  note?: string;
}

function prettyDate(value?: string) {
  if (!value) return 'Flexible';
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function field(emoji: string, label: string, value: string) {
  return `${emoji} *${label}*\n${value}`;
}

function enquiryFooter(details?: EnquiryDetails) {
  const lines = [
    details?.name?.trim() ? field('👤', 'Name', details.name.trim()) : '',
    field('📅', 'Travel date', prettyDate(details?.date)),
    field('👥', 'Travellers', details?.travellers?.trim() || 'Not specified'),
    details?.note?.trim() ? field('💬', 'Note', details.note.trim()) : '',
  ].filter(Boolean);
  return lines.join('\n\n');
}

export function bookingMessage(tour?: TourPackage, details?: EnquiryDetails) {
  if (!tour) {
    return [
      '🌴 *Hello La.Litha Tours*',
      '',
      'I would like to plan a trip to Sri Lanka.',
      'Could you share what is possible, and a quote when you can?',
      '',
      'Thank you.',
    ].join('\n');
  }

  return [
    '🌴 *La.Litha Tours*',
    '_Package enquiry_',
    'Hello! I would like to book this tour.',
    field('📦', 'Package', tour.name),
    field('🗓️', 'Duration', tour.duration),
    field('💵', 'Starting price', `${tour.price} per person\n_${tour.priceBasis}_`),
    enquiryFooter(details),
    'Please confirm availability. Thank you!',
  ].join('\n\n');
}

export const CUSTOM_PLACES = [
  'Negombo',
  'Sigiriya',
  'Dambulla',
  'Anuradhapura',
  'Kandy',
  'Kitulgala',
  'Nuwara Eliya',
  'Ella',
  'Udawalawe',
  'Yala',
  'Trincomalee',
  'Pasikudah',
  'Arugam Bay',
  'Tangalle',
  'Mirissa',
  'Galle',
  'Colombo',
];

export const CUSTOM_INTERESTS = [
  'Temples and history',
  'Tea country',
  'Wildlife safari',
  'Beaches',
  'Scenic train',
  'Whale watching',
  'Rafting',
  'Surfing',
  'Food',
  'Honeymoon',
];

export const CUSTOM_PACE = ['Relaxed', 'Balanced', 'Full days'];
export const CUSTOM_STAYS = ['Guesthouse', 'Comfortable hotel', 'Boutique stay'];

export function placesForTour(slug: string | null | undefined) {
  const tour = findTour(slug);
  if (!tour) return [];
  return CUSTOM_PLACES.filter((place) => tour.route.includes(place) || tour.overnights.includes(place));
}

export interface CustomTripRequest {
  base?: string;
  places: string[];
  nights: string;
  pace: string;
  stay: string;
  interests: string[];
  wishes: string;
}

export function customTripMessage(request: CustomTripRequest, details?: EnquiryDetails) {
  const baseName = findTour(request.base)?.name;
  const note = (details ? details.note : request.wishes)?.trim() || '';
  return [
    '🌴 *La.Litha Tours*',
    '_Custom trip_',
    'Hello! Please design this journey with us.',
    '*There is no fixed price.* Please calculate the cost and any other charges in this chat.',
    field('🗺️', 'Starting point', baseName ? `${baseName}, adjusted for us` : 'A new route'),
    field('📍', 'Places', request.places.length ? request.places.join('  ·  ') : 'Please suggest'),
    field('🌙', 'Nights', request.nights || 'Flexible'),
    field('🚶', 'Pace', request.pace || 'Flexible'),
    field('🏨', 'Stay', request.stay || 'Please suggest'),
    field('✨', 'Interests', request.interests.length ? request.interests.join('  ·  ') : 'Open to ideas'),
    enquiryFooter({ ...details, note }),
    'Thank you. We will wait for your quote.',
  ].join('\n\n');
}

export const TESTIMONIALS = [
  {
    name: 'Sophie & Mark',
    origin: 'United Kingdom',
    trip: 'Ultimate Sri Lanka Explorer',
    text: 'Lalitha planned every detail of our honeymoon perfectly. From Sigiriya at sunrise to a private dinner on the beach, every day felt effortless and magical.',
  },
  {
    name: 'Rajesh Kumar',
    origin: 'India',
    trip: 'Sri Lanka Highlights',
    text: 'The hill country train ride and the tea estate visit were the highlights of our trip. Friendly driver, spotless vehicle, and honest pricing throughout.',
  },
  {
    name: 'Emma Fischer',
    origin: 'Germany',
    trip: 'Complete Sri Lanka Discovery',
    text: 'We saw wild elephants, climbed the Lion Rock, and finished with five days on the southern coast. Best organised tour we have ever booked.',
  },
  {
    name: 'Daniel Wong',
    origin: 'Singapore',
    trip: 'Budget Sri Lanka Explorer',
    text: 'Flexible itinerary and genuinely local insight. Lalitha knew every hidden gem, quiet beach, and the best place for rice and curry.',
  },
];

// export const STATS = [
//   { value: '15+', label: 'Years of Experience' },
//   { value: '2,500+', label: 'Happy Travellers' },
//   { value: '30+', label: 'Curated Destinations' },
//   { value: '4.9', label: 'Average Rating' },
// ];

export const MARQUEE_ITEMS = [
  'Sigiriya',
  'Kandy',
  'Ella',
  'Galle Fort',
  'Nuwara Eliya',
  'Yala Safari',
  'Mirissa',
  'Dambulla',
  'Bentota',
  'Anuradhapura',
  'Trincomalee',
  'Arugam Bay',
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Choose a package',
    text: 'Browse the tours and open the one that fits your dates and pace.',
  },
  {
    step: '02',
    title: 'Read the details',
    text: 'The day-by-day plan, inclusions, and highlights open just below the package.',
  },
  {
    step: '03',
    title: 'Book on WhatsApp',
    text: 'Book Now takes you to our number. Call or send the booking on WhatsApp.',
  },
];
