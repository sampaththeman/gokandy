import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  Compass,
  PlaneLanding,
  Car,
  Users,
  CheckCircle2,
  Star,
  MapPin,
  ArrowRight,
  MessageCircle,
  ExternalLink,
  Luggage,
} from "lucide-react";
import {
  SITE_CONFIG,
  DESTINATIONS,
  VEHICLES,
  GENUINE_TESTIMONIALS,
  HOMEPAGE_FAQS,
} from "@/data/site";
import { ITINERARIES } from "@/data/itineraries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TripEnquiryWidget } from "@/components/TripEnquiryWidget";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CustomItinerarySection } from "@/components/CustomItinerarySection";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export default function HomePage() {
  const featuredItineraries = ITINERARIES.slice(0, 6);

  const generalWhatsAppHref = buildWhatsAppUrl(
    "Hello Go Kandy Taxi & Tours, I would like to plan my Sri Lanka trip with a private driver."
  );
  const airportWhatsAppHref = buildWhatsAppUrl(
    "Hello Go Kandy Taxi & Tours, I need a 24/7 Colombo Airport (CMB) transfer."
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
        image: `${SITE_CONFIG.url}/images/destinations/hero-ella.jpg`,
        telephone: SITE_CONFIG.phoneDisplay,
        email: SITE_CONFIG.email,
        priceRange: "$$",
        areaServed: [
          { "@type": "Country", name: "Sri Lanka" },
          { "@type": "City", name: "Kandy" },
          { "@type": "City", name: "Colombo" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "325A William Gopallawa Mawatha",
          addressLocality: "Kandy",
          postalCode: "21000",
          addressCountry: "LK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_CONFIG.geo.latitude,
          longitude: SITE_CONFIG.geo.longitude,
        },
        openingHours: "Mo-Su 00:00-23:59",
        sameAs: Object.values(SITE_CONFIG.social),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: SITE_CONFIG.googleRating.ratingValue,
          reviewCount: SITE_CONFIG.googleRating.reviewCount,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-forest-deep text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/destinations/hero-ella.jpg"
            alt="Nine Arch Bridge surrounded by lush Sri Lankan tea hills in Ella"
            fill
            preload
            fetchPriority="high"
            className="object-cover object-center opacity-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest-deep/60 to-forest-deep/95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-24 lg:pb-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light mb-6">
              Kandy &amp; Islandwide Private Chauffeurs • 24/7
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-semibold leading-[1.08] tracking-tight text-ivory">
              Discover Sri Lanka With Your Own Private Driver
            </h1>
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-ivory/85 leading-relaxed max-w-2xl">
              Travel beyond the ordinary. From ancient kingdoms and misty
              mountains to golden beaches and unforgettable wildlife, your
              dedicated English-speaking chauffeur makes every mile of the
              island effortless.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/itineraries"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest-deep shadow-lg hover:bg-gold-light transition-colors"
              >
                <span>Explore Our Itineraries</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={generalWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/35 bg-forest/50 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-ivory hover:border-gold-light hover:text-gold-light transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" />
                <span>Plan Your Trip on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Hero Travel Enquiry Widget */}
          <div className="mt-12 lg:mt-14">
            <TripEnquiryWidget />
          </div>
        </div>
      </section>

      {/* 2. WHY TRAVEL WITH GO KANDY TAXI? */}
      <section className="py-20 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Go Kandy Difference"
            title="Why Travel With Go Kandy Taxi?"
            description="Trusted by international visitors from the UK, US, Europe, India, Pakistan, and Malaysia for safe, punctual, and warm Sri Lankan hospitality."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Verified Local Chauffeurs",
                desc: "Background-verified, English-speaking Sri Lankan drivers experienced with mountain passes, heritage sites, and international guests.",
              },
              {
                icon: Clock,
                title: "24/7 Flight-Tracked Pickups",
                desc: "Round-the-clock arrivals at Colombo Bandaranaike International Airport (CMB) with name-board meet & greet and zero late-night stress.",
              },
              {
                icon: Compass,
                title: "100% Flexible Private Pace",
                desc: "Stop whenever you wish for Ceylon tea, waterfall photos, spice gardens, or local lunches—your itinerary moves on your schedule.",
              },
              {
                icon: Star,
                title: "4.8/5 Google Rated Service",
                desc: "Backed by genuine 4.8-star guest feedback and a physical dispatch office on William Gopallawa Mawatha in Kandy.",
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-forest/10 bg-white p-7 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold-light mb-5">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-forest mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. POPULAR SRI LANKA ITINERARIES */}
      <section className="py-20 lg:py-28 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Curated Private Routes"
              title="Popular Sri Lanka Itineraries"
              description="Each journey is privately chauffeured and completely customizable—crafted with realistic driving times and seasonal insights."
            />
            <Link
              href="/itineraries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold-dark transition-colors shrink-0"
            >
              <span>View All 10 Itineraries</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredItineraries.map((tour, idx) => (
              <Reveal key={tour.slug} delay={idx * 0.06}>
                <article className="group h-full flex flex-col rounded-3xl bg-white border border-forest/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <Link
                    href={`/itineraries/${tour.slug}`}
                    className="relative h-60 w-full overflow-hidden block"
                  >
                    <Image
                      src={tour.heroImage}
                      alt={tour.heroAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-forest">
                        {tour.duration}
                      </span>
                      <span className="rounded-full bg-forest/85 px-3 py-1 text-xs font-medium text-gold-light">
                        {tour.category}
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 flex-1 flex flex-col">
                    <Link href={`/itineraries/${tour.slug}`}>
                      <h3 className="font-serif text-2xl font-semibold text-forest group-hover:text-gold-dark transition-colors">
                        {tour.title}
                      </h3>
                    </Link>
                    <p className="mt-2 text-xs font-medium text-gold-dark leading-relaxed">
                      {tour.route}
                    </p>
                    <p className="mt-3 text-sm text-ink-muted leading-relaxed flex-1">
                      {tour.overview}
                    </p>
                    <div className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between">
                      <Link
                        href={`/itineraries/${tour.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold-dark transition-colors"
                      >
                        <span>View Day-by-Day</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello Go Kandy Taxi, I am interested in Itinerary ${tour.number}: ${tour.title} (${tour.duration}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-gold-dark hover:underline"
                      >
                        Enquire →
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPLORE DESTINATIONS */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Island Highlights"
            title="Explore Sri Lanka's Iconic Destinations"
            description="From UNESCO ancient cities and emerald tea country to wild national parks and golden coastlines."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.slug} delay={idx * 0.05}>
                <Link
                  href="/destinations"
                  className="group relative block h-80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <Image
                    src={dest.image}
                    alt={`${dest.name}, Sri Lanka`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/30 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-ivory">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold-light font-semibold">
                      {dest.region}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold mt-1">
                      {dest.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-ivory/80 line-clamp-2">
                      {dest.tagline}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 6. AIRPORT TRANSFER & PRIVATE CHAUFFEUR SERVICES */}
      <section className="py-20 lg:py-28 bg-forest text-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Airport Transfers */}
            <Reveal>
              <div className="h-full rounded-3xl bg-forest-mid/60 border border-ivory/15 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/30 px-3.5 py-1 text-xs font-semibold text-gold-light mb-5">
                    <PlaneLanding className="h-4 w-4" />
                    24/7 Bandaranaike Airport (CMB)
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory">
                    Colombo Airport Transfer Services
                  </h2>
                  <p className="mt-4 text-ivory/80 leading-relaxed">
                    Touch down to a warm welcome. Your chauffeur monitors your
                    flight arrival, greets you in the arrivals hall, and takes
                    you directly to Kandy, Sigiriya, Galle, Ella, or Colombo.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-ivory/85">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
                      <span>
                        Colombo Airport (CMB) to Kandy typically 10,000–15,000
                        LKR depending on vehicle &amp; time
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
                      <span>
                        Complimentary flight delay waiting &amp; bottled water
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
                      <span>
                        Direct expressway transfers to Negombo, Galle, Mirissa
                        &amp; Cultural Triangle
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={airportWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-deep hover:bg-gold-light transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book Airport Pickup</span>
                  </a>
                  <Link
                    href="/services#airport-transfer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-5 py-3 text-sm font-medium text-ivory hover:border-gold-light transition-colors"
                  >
                    <span>Transfer Details</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Private Chauffeur Services */}
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-forest-mid/60 border border-ivory/15 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/30 px-3.5 py-1 text-xs font-semibold text-gold-light mb-5">
                    <Car className="h-4 w-4" />
                    Dedicated Islandwide Driver
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory">
                    Private Chauffeur Services
                  </h2>
                  <p className="mt-4 text-ivory/80 leading-relaxed">
                    Skip crowded buses and rigid group tours. Travel across Sri
                    Lanka with one dedicated English-speaking chauffeur who
                    knows hidden viewpoints, trusted local eateries, and safe
                    mountain routes.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-ivory/85">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
                      <span>
                        Multi-day round-island hire (3 to 14+ days) with luggage
                        security
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
                      <span>
                        Seamless Kandy / Nanu Oya to Ella train luggage drop-off
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
                      <span>
                        Transparent quotes covering vehicle, fuel, and driver
                        expenses
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={generalWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-deep hover:bg-gold-light transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Hire a Private Driver</span>
                  </a>
                  <Link
                    href="/services#private-driver"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-5 py-3 text-sm font-medium text-ivory hover:border-gold-light transition-colors"
                  >
                    <span>Explore Service</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. OUR VEHICLES */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Modern Air-Conditioned Fleet"
            title="Choose the Right Vehicle for Your Journey"
            description="Clean, well-maintained sedans, SUVs, family vans, and touring mini-coaches stocked with bottled water and comfort amenities."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VEHICLES.map((v, idx) => (
              <Reveal key={v.id} delay={idx * 0.06}>
                <div className="h-full rounded-3xl bg-white border border-forest/10 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                      {v.passengers}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-forest mt-1">
                      {v.name}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1">{v.examples}</p>

                    <div className="mt-4 pt-4 border-t border-forest/10 space-y-2 text-xs text-ink">
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-gold-dark shrink-0" />
                        <span>{v.passengers}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Luggage className="h-3.5 w-3.5 text-gold-dark shrink-0" />
                        <span>{v.luggage}</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs text-ink-muted">
                      {v.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-forest shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Go Kandy Taxi, I would like a quote for a ${v.name} (${v.passengers}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 px-4 py-2.5 text-xs font-semibold text-forest hover:bg-forest hover:text-ivory transition-colors"
                  >
                    <span>Request {v.name}</span>
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. HOW BOOKING WORKS */}
      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Simple & Transparent"
            title="How Booking Works"
            description="No complicated portals—direct communication with your Kandy travel team from first enquiry to farewell."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Share Your Dates & Route",
                desc: "Send your flight arrival, destinations, or chosen itinerary via our WhatsApp enquiry form.",
              },
              {
                step: "02",
                title: "Receive a Clear Quote",
                desc: "We confirm vehicle availability, realistic travel times, and an all-inclusive price.",
              },
              {
                step: "03",
                title: "Meet Your Chauffeur",
                desc: "Your driver greets you on time at Colombo Airport (CMB) or your hotel with a name sign.",
              },
              {
                step: "04",
                title: "Explore Sri Lanka Effortlessly",
                desc: "Enjoy flexible sightseeing stops, local insights, and 24/7 support throughout your stay.",
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.07}>
                <div className="h-full rounded-2xl bg-ivory border border-forest/10 p-7">
                  <span className="font-serif text-4xl font-semibold text-gold-dark/70">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-forest mt-3">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GENUINE CUSTOMER TESTIMONIALS */}
      <section className="py-20 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verified Guest Voices"
            title="What Our Travellers Say"
            description={`Rated ${SITE_CONFIG.googleRating.ratingValue}/5 across ${SITE_CONFIG.googleRating.reviewCount} Google reviews and featured on Tripadvisor.`}
          />

          <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {GENUINE_TESTIMONIALS.map((review, idx) => (
              <Reveal key={review.id} delay={idx * 0.08}>
                <blockquote className="h-full rounded-3xl bg-white border border-forest/10 p-8 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-gold mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold" />
                      ))}
                    </div>
                    <p className="text-base sm:text-lg text-ink leading-relaxed italic">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between">
                    <div>
                      <p className="font-serif text-xl font-semibold text-forest">
                        {review.author}
                      </p>
                      <p className="text-xs text-ink-muted">{review.source}</p>
                    </div>
                    <MapPin className="h-4 w-4 text-gold-dark" />
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.social.tripadvisor}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-2.5 text-xs font-semibold text-forest hover:border-gold transition-colors"
            >
              <span>Read Reviews on Tripadvisor</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE_CONFIG.googleRating.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-2.5 text-xs font-semibold text-forest hover:border-gold transition-colors"
            >
              <span>Google Reviews ({SITE_CONFIG.googleRating.ratingValue}/5)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-sand/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Travel Planning"
            title="Frequently Asked Questions"
            description="Practical answers for international visitors planning airport transfers and private tours in Sri Lanka."
          />
          <div className="mt-10">
            <FaqAccordion items={HOMEPAGE_FAQS} />
          </div>
        </div>
      </section>

      {/* 11. CUSTOM ITINERARY ENQUIRY */}
      <CustomItinerarySection />

      {/* 12. FINAL WHATSAPP CTA */}
      <section className="py-20 bg-forest-deep text-ivory text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
              24/7 Kandy Chauffeur Concierge
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight">
              Ready to Explore Sri Lanka With Your Own Private Driver?
            </h2>
            <p className="mt-4 text-ivory/80 text-base sm:text-lg">
              Message us on WhatsApp with your arrival date and dream route—our
              local team replies promptly with a clear, custom quote.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={generalWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-forest-deep shadow-lg hover:bg-gold-light transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp ({SITE_CONFIG.phoneDisplay})</span>
              </a>
              <Link
                href="/itineraries"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-7 py-4 text-sm font-semibold text-ivory hover:border-gold-light hover:text-gold-light transition-colors"
              >
                <span>Browse All 10 Itineraries</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
