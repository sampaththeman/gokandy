"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { buildTripEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactForm() {
  const [name, setName] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2 Adults");
  const [vehicle, setVehicle] = useState("Private Sedan");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !destination.trim()) {
      setError("Please enter your name and destination or enquiry details.");
      return;
    }
    setError("");
    const msg = buildTripEnquiryMessage({
      pickup: pickup || "To be confirmed",
      destination,
      date: date || "Flexible",
      travellers,
      vehicle,
      notes: `Guest Name: ${name}${notes ? ` | ${notes}` : ""}`,
    });
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      suppressHydrationWarning
      className="rounded-3xl bg-white border border-forest/10 p-7 sm:p-10 shadow-sm space-y-5"
    >
      <h2 className="font-serif text-3xl font-semibold text-forest">
        Send a Trip Enquiry
      </h2>
      <p className="text-sm text-ink-muted">
        Complete the details below and your enquiry will open directly in
        WhatsApp with our 24/7 Kandy dispatch team.
      </p>

      {error && (
        <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700">
          {error}
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-forest mb-1.5">
            Your Name *
          </span>
          <input
            type="text"
            required
            suppressHydrationWarning
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Sarah Jenkins"
            className="w-full rounded-xl border border-forest/15 px-3.5 py-2.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="block text-xs font-semibold text-forest mb-1.5">
            Travel Date
          </span>
          <input
            type="date"
            suppressHydrationWarning
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-forest/15 px-3.5 py-2.5 text-sm"
          />
        </label>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-forest mb-1.5">
            Pickup Location
          </span>
          <input
            type="text"
            suppressHydrationWarning
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Colombo Airport (CMB) / Kandy"
            className="w-full rounded-xl border border-forest/15 px-3.5 py-2.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="block text-xs font-semibold text-forest mb-1.5">
            Destination / Itinerary *
          </span>
          <input
            type="text"
            required
            suppressHydrationWarning
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., 7-Day Classic Sri Lanka"
            className="w-full rounded-xl border border-forest/15 px-3.5 py-2.5 text-sm"
          />
        </label>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs font-semibold text-forest mb-1.5">
            Travellers
          </span>
          <select
            suppressHydrationWarning
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            className="w-full rounded-xl border border-forest/15 px-3.5 py-2.5 text-sm bg-white"
          >
            <option value="1 Solo Traveller">1 Solo Traveller</option>
            <option value="2 Adults">2 Adults</option>
            <option value="3–4 Travellers">3–4 Travellers</option>
            <option value="5–8 Family / Group">5–8 Family / Group</option>
          </select>
        </label>
        <label className="block">
          <span className="block text-xs font-semibold text-forest mb-1.5">
            Vehicle Preference
          </span>
          <select
            suppressHydrationWarning
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full rounded-xl border border-forest/15 px-3.5 py-2.5 text-sm bg-white"
          >
            <option value="Private Sedan">Private Sedan</option>
            <option value="Executive SUV">Executive SUV</option>
            <option value="Family Van / MUV">Family Van / MUV</option>
            <option value="Touring Mini-Coach">Touring Mini-Coach</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="block text-xs font-semibold text-forest mb-1.5">
          Flight Number or Additional Stops
        </span>
        <textarea
          rows={3}
          suppressHydrationWarning
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share any flight details, child seat requests, or extra stops..."
          className="w-full rounded-xl border border-forest/15 px-3.5 py-2.5 text-sm"
        />
      </label>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-ivory hover:bg-forest-mid transition-colors cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-gold-light" />
        <span>Send Enquiry via WhatsApp</span>
      </button>
    </form>
  );
}
