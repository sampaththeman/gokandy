"use client";

import React, { useState } from "react";
import { MessageCircle, Sparkles } from "lucide-react";
import { buildTripEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const SUGGESTED_STOPS = [
  "Sigiriya Lion Rock",
  "Kandy Temple of the Tooth",
  "Nuwara Eliya Tea Country",
  "Ella & Nine Arch Bridge",
  "Yala National Park Safari",
  "Galle Dutch Fort",
  "Mirissa Whale Watching",
  "Trincomalee Beaches",
];

export function CustomItinerarySection() {
  const [selectedStops, setSelectedStops] = useState<string[]>([
    "Sigiriya Lion Rock",
    "Kandy Temple of the Tooth",
    "Ella & Nine Arch Bridge",
  ]);
  const [days, setDays] = useState("7–10 Days");
  const [travellers, setTravellers] = useState("2 Adults");
  const [notes, setNotes] = useState("");

  function toggleStop(stop: string) {
    setSelectedStops((prev) =>
      prev.includes(stop) ? prev.filter((s) => s !== stop) : [...prev, stop]
    );
  }

  function handleCustomSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = buildTripEnquiryMessage({
      pickup: "Colombo Airport (CMB) or Custom",
      destination:
        selectedStops.length > 0
          ? `Custom Sri Lanka Route (${days})`
          : `Custom Sri Lanka Tour (${days})`,
      date: "Flexible",
      travellers,
      vehicle: "To be recommended",
      stops: selectedStops.join(", "),
      notes,
    });
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="py-20 lg:py-28 bg-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest text-ivory p-8 sm:p-12 lg:p-14 shadow-xl border border-gold/20">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                <Sparkles className="h-3.5 w-3.5" />
                Tailor-Made Sri Lanka
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-ivory">
                Craft Your Custom Sri Lanka Itinerary
              </h2>
              <p className="text-ivory/80 text-base leading-relaxed">
                Select the destinations you dream of visiting, choose your trip
                length, and send your bespoke route directly to our Kandy
                chauffeur desk on WhatsApp.
              </p>
              <ul className="space-y-2 text-sm text-ivory/75 pt-2">
                <li>• 100% private vehicle &amp; English-speaking driver</li>
                <li>• Realistic driving times &amp; local route advice</li>
                <li>• Transparent quote with zero obligation</li>
              </ul>
            </div>

            <form
              onSubmit={handleCustomSubmit}
              suppressHydrationWarning
              className="lg:col-span-7 bg-ivory text-ink rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-forest mb-3">
                  1. Select Destinations to Include
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_STOPS.map((stop) => {
                    const active = selectedStops.includes(stop);
                    return (
                      <button
                        key={stop}
                        type="button"
                        onClick={() => toggleStop(stop)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-forest text-ivory"
                            : "bg-sand text-ink hover:bg-forest/10"
                        }`}
                      >
                        {stop}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-semibold text-forest mb-1.5">
                    2. Approximate Duration
                  </span>
                  <select
                    suppressHydrationWarning
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="2–4 Days">2–4 Days (Short Break)</option>
                    <option value="5–6 Days">5–6 Days</option>
                    <option value="7–10 Days">7–10 Days</option>
                    <option value="11–14+ Days">11–14+ Days (Grand Tour)</option>
                  </select>
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold text-forest mb-1.5">
                    3. Travellers
                  </span>
                  <select
                    suppressHydrationWarning
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                    className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="1 Solo Traveller">1 Solo Traveller</option>
                    <option value="2 Adults">2 Adults</option>
                    <option value="3–4 Travellers">3–4 Travellers</option>
                    <option value="5–8 Family / Group">5–8 Family / Group</option>
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-semibold text-forest mb-1.5">
                  4. Flight Arrival, Hotel Preferences or Special Requests
                </span>
                <textarea
                  rows={2}
                  suppressHydrationWarning
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Arriving 14 March morning, want Kandy–Ella train drop-off..."
                  className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm"
                />
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-forest-deep shadow-md hover:bg-gold-light transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Custom Itinerary on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
