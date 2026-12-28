import { SITE_CONFIG } from "@/data/site";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encoded}`;
}

export interface TripEnquiryInput {
  pickup: string;
  destination: string;
  date: string;
  travellers: string;
  vehicle: string;
  stops?: string;
  notes?: string;
}

export function buildTripEnquiryMessage(input: TripEnquiryInput): string {
  const lines = [
    "Hello Go Kandy Taxi & Tours, I would like to enquire about a private trip in Sri Lanka:",
    `• Pickup Location: ${input.pickup || "To be confirmed"}`,
    `• Destination / Route: ${input.destination || "To be confirmed"}`,
    `• Travel Date: ${input.date || "Flexible"}`,
    `• Travellers: ${input.travellers || "2"}`,
    `• Vehicle Preference: ${input.vehicle || "Private Sedan"}`,
  ];

  if (input.stops?.trim()) {
    lines.push(`• Additional Stops: ${input.stops.trim()}`);
  }
  if (input.notes?.trim()) {
    lines.push(`• Notes: ${input.notes.trim()}`);
  }

  lines.push("Please share availability and a quote. Thank you!");
  return lines.join("\n");
}
