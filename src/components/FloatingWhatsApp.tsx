"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Go Kandy Taxi & Tours, I would like to book a private driver or airport transfer in Sri Lanka."
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Go Kandy Taxi on WhatsApp"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-forest border border-gold/40 px-5 py-3.5 text-sm font-semibold text-ivory shadow-xl hover:bg-forest-mid hover:border-gold transition-all"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span>WhatsApp Concierge</span>
      </a>

      {/* Mobile Sticky Bottom Booking Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-forest-deep/95 backdrop-blur-md border-t border-ivory/15 px-4 py-3 flex items-center gap-3">
        <a
          href={SITE_CONFIG.telHref}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-ivory/25 py-2.5 text-xs font-semibold text-ivory"
        >
          <Phone className="h-3.5 w-3.5 text-gold-light" />
          <span>Call 24/7</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[2] inline-flex items-center justify-center gap-2 rounded-full bg-gold py-2.5 px-4 text-xs font-semibold text-forest-deep shadow-md"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </>
  );
}
