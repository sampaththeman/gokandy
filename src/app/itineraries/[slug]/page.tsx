import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Clock,
  MapPin,
  Users,
  Calendar,
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
} from "lucide-react";
import { ITINERARIES, getItineraryBySlug } from "@/data/itineraries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_CONFIG } from "@/data/site";

export async function generateStaticParams() {
  return ITINERARIES.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = getItineraryBySlug(slug);
  if (!tour) {
    return { title: "Itinerary Not Found" };
  }

  return {
    title: { absolute: tour.seoTitle },
    description: tour.metaDescription,
    keywords: [tour.seoKeyword, tour.title, "Sri Lanka private driver", "Go Kandy Taxi"],
    alternates: {
      canonical: `/itineraries/${tour.slug}`,
    },
    openGraph: {
      title: tour.seoTitle,
      description: tour.metaDescription,
      url: `${SITE_CONFIG.url}/itineraries/${tour.slug}`,
      images: [
        {
          url: tour.heroImage,
          width: 1280,
          height: 853,
          alt: tour.heroAlt,
        },
      ],
    },
  };
}

export default async function ItineraryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getItineraryBySlug(slug);
  if (!tour) notFound();

  const relatedTours = tour.relatedSlugs
    .map((s) => getItineraryBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const whatsappBookHref = buildWhatsAppUrl(
    `Hello Go Kandy Taxi & Tours, I would like to book or customize Itinerary ${tour.number}: ${tour.title} (${tour.duration}).`
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        name: tour.title,
        description: tour.metaDescription,
        touristType: tour.targetAudience,
        provider: {
          "@type": "TaxiService",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          telephone: SITE_CONFIG.phoneDisplay,
        },
        itinerary: {
          "@type": "ItemList",
          numberOfItems: tour.days.length,
          itemListElement: tour.days.map((d, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: `Day ${d.day}: ${d.title}`,
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: tour.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative bg-forest-deep text-ivory overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={tour.heroImage}
            alt={tour.heroAlt}
            fill
            preload
            fetchPriority="high"
            className="object-cover opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/70 to-forest-deep/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
          <Link
            href="/itineraries"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-light hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Sri Lanka Itineraries
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="rounded-full bg-gold px-3.5 py-1 text-xs font-semibold text-forest-deep">
              Itinerary {tour.number}
            </span>
            <span className="rounded-full border border-ivory/25 px-3.5 py-1 text-xs font-medium text-ivory">
              {tour.duration}
            </span>
            <span className="rounded-full border border-ivory/25 px-3.5 py-1 text-xs font-medium text-gold-light">
              {tour.category}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold max-w-4xl leading-tight">
            {tour.title}
          </h1>
          <p className="mt-4 flex items-center gap-2 text-sm sm:text-base text-gold-light font-medium">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{tour.route}</span>
          </p>
          <p className="mt-5 max-w-3xl text-base sm:text-lg text-ivory/85 leading-relaxed">
            {tour.overview}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={whatsappBookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest-deep shadow-lg hover:bg-gold-light transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book or Customize on WhatsApp</span>
            </a>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3.5 text-sm font-semibold text-ivory hover:border-gold-light transition-colors"
            >
              <span>Included Chauffeur Services</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Day-by-Day & Travel Info */}
            <div className="lg:col-span-8 space-y-14">
              {/* Day-by-Day */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark mb-2">
                  Day-by-Day Plan
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest mb-8">
                  Your {tour.daysCount}-Day Private Route
                </h2>

                <div className="space-y-6">
                  {tour.days.map((day) => (
                    <div
                      key={day.day}
                      className="rounded-3xl bg-white border border-forest/10 p-6 sm:p-8 shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center rounded-full bg-forest px-3.5 py-1 text-xs font-semibold text-gold-light">
                          Day {day.day}
                        </span>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-ink-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-gold-dark" />
                            {day.driveTime}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="h-3.5 w-3.5 text-gold-dark" />
                            Overnight: {day.overnight}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-forest">
                        {day.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-gold-dark">
                        {day.route}
                      </p>
                      <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                        {day.summary}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-forest/10 grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-ink">
                        {day.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Time & Important Info */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-sand p-7 border border-forest/10">
                  <div className="flex items-center gap-2 text-forest font-serif text-2xl font-semibold mb-3">
                    <Calendar className="h-5 w-5 text-gold-dark" />
                    <h2>Best Time to Visit</h2>
                  </div>
                  <p className="text-sm text-ink leading-relaxed mb-4">
                    {tour.bestTimeToVisit.summary}
                  </p>
                  <ul className="space-y-2 text-xs text-ink-muted">
                    {tour.bestTimeToVisit.seasons.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="text-gold-dark font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl bg-white p-7 border border-forest/10">
                  <div className="flex items-center gap-2 text-forest font-serif text-2xl font-semibold mb-3">
                    <AlertCircle className="h-5 w-5 text-gold-dark" />
                    <h2>Important Travel Info</h2>
                  </div>
                  <ul className="space-y-3 text-sm text-ink-muted">
                    {tour.importantInfo.map((info) => (
                      <li key={info} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                        <span>{info}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQs */}
              {tour.faqs.length > 0 && (
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-forest mb-6">
                    Itinerary Questions
                  </h2>
                  <FaqAccordion items={tour.faqs} />
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                <div className="rounded-3xl bg-forest text-ivory p-7 shadow-xl border border-gold/25">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                    Private Chauffeur Package
                  </p>
                  <h3 className="font-serif text-2xl font-semibold mt-1">
                    {tour.shortTitle}
                  </h3>
                  <p className="text-sm text-ivory/80 mt-2">{tour.duration}</p>

                  <div className="mt-5 pt-5 border-t border-ivory/15 space-y-3 text-sm text-ivory/85">
                    <div className="flex items-start gap-2.5">
                      <Users className="h-4 w-4 text-gold-light shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-ivory">Ideal For</p>
                        <p className="text-xs text-ivory/75">
                          {tour.targetAudience}
                        </p>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-xs text-ivory/80">
                    {tour.suitableFor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-gold-light shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={whatsappBookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-forest-deep hover:bg-gold-light transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Get Quote on WhatsApp</span>
                  </a>
                  <p className="mt-3 text-center text-[11px] text-ivory/65">
                    24/7 Kandy Dispatch • {SITE_CONFIG.phoneDisplay}
                  </p>
                </div>

                {/* Related Itineraries */}
                <div className="rounded-3xl bg-white border border-forest/10 p-6">
                  <h3 className="font-serif text-xl font-semibold text-forest mb-4">
                    Similar Sri Lanka Routes
                  </h3>
                  <div className="space-y-4">
                    {relatedTours.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/itineraries/${rel.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl p-2 hover:bg-sand/60 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-semibold text-forest group-hover:text-gold-dark">
                            {rel.title}
                          </p>
                          <p className="text-xs text-ink-muted">{rel.duration}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gold-dark shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
