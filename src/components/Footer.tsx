import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  Compass,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Go Kandy Taxi & Tours, I would like to enquire about a private chauffeur or airport transfer."
  );

  return (
    <footer className="bg-forest-deep text-ivory border-t border-ivory/10 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 border border-gold/40 text-gold-light">
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <span className="block font-serif text-2xl font-semibold text-ivory">
                  Go Kandy Taxi
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-light/85">
                  Sri Lanka Private Chauffeurs
                </span>
              </div>
            </Link>
            <p className="text-sm text-ivory/75 leading-relaxed">
              Your trusted Kandy-based private chauffeur and airport transfer
              partner. Curating effortless journeys across Sri Lanka for
              international travellers 24 hours a day.
            </p>
            <div className="flex items-center gap-2 text-xs text-gold-light">
              <Star className="h-4 w-4 fill-gold text-gold" />
              <span className="font-semibold">
                {SITE_CONFIG.googleRating.ratingValue}/5
              </span>
              <span className="text-ivory/70">
                based on {SITE_CONFIG.googleRating.reviewCount} Google reviews
              </span>
            </div>
          </div>

          {/* Popular Itineraries */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-5">
              Signature Itineraries
            </h3>
            <ul className="space-y-3 text-sm text-ivory/80">
              <li>
                <Link
                  href="/itineraries/classic-sri-lanka-discovery"
                  className="hover:text-gold-light transition-colors"
                >
                  7-Day Classic Sri Lanka Discovery
                </Link>
              </li>
              <li>
                <Link
                  href="/itineraries/hill-country-escape"
                  className="hover:text-gold-light transition-colors"
                >
                  5-Day Hill Country &amp; Ella Escape
                </Link>
              </li>
              <li>
                <Link
                  href="/itineraries/cultural-triangle-ancient-kingdoms"
                  className="hover:text-gold-light transition-colors"
                >
                  6-Day Cultural Triangle Kingdoms
                </Link>
              </li>
              <li>
                <Link
                  href="/itineraries/southern-coast-galle-fort"
                  className="hover:text-gold-light transition-colors"
                >
                  5-Day Southern Coast &amp; Galle Fort
                </Link>
              </li>
              <li>
                <Link
                  href="/itineraries/ramayana-trail-spiritual-sri-lanka"
                  className="hover:text-gold-light transition-colors"
                >
                  6-Day Ramayana Trail Sri Lanka
                </Link>
              </li>
              <li>
                <Link
                  href="/itineraries"
                  className="inline-flex items-center gap-1 text-gold-light font-medium hover:underline pt-1"
                >
                  View All 10 Itineraries →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-5">
              Explore &amp; Services
            </h3>
            <ul className="space-y-3 text-sm text-ivory/80">
              <li>
                <Link
                  href="/services#airport-transfer"
                  className="hover:text-gold-light transition-colors"
                >
                  Colombo Airport (CMB) Transfers
                </Link>
              </li>
              <li>
                <Link
                  href="/services#private-driver"
                  className="hover:text-gold-light transition-colors"
                >
                  Private Chauffeur Service
                </Link>
              </li>
              <li>
                <Link
                  href="/services#rentals"
                  className="hover:text-gold-light transition-colors"
                >
                  Outstation &amp; Multi-Day Vehicles
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="hover:text-gold-light transition-colors"
                >
                  Sri Lanka Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-gold-light transition-colors"
                >
                  About Go Kandy Taxi
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold-light transition-colors"
                >
                  Contact &amp; Custom Quotes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-gold-light mb-5">
              24/7 Concierge Desk
            </h3>
            <ul className="space-y-3.5 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold-light shrink-0 mt-1" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold-light shrink-0" />
                <a
                  href={SITE_CONFIG.telHref}
                  className="hover:text-gold-light transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold-light shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-gold-light shrink-0" />
                <span>{SITE_CONFIG.hours}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-forest-deep hover:bg-gold-light transition-colors"
              >
                WhatsApp Direct
              </a>
              <a
                href={SITE_CONFIG.social.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2 text-xs font-medium text-ivory hover:border-gold-light hover:text-gold-light transition-colors"
              >
                Tripadvisor <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/60">
          <p>
            © 2026 {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={SITE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-light transition-colors"
            >
              Facebook
            </a>
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-light transition-colors"
            >
              Instagram
            </a>
            <Link
              href="/privacy-policy"
              className="hover:text-gold-light transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-gold-light transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
