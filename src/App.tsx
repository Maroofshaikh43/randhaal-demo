import { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Star,
  ExternalLink,
  MessageCircle,
  Car,
  Wifi,
  UtensilsCrossed,
} from 'lucide-react';
import {
  RESTAURANT,
  SIGNATURE_DISHES,
  CUISINES,
  REASONS,
  buildWhatsAppUrl,
} from './data/restaurant';
import { DishCard } from './components/DishCard';
import { BookingSection } from './components/BookingSection';

export default function App() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const reserveWhatsAppUrl = buildWhatsAppUrl(
    'Hi Raandhal by Mishwar, I would like to reserve a table.'
  );

  return (
    <div className="min-h-screen bg-[#F6F1E3] text-[#1C231D]">
      {/* Sticky Top Header (3-zone contract, compact 56px mobile height) */}
      <header className="sticky top-0 z-40 border-b border-[#DCBA6A]/35 bg-[#0E2519]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:h-16 sm:gap-8 sm:px-8">
          <a
            href="#top"
            className="font-serif text-lg font-semibold tracking-tight text-[#F6F1E3] whitespace-nowrap shrink-0 sm:text-xl"
          >
            {RESTAURANT.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#EFE8D5]/85 md:flex"
          >
            <a
              href="#dishes"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#DCBA6A]"
            >
              Dishes
            </a>
            <a
              href="#cuisines"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#DCBA6A]"
            >
              Cuisines
            </a>
            <a
              href="#reviews"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#DCBA6A]"
            >
              Reviews
            </a>
            <a
              href="#location"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#DCBA6A]"
            >
              Location
            </a>
          </nav>

          <a
            href="#reserve"
            className="inline-flex min-h-[40px] items-center justify-center border border-[#DCBA6A] bg-[#B88B31] px-4 py-2 text-sm font-semibold text-[#0E2519] transition-colors hover:bg-[#DCBA6A] whitespace-nowrap shrink-0"
          >
            Book Table
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. HERO SECTION */}
        <section className="relative bg-[#143322] coconut-pattern-dark text-[#F6F1E3]">
          <div className="kasavu-band" aria-hidden="true" />

          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16 lg:py-20">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Text column */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium tracking-wide text-[#DCBA6A]">
                  {RESTAURANT.category}
                </p>

                <h1 className="mt-3 font-serif text-[2.35rem] font-semibold leading-[1.12] tracking-tight text-[#FAF7EE] sm:text-5xl lg:text-[3.5rem]">
                  {RESTAURANT.name}
                </h1>

                <p className="mt-4 font-serif text-xl italic text-[#EFE8D5] sm:text-2xl">
                  {RESTAURANT.tagline}
                </p>

                <div className="kasavu-rule mt-6 w-20" aria-hidden="true" />

                <p className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px] font-medium text-[#FAF7EE] sm:text-base tabular-nums">
                  <span className="inline-flex items-center gap-1 text-[#DCBA6A]">
                    <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                    {RESTAURANT.rating}★ on Google
                  </span>
                  <span aria-hidden="true" className="text-[#DCBA6A]/60">
                    ·
                  </span>
                  <span>{RESTAURANT.reviewCount} reviews</span>
                  <span aria-hidden="true" className="text-[#DCBA6A]/60">
                    ·
                  </span>
                  <span>{RESTAURANT.shortLocation}</span>
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[15px] text-[#EFE8D5]/90">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#DCBA6A]" aria-hidden="true" />
                    {RESTAURANT.hoursToday}
                  </span>
                  <span aria-hidden="true" className="text-[#DCBA6A]/60">
                    ·
                  </span>
                  <span className="tabular-nums">{RESTAURANT.averageCost}</span>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={reserveWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-[#B88B31] px-6 py-3 text-base font-semibold text-[#0E2519] transition-colors hover:bg-[#DCBA6A] whitespace-nowrap"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Reserve a Table
                  </a>
                  <a
                    href={RESTAURANT.phoneHref}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#EFE8D5]/45 px-6 py-3 text-base font-medium text-[#FAF7EE] transition-colors hover:border-[#DCBA6A] hover:text-[#DCBA6A] whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Now
                  </a>
                </div>
              </div>

              {/* Hero Image column */}
              <div className="flex flex-col lg:col-span-6">
                <figure className="relative flex flex-1 flex-col overflow-hidden border border-[#DCBA6A]/45 bg-[#0E2519]">
                  <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden">
                    {!heroImgFailed ? (
                      <img
                        src={RESTAURANT.heroImage}
                        alt={RESTAURANT.heroImageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0E2519] to-[#1E4731] p-8 text-center">
                        <UtensilsCrossed className="h-10 w-10 text-[#DCBA6A]" aria-hidden="true" />
                        <p className="font-serif text-xl text-[#F6F1E3]">
                          {RESTAURANT.name}
                        </p>
                      </div>
                    )}
                  </div>
                  <figcaption className="border-t border-[#DCBA6A]/25 bg-[#0E2519] px-4 py-2 text-center text-xs text-[#EFE8D5]/75">
                    {RESTAURANT.samplePhotoCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          <div className="kasavu-band" aria-hidden="true" />
        </section>

        {/* 2. SIGNATURE DISHES */}
        <section
          id="dishes"
          className="bg-[#F6F1E3] coconut-pattern-light py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium tracking-wide text-[#8F6A1E]">
                  From our kitchen
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#143322] sm:text-4xl">
                  Signature dishes
                </h2>
                <div className="kasavu-rule mt-3 w-16" aria-hidden="true" />
              </div>
              <p className="text-[15px] text-[#4C554C]">
                Full menu available at the restaurant
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SIGNATURE_DISHES.map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-[#4C554C] sm:text-left">
              {RESTAURANT.samplePhotoCaption}
            </p>
          </div>
        </section>

        {/* 3. WHAT WE SERVE */}
        <section
          id="cuisines"
          className="border-y border-[#B88B31]/30 bg-[#EFE8D5] py-12 md:py-16"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="shrink-0">
                <h2 className="font-serif text-2xl font-semibold text-[#143322] sm:text-3xl">
                  What we serve
                </h2>
                <p className="mt-1 text-[15px] text-[#4C554C]">
                  Something familiar for everyone at the table.
                </p>
              </div>

              <ul
                className="flex flex-wrap gap-2.5 sm:gap-3"
                aria-label="Cuisines served"
              >
                {CUISINES.map((cuisine) => (
                  <li
                    key={cuisine}
                    className="border border-[#B88B31]/65 bg-[#FAF7EE] px-4 py-2 text-[15px] font-medium text-[#143322] whitespace-nowrap"
                  >
                    {cuisine}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. WHY PEOPLE COME BACK */}
        <section className="bg-[#F6F1E3] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium tracking-wide text-[#8F6A1E]">
                Warm, homely hospitality
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#143322] sm:text-4xl">
                Why people come back
              </h2>
              <div className="kasavu-rule mt-3 w-16" aria-hidden="true" />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {REASONS.map((item) => (
                <div
                  key={item.index}
                  className="border-t border-[#143322]/15 pt-5"
                >
                  <span className="font-serif text-sm font-semibold text-[#8F6A1E] tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#143322]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#4C554C]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. REVIEWS */}
        <section
          id="reviews"
          className="bg-[#143322] coconut-pattern-dark text-[#F6F1E3]"
        >
          <div className="kasavu-band" aria-hidden="true" />
          <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-20">
            <div
              className="flex items-center justify-center gap-1.5 text-[#DCBA6A]"
              aria-hidden="true"
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-5 w-5 fill-current" />
              ))}
            </div>

            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#FAF7EE] sm:text-4xl tabular-nums">
              {RESTAURANT.rating}★ on Google from {RESTAURANT.reviewCount} reviews
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#EFE8D5]/85">
              See what diners across Koramangala and Hosur Road share about
              their visits directly on Google Maps.
            </p>

            <a
              href={RESTAURANT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#DCBA6A] bg-[#B88B31] px-6 py-3 text-base font-semibold text-[#0E2519] transition-colors hover:bg-[#DCBA6A] whitespace-nowrap"
            >
              Read reviews on Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="kasavu-band" aria-hidden="true" />
        </section>

        {/* 6. TABLE BOOKING FORM */}
        <BookingSection />

        {/* 7. LOCATION */}
        <section
          id="location"
          className="border-t border-[#B88B31]/30 bg-[#EFE8D5] py-16 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Details column */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-sm font-medium tracking-wide text-[#8F6A1E]">
                    Find us in Koramangala
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#143322] sm:text-4xl">
                    Location &amp; Hours
                  </h2>
                  <div className="kasavu-rule mt-3 w-16" aria-hidden="true" />

                  <div className="mt-7 space-y-5 text-base leading-relaxed text-[#1C231D]">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-1 h-5 w-5 shrink-0 text-[#8F6A1E]"
                        aria-hidden="true"
                      />
                      <p>{RESTAURANT.address}</p>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-1 h-5 w-5 shrink-0 text-[#8F6A1E]"
                        aria-hidden="true"
                      />
                      <p>{RESTAURANT.hours}</p>
                    </div>

                    <div className="flex items-start gap-3">
                      <Car
                        className="mt-1 h-5 w-5 shrink-0 text-[#8F6A1E]"
                        aria-hidden="true"
                      />
                      <p>
                        Parking available for guests visiting by car or
                        two-wheeler.
                      </p>
                    </div>

                    <div className="flex items-start gap-3">
                      <Wifi
                        className="mt-1 h-5 w-5 shrink-0 text-[#8F6A1E]"
                        aria-hidden="true"
                      />
                      <p>Free Wi-Fi available inside the restaurant.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={RESTAURANT.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 bg-[#143322] px-6 py-3 text-base font-semibold text-[#F6F1E3] transition-colors hover:bg-[#1E4731] whitespace-nowrap"
                  >
                    <MapPin className="h-4 w-4 text-[#DCBA6A]" aria-hidden="true" />
                    Get Directions
                  </a>
                  <a
                    href={RESTAURANT.phoneHref}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#143322]/30 px-6 py-3 text-base font-medium text-[#143322] transition-colors hover:bg-[#FAF7EE] whitespace-nowrap tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#8F6A1E]" aria-hidden="true" />
                    {RESTAURANT.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Map Embed column (no API key) */}
              <div className="lg:col-span-7">
                <div className="h-full min-h-[300px] overflow-hidden border border-[#143322]/15 bg-[#FAF7EE]">
                  <iframe
                    title="Raandhal by Mishwar location map"
                    src={RESTAURANT.mapEmbedUrl}
                    className="h-full min-h-[320px] w-full border-0 lg:min-h-[400px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-[#0E2519] text-[#EFE8D5]">
        <div className="kasavu-band" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 md:pb-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-[#FAF7EE]">
                {RESTAURANT.name}
              </p>
              <p className="mt-1.5 text-sm text-[#DCBA6A]">
                {RESTAURANT.category} · {RESTAURANT.shortLocation}
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#EFE8D5]/80">
                {RESTAURANT.tagline}.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-serif text-lg font-semibold text-[#FAF7EE]">
                Address
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#EFE8D5]/80">
                {RESTAURANT.address}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-serif text-lg font-semibold text-[#FAF7EE]">
                Contact &amp; Hours
              </h3>
              <p className="mt-2 text-[15px] text-[#EFE8D5]/80">
                <a
                  href={RESTAURANT.phoneHref}
                  className="underline decoration-[#B88B31] underline-offset-4 hover:text-[#DCBA6A] tabular-nums"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </p>
              <p className="mt-2 text-[15px] text-[#EFE8D5]/80">
                {RESTAURANT.hours}
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-[#DCBA6A]/20 pt-6 text-sm text-[#EFE8D5]/65">
            <p>© {new Date().getFullYear()} {RESTAURANT.name}, Bengaluru.</p>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp "Book Table" button bottom-right */}
      <a
        href={reserveWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book a table on WhatsApp"
        className="fixed bottom-4 right-4 z-50 inline-flex h-11 items-center gap-2 rounded-full border border-[#DCBA6A] bg-[#143322] px-4 text-sm font-semibold text-[#FAF7EE] shadow-lg shadow-[#0E2519]/35 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1E4731] active:scale-[0.98] whitespace-nowrap sm:bottom-6 sm:right-6 sm:h-12 sm:px-5"
      >
        <MessageCircle className="h-5 w-5 text-[#DCBA6A]" aria-hidden="true" />
        Book Table
      </a>
    </div>
  );
}
