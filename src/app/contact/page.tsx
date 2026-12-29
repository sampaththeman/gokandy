import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: { absolute: "Contact Go Kandy Taxi | 24/7 Kandy Dispatch" },
  description:
    "Contact Go Kandy Taxi & Tours in Kandy, Sri Lanka. 24/7 airport transfer & private chauffeur enquiries via WhatsApp (+94 71 920 8165) or info@gokandytaxi.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-forest-deep text-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light mb-3">
            24/7 Kandy Concierge Desk
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold">
            Contact Go Kandy Taxi
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-ivory/80 text-base sm:text-lg">
            Reach our Kandy dispatch office anytime for airport pickups,
            custom Sri Lanka routes, or vehicle availability.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-forest text-ivory p-8 space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-gold-light">
                Direct Contact Details
              </h2>
              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Kandy Office</p>
                    <p className="text-ivory/80 mt-0.5">{SITE_CONFIG.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">24/7 Phone &amp; WhatsApp</p>
                    <a
                      href={SITE_CONFIG.telHref}
                      className="text-ivory/80 hover:text-gold-light transition-colors"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-ivory/80 hover:text-gold-light transition-colors"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="h-5 w-5 text-gold-light shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Operating Hours</p>
                    <p className="text-ivory/80 mt-0.5">{SITE_CONFIG.hours}</p>
                  </div>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl(
                  "Hello Go Kandy Taxi & Tours, I have an enquiry."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-forest-deep hover:bg-gold-light transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
