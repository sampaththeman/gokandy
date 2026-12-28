import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_CONFIG.name}, Kandy, Sri Lanka.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          Terms of Service
        </h1>
        <p className="text-sm text-ink-muted">
          Last updated: December 2026 • {SITE_CONFIG.name}
        </p>

        <div className="space-y-5 text-ink-muted leading-relaxed text-sm sm:text-base">
          <h2 className="font-serif text-2xl font-semibold text-forest pt-2">
            1. Booking &amp; Quotes
          </h2>
          <p>
            All airport transfer and private chauffeur quotes are confirmed
            directly via WhatsApp or email based on your travel dates, route,
            and chosen vehicle category. Unless stated otherwise, quotes cover
            vehicle hire, fuel, highway tolls, and chauffeur expenses.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest pt-2">
            2. Exclusions
          </h2>
          <p>
            Attraction entrance tickets, 4x4 national park safari jeeps, train
            tickets, hotel accommodation, and personal meals are not included in
            standard vehicle-and-chauffeur quotes unless explicitly agreed in
            writing.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest pt-2">
            3. Schedule Changes &amp; Flight Delays
          </h2>
          <p>
            Please notify our 24/7 dispatch desk ({SITE_CONFIG.phoneDisplay}) as
            early as possible if your flight schedule or itinerary changes so we
            can adjust your pickup smoothly.
          </p>
        </div>
      </div>
    </div>
  );
}
