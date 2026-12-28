"use client";

import React, { useState } from "react";
import {
  MapPin,
  Calendar,
  Users,
  Car,
  Route,
  MessageCircle,
} from "lucide-react";
import { buildTripEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function TripEnquiryWidget() {
  const [pickup, setPickup] = useState("Colombo Airport (CMB)");
  const [destination, setDestination] = useState("Kandy → Nuwara Eliya → Ella");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2 Adults");
  const [vehicle, setVehicle] = useState("Private Sedan");
  const [stops, setStops] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!pickup.trim() || !destination.trim()) {
      setError("Please enter both a pickup location and destination.");
      return;
    }
    setError("");
    const msg = buildTripEnquiryMessage({
      pickup,
      destination,
      date,
      travellers,
      vehicle,
      stops,
    });
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      suppressHydrationWarning
      className="bg-ivory/95 backdrop-blur-md text-ink rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl border border-gold/25"
    >
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Instant WhatsApp Quote
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest">
            Plan Your Private Journey
          </h2>
        </div>
        <span className="hidden sm:inline-flex items-center rounded-full bg-forest/10 px-3 py-1 text-xs font-medium text-forest">
          24/7 Response
        </span>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <label className="block">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-forest mb-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold-dark" />
            Pickup Location
          </span>
          <input
            type="text"
            required
            suppressHydrationWarning
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="e.g., Colombo Airport (CMB) or Kandy"
            className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </label>

        <label className="block">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-forest mb-1.5">
            <Route className="h-3.5 w-3.5 text-gold-dark" />
            Destination / Route
          </span>
          <input
            type="text"
            required
            suppressHydrationWarning
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Sigiriya, Kandy, Ella, Galle"
            className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </label>

        <label className="block">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-forest mb-1.5">
            <Calendar className="h-3.5 w-3.5 text-gold-dark" />
            Travel Date
          </span>
          <input
            type="date"
            suppressHydrationWarning
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </label>

        <label className="block">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-forest mb-1.5">
            <Users className="h-3.5 w-3.5 text-gold-dark" />
            Number of Travellers
          </span>
          <select
            suppressHydrationWarning
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          >
            <option value="1 Solo Traveller">1 Solo Traveller</option>
            <option value="2 Adults">2 Adults</option>
            <option value="3–4 Travellers">3–4 Travellers</option>
            <option value="5–8 Family / Group">5–8 Family / Group</option>
            <option value="9+ Group">9+ Group</option>
          </select>
        </label>

        <label className="block">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-forest mb-1.5">
            <Car className="h-3.5 w-3.5 text-gold-dark" />
            Vehicle Preference
          </span>
          <select
            suppressHydrationWarning
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          >
            <option value="Private Sedan">Private Sedan (1–3 pax)</option>
            <option value="Executive SUV">Executive SUV (1–4 pax)</option>
            <option value="Family Van / MUV">Family Van / MUV (4–8 pax)</option>
            <option value="Touring Mini-Coach">Touring Mini-Coach (9–20 pax)</option>
          </select>
        </label>

        <label className="block">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-forest mb-1.5">
            <MapPin className="h-3.5 w-3.5 text-gold-dark" />
            Optional Additional Stops
          </span>
          <input
            type="text"
            suppressHydrationWarning
            value={stops}
            onChange={(e) => setStops(e.target.value)}
            placeholder="e.g., Pinnawala, Tea Factory, Yala"
            className="w-full rounded-xl border border-forest/15 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-forest/10">
        <p className="text-xs text-ink-muted">
          Direct WhatsApp confirmation with our Kandy dispatch desk. No hidden fees.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory shadow-md hover:bg-forest-mid transition-colors cursor-pointer"
        >
          <MessageCircle className="h-4 w-4 text-gold-light" />
          <span>Send Enquiry on WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
