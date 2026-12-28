import type { Metadata } from "next";
import Link from "next/link";
import {
  PlaneLanding,
  Car,
  Compass,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, VEHICLES } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Taxi & Chauffeur Services | Colombo Airport Transfers & Private Drivers",
  description:
    "24/7 Colombo Airport (CMB) transfers, private English-speaking chauffeur hire, and air-conditioned sedan, SUV & family van rentals across Sri Lanka.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-forest-deep text-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
            24/7 Islandwide Transport
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Our Private Chauffeur &amp; Taxi Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-ivory/80 text-base sm:text-lg">
            From seamless Colombo Airport pickups to multi-day Sri Lanka round
            tours, every journey is private, punctual, and tailored to you.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Airport Transfer */}
        <div
          id="airport-transfer"
          className="scroll-mt-28 rounded-3xl bg-white border border-forest/10 p-8 sm:p-12 shadow-sm"
        >
          <div className="flex items-center gap-3 text-gold-dark text-xs font-semibold uppercase tracking-widest mb-3">
            <PlaneLanding className="h-4 w-4" />
            24/7 Colombo Airport (CMB)
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            Airport Transfer Colombo to Kandy &amp; Islandwide
          </h2>
          <p className="mt-4 text-ink-muted leading-relaxed max-w-3xl">
            Skip the arrivals-hall hassle. Your Go Kandy Taxi chauffeur tracks
            your flight at Bandaranaike International Airport (CMB), meets you
            with a name board, assists with luggage, and drives you directly to
            Kandy, Sigiriya, Galle, Ella, or Colombo.
          </p>
          <div className="mt-6 grid sm:grid-cols-3 gap-4 text-sm text-ink">
            <div className="rounded-2xl bg-sand p-4">
              <p className="font-semibold text-forest">CMB to Kandy</p>
              <p className="text-xs text-ink-muted mt-1">
                Typically 10,000–15,000 LKR depending on vehicle &amp; arrival hour
              </p>
            </div>
            <div className="rounded-2xl bg-sand p-4">
              <p className="font-semibold text-forest">Flight Tracking</p>
              <p className="text-xs text-ink-muted mt-1">
                No extra stress for delayed flights or early-morning landings
              </p>
            </div>
            <div className="rounded-2xl bg-sand p-4">
              <p className="font-semibold text-forest">Direct Expressways</p>
              <p className="text-xs text-ink-muted mt-1">
                Fast Southern &amp; Katunayake Expressway access
              </p>
            </div>
          </div>
          <a
            href={buildWhatsAppUrl(
              "Hello Go Kandy Taxi, I would like to book a Colombo Airport (CMB) transfer."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory hover:bg-forest-mid transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-gold-light" />
            <span>Book Airport Transfer on WhatsApp</span>
          </a>
        </div>

        {/* Private Driver */}
        <div
          id="private-driver"
          className="scroll-mt-28 rounded-3xl bg-white border border-forest/10 p-8 sm:p-12 shadow-sm"
        >
          <div className="flex items-center gap-3 text-gold-dark text-xs font-semibold uppercase tracking-widest mb-3">
            <Compass className="h-4 w-4" />
            Multi-Day Round Tours
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            Private Chauffeur Service in Sri Lanka
          </h2>
          <p className="mt-4 text-ink-muted leading-relaxed max-w-3xl">
            Ideal for 3- to 14-day Sri Lanka itineraries. Your verified,
            English-speaking chauffeur stays with you for the entire trip,
            handling mountain roads, local recommendations, and luggage
            transfers while you enjoy scenic train rides or hikes.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm text-ink">
            {[
              "Verified, courteous local chauffeurs",
              "Fuel, highway tolls & driver accommodation included in quote",
              "Flexible sightseeing stops & photo breaks",
              "Complimentary bottled water & tissue boxes",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-forest shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/itineraries"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest-deep hover:bg-gold-light transition-colors"
            >
              <span>Browse 10 Tour Itineraries</span>
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hello Go Kandy Taxi, I would like to hire a private chauffeur for a multi-day Sri Lanka tour."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-forest hover:border-gold transition-colors"
            >
              <span>Request Custom Quote</span>
            </a>
          </div>
        </div>

        {/* Outstation & Rentals */}
        <div
          id="rentals"
          className="scroll-mt-28 rounded-3xl bg-white border border-forest/10 p-8 sm:p-12 shadow-sm"
        >
          <div className="flex items-center gap-3 text-gold-dark text-xs font-semibold uppercase tracking-widest mb-3">
            <Car className="h-4 w-4" />
            Point-to-Point &amp; Day Tours
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            Outstation Rides &amp; Chauffeur-Driven Vehicles
          </h2>
          <p className="mt-4 text-ink-muted leading-relaxed max-w-3xl">
            Need a reliable ride from Kandy to Ella, Sigiriya, Galle,
            Trincomalee, or Nuwara Eliya? Choose from our air-conditioned fleet
            tailored to your group size and luggage.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VEHICLES.map((v) => (
              <div
                key={v.id}
                className="rounded-2xl bg-sand/70 p-5 border border-forest/10"
              >
                <p className="text-xs font-semibold text-gold-dark">
                  {v.passengers}
                </p>
                <h3 className="font-serif text-xl font-semibold text-forest mt-1">
                  {v.name}
                </h3>
                <p className="text-xs text-ink-muted mt-1">{v.examples}</p>
                <p className="text-xs text-ink mt-3">{v.idealFor}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-forest" />
            <span>
              24/7 Dispatch Support: {SITE_CONFIG.phoneDisplay} •{" "}
              {SITE_CONFIG.address}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
