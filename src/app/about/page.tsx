import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, Star, ShieldCheck, MessageCircle } from "lucide-react";
import { SITE_CONFIG, GENUINE_TESTIMONIALS } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "About Go Kandy Taxi | Trusted Kandy Chauffeurs" },
  description:
    "Based at 325A William Gopallawa Mawatha, Kandy, Go Kandy Taxi & Tours provides 24/7 airport transfers and verified private drivers across Sri Lanka.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Go Kandy Taxi & Tours, I would like to learn more about your private chauffeur services."
  );

  return (
    <div className="bg-ivory">
      <section className="bg-forest-deep text-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
            Our Story &amp; Standards
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold">
            About Go Kandy Taxi &amp; Tours
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-ivory/80 text-base sm:text-lg">
            Rooted in Sri Lanka&apos;s hill capital, we connect international
            travellers with verified local chauffeurs for effortless, memorable
            journeys across the island.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative h-80 sm:h-[28rem] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/images/destinations/kandy.jpg"
              alt="Temple of the Sacred Tooth Relic in Kandy, Sri Lanka"
              fill
              preload
              fetchPriority="high"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Based in Kandy, Serving All of Sri Lanka
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
              Personal Hospitality, Punctual Dispatch
            </h2>
            <p className="text-ink-muted leading-relaxed">
              Operating 24 hours a day from {SITE_CONFIG.address}, Go Kandy Taxi
              &amp; Tours specializes in private airport transfers from Colombo
              Bandaranaike International Airport (CMB) and multi-day chauffeur
              tours across Sri Lanka.
            </p>
            <p className="text-ink-muted leading-relaxed">
              Whether you are visiting from the United Kingdom, United States,
              France, Italy, India, Pakistan, or Malaysia, we pair clean,
              air-conditioned vehicles with courteous, background-verified local
              drivers who treat every guest with genuine Sri Lankan warmth.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2 text-sm">
              <div className="rounded-2xl bg-white border border-forest/10 p-4 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-forest">Verified Drivers</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    English-speaking, punctual, mountain-road experienced
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-forest/10 p-4 flex items-start gap-3">
                <Clock className="h-5 w-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-forest">24/7 Operations</p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Day &amp; night airport pickups and WhatsApp support
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory hover:bg-forest-mid transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" />
                <span>Chat With Our Kandy Team</span>
              </a>
              <Link
                href="/itineraries"
                className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-forest hover:border-gold transition-colors"
              >
                <span>Explore Itineraries</span>
              </Link>
            </div>
          </div>
        </div>

        {/* What to Expect */}
        <div className="mt-20 pt-16 border-t border-forest/10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              What to Expect
            </p>
            <h2 className="font-serif text-3xl font-semibold text-forest mt-2">
              Private Travel, Planned Around You
            </h2>
            <p className="mt-5 text-ink-muted leading-relaxed">
              Go Kandy Taxi &amp; Tours is a private chauffeur and tour service
              based in Kandy, Sri Lanka&apos;s hill capital, serving visitors
              right across the island. Every journey is a dedicated private
              hire&nbsp;&mdash; never a shared bus or a rigid group tour&nbsp;&mdash;
              so you set the pace, choose the stops, and travel on your own
              schedule from the moment you land to your final farewell.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              Our drivers are background-verified, English-speaking local
              chauffeurs who know Sri Lanka&apos;s mountain passes, heritage
              sites, and coastal roads first-hand. They are experienced hosting
              international guests&nbsp;&mdash; regularly welcoming travellers
              from the United Kingdom, United States, Europe, India, Pakistan,
              and Malaysia&nbsp;&mdash; and pair safe, unhurried driving with
              genuine Sri Lankan hospitality, local food recommendations, and
              honest advice on what is worth your time.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              Choose from a modern, air-conditioned fleet to match your group:
              private sedans for couples and airport transfers, executive SUVs
              for hill-country routes, family vans for groups of four to eight,
              and touring mini-coaches for larger parties. Each vehicle is kept
              clean and well maintained, with complimentary bottled water as
              standard.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              From Kandy we cover the whole island: 24/7 flight-tracked airport
              transfers from Colombo Bandaranaike International Airport (CMB),
              the Cultural Triangle of Sigiriya, Dambulla, Anuradhapura, and
              Polonnaruwa, the tea-country highlands of Nuwara Eliya and Ella,
              the southern coast around Galle and Mirissa, the wildlife parks of
              Yala and Udawalawe, and the eastern beaches of Trincomalee.
            </p>
            <p className="mt-4 text-ink-muted leading-relaxed">
              Booking is refreshingly simple. Share your arrival details, route,
              and passenger count over WhatsApp, and we reply with vehicle
              options, realistic driving times, and a clear all-inclusive quote
              covering vehicle, fuel, and driver expenses&nbsp;&mdash; no hidden
              charges and no complicated prepayment portals.
            </p>
          </div>
        </div>

        {/* Genuine Reviews */}
        <div className="mt-16 pt-16 border-t border-forest/10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              {SITE_CONFIG.googleRating.ratingValue}/5 Google Rating ({SITE_CONFIG.googleRating.reviewCount} Reviews)
            </p>
            <h2 className="font-serif text-3xl font-semibold text-forest mt-2">
              Verified Guest Feedback
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {GENUINE_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl bg-white border border-forest/10 p-7 shadow-sm"
              >
                <div className="flex gap-1 text-gold mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold" />
                  ))}
                </div>
                <p className="text-ink italic leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-4 font-serif text-lg font-semibold text-forest">
                  — {t.author}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Office Bar */}
        <div className="mt-16 rounded-3xl bg-sand p-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-gold-dark" />
            <span className="text-sm font-medium text-forest">
              {SITE_CONFIG.address}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-gold-dark" />
            <a
              href={SITE_CONFIG.telHref}
              className="text-sm font-semibold text-forest hover:underline"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
