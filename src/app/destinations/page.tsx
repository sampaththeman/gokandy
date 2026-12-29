import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, CheckCircle2, MessageCircle } from "lucide-react";
import { DESTINATIONS } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "Sri Lanka Destinations Guide | Go Kandy Taxi" },
  description:
    "Explore Sri Lanka's top destinations with Go Kandy Taxi: travel times from Colombo Airport, best seasons to visit, and curated highlights.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-forest-deep text-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
            Island Destination Guide
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Explore Sri Lanka With a Local Driver
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-ivory/80 text-base sm:text-lg">
            Realistic driving times, seasonal advice, and iconic highlights
            across Sri Lanka&apos;s cultural, highland, wildlife, and coastal
            regions.
          </p>
        </div>
      </section>

      {/* Quick-reference summary table */}
      <section className="pt-14 lg:pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
          Sri Lanka Destinations at a Glance
        </h2>
        <p className="mt-3 text-sm text-ink-muted max-w-3xl leading-relaxed">
          Approximate private-car driving times from Colombo Bandaranaike
          International Airport (CMB) and the best months to visit each region.
          Every route is privately chauffeured and fully customizable.
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-forest/10 shadow-sm">
          <table className="w-full text-left text-sm border-collapse">
            <caption className="sr-only">
              Sri Lanka destinations with driving time from Colombo Airport (CMB)
              and best time to visit
            </caption>
            <thead>
              <tr className="bg-forest text-ivory">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Destination
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Region
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Drive from Colombo Airport (CMB)
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Best Time to Visit
                </th>
              </tr>
            </thead>
            <tbody>
              {DESTINATIONS.map((dest, idx) => (
                <tr
                  key={dest.slug}
                  className={idx % 2 === 1 ? "bg-sand/40" : "bg-white"}
                >
                  <th
                    scope="row"
                    className="px-4 py-3 font-semibold text-forest align-top"
                  >
                    {dest.name}
                  </th>
                  <td className="px-4 py-3 text-ink-muted align-top">
                    {dest.region}
                  </td>
                  <td className="px-4 py-3 text-ink align-top">
                    {dest.travelFromCmb}
                  </td>
                  <td className="px-4 py-3 text-ink align-top">
                    {dest.bestTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {DESTINATIONS.map((dest, idx) => (
          <article
            key={dest.slug}
            className="grid lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white border border-forest/10 overflow-hidden shadow-sm p-5 sm:p-8"
          >
            <div
              className={`lg:col-span-5 relative h-72 sm:h-80 rounded-2xl overflow-hidden ${
                idx % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <Image
                src={dest.image}
                alt={`${dest.name}, Sri Lanka`}
                fill
                preload={idx === 0}
                fetchPriority={idx === 0 ? "high" : "auto"}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {dest.region}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
                {dest.name}
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                {dest.tagline}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs text-ink">
                <div className="flex items-start gap-2 rounded-xl bg-sand/70 p-3.5">
                  <Clock className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>{dest.travelFromCmb}</span>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-sand/70 p-3.5">
                  <Calendar className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" />
                  <span>Best time: {dest.bestTime}</span>
                </div>
              </div>

              <ul className="grid sm:grid-cols-2 gap-2 pt-2 text-sm text-ink">
                {dest.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Go Kandy Taxi, I would like to visit ${dest.name} in Sri Lanka.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-ivory hover:bg-forest-mid transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold-light" />
                  <span>Enquire About {dest.name}</span>
                </a>
                <Link
                  href="/itineraries"
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 px-5 py-2.5 text-xs font-semibold text-forest hover:border-gold transition-colors"
                >
                  <span>View Matching Itineraries</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
