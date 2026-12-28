import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { ITINERARIES } from "@/data/itineraries";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/itineraries",
    "/destinations",
    "/services",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: "2026-12-15",
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const itineraryRoutes = ITINERARIES.map((tour) => ({
    url: `${SITE_CONFIG.url}/itineraries/${tour.slug}`,
    lastModified: "2026-12-15",
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...itineraryRoutes];
}
