interface PageHeroProps {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

export default function PageHero({ eyebrow, title, text, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-night/35" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-36 sm:px-8 sm:pb-16">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-spice-400">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">{text}</p>
      </div>
    </section>
  );
}
