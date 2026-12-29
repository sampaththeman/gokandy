"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { Itinerary } from "@/data/itineraries";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORIES = [
  "All",
  "Classic",
  "Highlands",
  "Heritage",
  "Coast",
  "Wildlife",
  "Spiritual",
  "Luxury",
] as const;

export function ItinerariesCatalog({
  itineraries,
}: {
  itineraries: Itinerary[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? itineraries
      : itineraries.filter((t) => t.category === activeCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-forest text-ivory shadow-sm"
                  : "bg-white text-ink border border-forest/15 hover:border-gold"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((tour, index) => (
          <article
            key={tour.slug}
            className="group flex flex-col rounded-3xl bg-white border border-forest/10 overflow-hidden shadow-sm hover:shadow-xl transition-all"
          >
            <Link
              href={`/itineraries/${tour.slug}`}
              className="relative h-60 w-full overflow-hidden block"
            >
              <Image
                src={tour.heroImage}
                alt={tour.heroAlt}
                fill
                preload={index === 0}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="rounded-full bg-ivory/95 px-3 py-1 text-xs font-semibold text-forest">
                  Itinerary {tour.number}
                </span>
                <span className="rounded-full bg-forest/90 px-3 py-1 text-xs font-medium text-gold-light">
                  {tour.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs text-ivory/95 font-medium">
                <Clock className="h-3.5 w-3.5 text-gold-light" />
                <span>{tour.duration}</span>
              </div>
            </Link>

            <div className="p-6 flex-1 flex flex-col">
              <Link href={`/itineraries/${tour.slug}`}>
                <h2 className="font-serif text-2xl font-semibold text-forest group-hover:text-gold-dark transition-colors">
                  {tour.title}
                </h2>
              </Link>
              <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-gold-dark">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span>{tour.route}</span>
              </p>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed flex-1">
                {tour.overview}
              </p>

              <div className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between">
                <Link
                  href={`/itineraries/${tour.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold-dark transition-colors"
                >
                  <span>Full Itinerary</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Go Kandy Taxi, I would like a quote for Itinerary ${tour.number}: ${tour.title} (${tour.duration}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-sand px-3.5 py-1.5 text-xs font-semibold text-forest hover:bg-gold hover:text-forest-deep transition-colors"
                >
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
