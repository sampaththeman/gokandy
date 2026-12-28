import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}, Kandy, Sri Lanka.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          Privacy Policy
        </h1>
        <p className="text-sm text-ink-muted">
          Last updated: December 2026 • {SITE_CONFIG.name}
        </p>

        <div className="space-y-5 text-ink-muted leading-relaxed text-sm sm:text-base">
          <p>
            {SITE_CONFIG.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;us&rdquo;) respects the privacy of every traveller who
            contacts us for airport transfers, private chauffeur services, or
            custom Sri Lanka itineraries.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest pt-2">
            1. Information You Share With Us
          </h2>
          <p>
            When you submit an enquiry through our WhatsApp booking forms,
            email ({SITE_CONFIG.email}), or phone ({SITE_CONFIG.phoneDisplay}),
            you voluntarily share details such as your name, pickup location,
            flight arrival time, travel dates, passenger count, and vehicle
            preferences.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest pt-2">
            2. How We Use Your Information
          </h2>
          <p>
            We use your information solely to coordinate your requested
            transfers, assign an appropriate vehicle and chauffeur, track
            airport arrivals, and communicate booking confirmations. We never
            sell or rent your personal contact details to third parties.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest pt-2">
            3. Contact Us
          </h2>
          <p>
            For any privacy questions, please contact us at {SITE_CONFIG.email}{" "}
            or {SITE_CONFIG.address}.
          </p>
        </div>
      </div>
    </div>
  );
}
