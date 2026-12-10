# Project memory

## Product intent & audience

- Static tourism marketing website (one-page) for **Lalitha Tours**, a Sri Lanka tour operator.
- Contact details: phone 0717477721, email lalithasltours@gmail.com.
- Target: travellers seeking Sri Lanka tours; site converts via tour package bookings and quote requests.
- Claims used on site: 15+ years experience, 2,500+ travellers served.

## Brand personality & voice

- Warm, welcoming, tropical; emphasizes local expertise and trustworthiness (testimonials, "Why Choose Us").

## Visual design & UX direction

- Tropical **teal-and-amber** color scheme; elegant serif display headings paired with sans body text.
- Full-screen photographic hero (sunset beach), real Sri Lanka photography throughout.
- Sections: hero with stats + scrolling destination strip, about with floating info cards, destinations gallery (Sigiriya, Kandy, Ella, Nuwara Eliya, Galle, Yala), six tour packages with "Book This Tour" CTAs, why-choose-us cards, testimonials with star ratings, contact section.
- Interactions: smooth scroll-in animations, sticky navigation, hover zoom on gallery images.
- Contact UX: tap-to-call phone link, mailto quote-request form that pre-fills an email.
- Fully responsive/mobile-friendly.

## Decisions, constraints & rationale

- Built as a single one-page static site (no backend); quote form uses pre-filled email rather than a server.
- Tour package details (names, durations, highlights) are placeholder examples — user's attached Word document wasn't accessible; awaiting real package data to swap in.
- Follows template conventions: JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); no extra UI packages.

## Open questions & assumptions

- Actual tour package contents from the user's document (names, durations, pricing, itineraries) need to be provided/replaced.
- Assumed Sri Lanka-based operation (English-language site; currency/pricing not yet specified).
- No booking/payment flow — inquiry via phone/email only; confirm if online booking is desired later.