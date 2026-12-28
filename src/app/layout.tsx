import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { SITE_CONFIG } from "@/data/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Go Kandy Taxi & Tours | Private Chauffeur & Sri Lanka Itineraries",
    template: "%s | Go Kandy Taxi & Tours",
  },
  description:
    "Explore Sri Lanka with your own private driver. 24/7 Colombo Airport (CMB) transfers, bespoke multi-day Sri Lanka itineraries, and verified local chauffeurs based in Kandy.",
  keywords: [
    "Sri Lanka private driver",
    "Kandy taxi service",
    "Colombo Airport to Kandy transfer",
    "Sri Lanka 7 day itinerary",
    "Go Kandy Taxi",
    "private chauffeur Sri Lanka",
    "Sri Lanka tour packages",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "Go Kandy Taxi & Tours | Private Chauffeur & Sri Lanka Itineraries",
    description:
      "Explore Sri Lanka with your own private driver. 24/7 Colombo Airport transfers and curated private tours across Sri Lanka.",
    images: [
      {
        url: "/images/destinations/hero-ella.jpg",
        width: 1600,
        height: 1067,
        alt: "Scenic Nine Arch Bridge in Ella, Sri Lanka - Go Kandy Taxi & Tours",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Go Kandy Taxi & Tours | Private Chauffeur & Sri Lanka Itineraries",
    description:
      "Explore Sri Lanka with your own private driver. 24/7 Colombo Airport transfers and curated private tours.",
    images: ["/images/destinations/hero-ella.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
