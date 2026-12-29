# Ready-to-Paste Fix Kit — gokandytaxi.com

All snippets below are grounded in the live site **and** this repo's source
(Next.js 16.5.1, App Router). Paths are relative to the repo root.
Verify each diff compiles against your installed Next.js before shipping
(per `AGENTS.md`, this project's Next.js may differ from training data).

> **AGENTS.md note:** this repo re-adds an agent block to `AGENTS.md` during
> `next dev`. Commit it with your changes to keep the tree clean.

---

## FIX 1 — Homepage is missing a canonical tag  *(Medium)*

**Where:** `src/app/layout.tsx` (default metadata) and `src/app/page.tsx` (home
has no `metadata` export, so it inherits the default, which sets no canonical).
Interior pages already set their own `alternates.canonical`, so only the
homepage is affected.

**Add to the `metadata` object in `src/app/layout.tsx`** (safe as a default —
every interior page overrides it):

```ts
export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: { canonical: "/" },          // <-- ADD THIS LINE
  title: {
    default: "Go Kandy Taxi & Tours | Private Chauffeur & Sri Lanka Itineraries",
    template: "%s | Go Kandy Taxi & Tours",
  },
  // ...rest unchanged
```

**Verify:** after deploy, view-source on `https://gokandytaxi.com/` shows
`<link rel="canonical" href="https://gokandytaxi.com/"/>`.

---

## FIX 2 — Enrich the `TaxiService` schema  *(High value, entity grounding)*

**Where:** `src/app/page.tsx`, the `@graph[0]` `TaxiService` block (≈ line 47).
The schema currently omits `sameAs`, `image`, `priceRange`, and `areaServed` —
yet all the social URLs already exist in `SITE_CONFIG.social`. Adding `sameAs`
is the single highest-leverage, lowest-effort grounding win for a new brand.

Replace the `TaxiService` object with:

```ts
{
  "@type": "TaxiService",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}/images/destinations/hero-ella.jpg`,
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  priceRange: "$$",
  areaServed: [
    { "@type": "Country", name: "Sri Lanka" },
    { "@type": "City", name: "Kandy" },
    { "@type": "City", name: "Colombo" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "325A William Gopallawa Mawatha",
    addressLocality: "Kandy",
    postalCode: "21000",
    addressCountry: "LK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE_CONFIG.geo.latitude,
    longitude: SITE_CONFIG.geo.longitude,
  },
  openingHours: "Mo-Su 00:00-23:59",
  sameAs: [
    SITE_CONFIG.social.facebook,
    SITE_CONFIG.social.instagram,
    SITE_CONFIG.social.twitter,
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.tripadvisor,
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE_CONFIG.googleRating.ratingValue,
    reviewCount: SITE_CONFIG.googleRating.reviewCount,
  },
}
```

**Before you ship `sameAs`:** confirm each social profile and the TripAdvisor
listing actually exist and are live (a `sameAs` to a 404 profile is worse than
none). See Fix 3 for the `aggregateRating` caveat.

---

## FIX 3 — Verify the `aggregateRating` (4.8 / 20)  *(Medium — policy)*

`src/data/site.ts` hard-codes `googleRating: { ratingValue: 4.8, reviewCount: 20 }`
and the homepage renders it as schema and as "4.8/5 across 20 Google reviews."
There **is** a real Google Place ID in `writeReviewUrl`
(`ChIJa97FKJpo4zoR3OltZqiz1og`) and a TripAdvisor URL, so this may be genuine.

Two things to confirm / accept — **do not just delete it:**

1. **Match the live source.** Open the Google Business Profile for that Place ID
   and confirm the current rating and count equal `4.8` and `20`. If the GBP
   shows different numbers, update `src/data/site.ts` to match. The on-page
   numbers must mirror a real, user-visible review source.
2. **Know the rich-result limit.** Google does **not** show star rich results
   from a *self-serving* `aggregateRating` on a `LocalBusiness`/`TaxiService`
   for your own business. Keep the markup (it still aids entity/AI grounding),
   but don't expect SERP stars from it — stars come from your GBP.

> **TO CONFIRM:** that the GBP, TripAdvisor listing, and the four social
> profiles are all live and show NAP consistent with
> `325A William Gopallawa Mawatha, Kandy 21000, LK` / `+94 71 920 8165`.

---

## FIX 4 — Prioritise above-the-fold hero images  *(Medium — LCP)*

> **Next.js 16 note (verified in `node_modules/next/dist/docs/.../image.md`):**
> the `priority` prop is **deprecated** in Next 16. The correct replacement for
> a known LCP hero is **`preload`** (optionally with `fetchPriority="high"`).
> The applied fixes use `preload` + `fetchPriority`, and the two existing
> `priority` usages (home + itinerary detail) were migrated to `preload` too.

Three pages lazy-loaded their largest above-the-fold image, which delayed LCP.

**`src/app/about/page.tsx` (≈ line 41):**
```tsx
<Image
  src="/images/destinations/kandy.jpg"
  alt="Temple of the Sacred Tooth Relic in Kandy, Sri Lanka"
  fill
  priority                                   {/* <-- ADD */}
  className="object-cover"
  sizes="(max-width: 1024px) 100vw, 50vw"
/>
```

**`src/app/destinations/page.tsx` (≈ line 45)** — only the first card is above
the fold, so gate `priority` on the index:
```tsx
<Image
  src={dest.image}
  alt={`${dest.name}, Sri Lanka`}
  fill
  priority={idx === 0}                        {/* <-- ADD */}
  className="object-cover"
  sizes="(max-width: 1024px) 100vw, 42vw"
/>
```

**`src/components/ItinerariesCatalog.tsx` (≈ line 67)** — first catalog card is
the LCP element on `/itineraries`:
```tsx
<Image
  src={tour.heroImage}
  alt={tour.heroAlt}
  fill
  priority={index === 0}                      {/* <-- ADD (ensure the map exposes `index`) */}
  className="object-cover group-hover:scale-105 transition-transform duration-500"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```
If the `.map()` doesn't already expose the index, change it to
`ITINERARIES.map((tour, index) => ( ... ))`.

> **Note on "images missing width/height":** the crawler flags all images
> because they use Next's `<Image fill>`, which deliberately omits
> width/height. That is fine **as long as** every `fill` image sits in a parent
> with a reserved height/aspect-ratio — which this code does
> (`h-80`, `h-60`, `h-[28rem]`, etc.). No action needed beyond Fix 4; this is
> not a real CLS problem here.

---

## FIX 5 — Shorten page titles  *(Medium — site-wide, all 7 checked pages)*

Every page title exceeds ~60 characters and will truncate in results. Root
cause: `layout.tsx` sets `template: "%s | Go Kandy Taxi & Tours"` (adds 24
chars), and several page titles already contain the brand — so the brand is
printed twice and the useful keywords get cut off.

Recommended titles (each ≤ 60 chars *after* the template is applied; the
template appends ` | Go Kandy Taxi & Tours` = 24 chars, so the page `title`
string should be ≤ ~36 chars, or set an explicit `title.absolute` to bypass the
template on longer, already-branded titles):

| Page | File | Current (too long) | Suggested |
|------|------|--------------------|-----------|
| Home | `layout.tsx` default | 65 | `Sri Lanka Private Driver & Tours \| Go Kandy Taxi` (48) via `title.default` |
| Services | `services/page.tsx` | 95 | `Colombo Airport Transfers & Private Tours` (template adds brand) |
| Destinations | `destinations/page.tsx` | 90 | `Sri Lanka Destinations Guide` (template adds brand) |
| Itineraries | `itineraries/page.tsx` | 88 | `10 Private Sri Lanka Tour Itineraries` |
| About | `about/page.tsx` | 78 | `About Our Kandy Chauffeurs` |
| Itinerary detail | `data/itineraries.ts` → `seoTitle` | 92 | Trim each `seoTitle` to ≤ ~36 chars, e.g. `Classic Sri Lanka 7-Day Tour` |

For pages whose title must stay long and already includes the brand, bypass the
template instead of double-branding:
```ts
export const metadata: Metadata = {
  title: { absolute: "Sri Lanka Cultural Triangle Tour | Anuradhapura & Polonnaruwa" },
  // ...
};
```

---

## FIX 6 — Per-page `openGraph.url`  *(Low)*

`layout.tsx` hard-codes `openGraph.url = SITE_CONFIG.url` (the homepage). Static
pages that don't override it (`/about`, `/contact`, `/destinations`,
`/itineraries`, `/services`) therefore emit `og:url` = homepage while their
canonical is self → a mismatch social scrapers may dislike.

**Simplest fix:** remove the `url` line from `layout.tsx`'s `openGraph` (Next
will fall back to `metadataBase` + path per page), **or** add
`openGraph: { url: "/services" }` etc. to each static page's metadata.

---

## FIX 7 — Add `llms.txt` and a `Service` schema  *(Low / optional)*

- **`llms.txt`** (404 today): optional, ignored by Google Search, read by some
  AI tools. If you want it, add `public/llms.txt` with a short, factual index of
  your key pages. Not a ranking factor.
- **`/services`** has no structured data. Consider a `Service` schema (offers,
  areaServed) to match the TaxiService entity. Optional.
- **FAQPage** (home + itinerary pages): keep as-is. Google **retired FAQ rich
  results for all sites on 7 May 2026**, so these no longer produce a SERP
  feature — but there's no benefit to removing them and no confirmed harm.
