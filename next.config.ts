import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/service.html", destination: "/services", permanent: true },
      { source: "/news.html", destination: "/itineraries", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      {
        source: "/privacy-policy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
      { source: "/terms.html", destination: "/terms", permanent: true },
      {
        source: "/tour-kandy-city.html",
        destination: "/itineraries/kandy-cultural-city-pinnawala",
        permanent: true,
      },
      {
        source: "/tour-ella.html",
        destination: "/itineraries/hill-country-escape",
        permanent: true,
      },
      {
        source: "/tour-sigiriya.html",
        destination: "/itineraries/classic-sri-lanka-discovery",
        permanent: true,
      },
      {
        source: "/tour-pinnawala.html",
        destination: "/itineraries/kandy-cultural-city-pinnawala",
        permanent: true,
      },
      {
        source: "/tour-galle.html",
        destination: "/itineraries/southern-coast-galle-fort",
        permanent: true,
      },
      {
        source: "/tour-trincomalee.html",
        destination: "/itineraries/east-coast-trincomalee-pasikudah",
        permanent: true,
      },
      {
        source: "/tour-anuradhapura.html",
        destination: "/itineraries/cultural-triangle-ancient-kingdoms",
        permanent: true,
      },
      {
        source: "/tour-polonnaruwa.html",
        destination: "/itineraries/cultural-triangle-ancient-kingdoms",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
