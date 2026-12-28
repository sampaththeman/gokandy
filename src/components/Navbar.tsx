"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle, Compass } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/itineraries", label: "Itineraries" },
  { href: "/destinations", label: "Destinations" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    "Hello Go Kandy Taxi & Tours, I would like to plan a private trip in Sri Lanka."
  );

  return (
    <header className="sticky top-0 z-50 bg-forest/95 backdrop-blur-md border-b border-ivory/10 text-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 border border-gold/40 text-gold-light group-hover:bg-gold group-hover:text-forest-deep transition-colors">
              <Compass className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block font-serif text-xl sm:text-2xl font-semibold tracking-wide text-ivory">
                Go Kandy Taxi
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-light/90">
                Private Chauffeurs &amp; Tours
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ivory/85 hover:text-gold-light transition-colors tracking-wide"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={SITE_CONFIG.telHref}
              className="flex items-center gap-2 text-xs font-medium text-ivory/85 hover:text-gold-light transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-gold-light" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-deep shadow-sm hover:bg-gold-light transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Plan on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-ivory hover:bg-ivory/10 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ivory/10 bg-forest-deep px-4 py-6 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-base font-medium text-ivory/90 hover:bg-ivory/5 hover:text-gold-light transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-4 border-t border-ivory/10 flex flex-col gap-3">
            <a
              href={SITE_CONFIG.telHref}
              className="flex items-center justify-center gap-2 rounded-full border border-ivory/25 px-4 py-2.5 text-sm font-medium text-ivory"
            >
              <Phone className="h-4 w-4 text-gold-light" />
              <span>Call 24/7: {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-semibold text-forest-deep"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Plan Your Trip on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
