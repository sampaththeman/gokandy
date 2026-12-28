import type { Metadata } from "next";
import Link from "next/link";
import { ITINERARIES } from "@/data/itineraries";
import { ItinerariesCatalog } from "@/components/ItinerariesCatalog";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Itineraries | 10 Curated Private Chauffeur Routes",
  description:
    "Explore 10 complete Sri Lanka private driver itineraries—from our 7-day Classic Discovery and 5-day Hill Country Escape to Yala Safaris, Galle Fort & the Ramayana Trail.",
  alternates: {
    canonical: "/itineraries",
  },
};

export default function ItinerariesPage() {
  const customHref = buildWhatsAppUrl(
    "Hello Go Kandy Taxi, I would like to customize a Sri Lanka private tour itinerary."
  );

  return (
    <div className="bg-ivory">
      <section className="bg-forest-deep text-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
            Private Chauffeur Journeys
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Curated Sri Lanka Itineraries
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-ivory/80 text-base sm:text-lg">
            Every route below is 100% private with an English-speaking local
            driver, realistic travel times, and full flexibility to customize
            stops.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ItinerariesCatalog itineraries={ITINERARIES} />
        </div>
      </section>

      <section className="py-16 bg-sand border-t border-forest/10 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-forest">
            Want to Combine Two Routes?
          </h2>
          <p className="mt-3 text-ink-muted">
            Tell us your arrival date, group size, and must-see places—we will
            tailor an exact day-by-day plan and vehicle quote.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href={customHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-ivory hover:bg-forest-mid transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-gold-light" />
              <span>Customize on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 px-7 py-3.5 text-sm font-semibold text-forest hover:border-gold transition-colors"
            >
              <span>Contact Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
