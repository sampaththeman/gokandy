# SEO Audit — gokandytaxi.com

**Site:** Go Kandy Taxi & Tours — private chauffeur + multi-day tour itineraries, Sri Lanka
**Audited:** 2026-12-29 · **Scope:** 18 pages (full site) · **Stack:** Next.js 16.5.1 (App Router)
**Data tier:** Free (no Google/Bing/DataForSEO credentials). Field data (CrUX) and keyword volumes are therefore unmeasured; noted inline.

---

## SEO Health Score: **76 / 100** — *Good foundation, early-stage visibility*

| Category | Weight | Score | Notes |
|----------|:---:|:---:|------|
| Technical SEO | 22% | 85 | Clean crawl (18/18 → 200), good robots + sitemap, server-rendered content. Homepage canonical missing. |
| Content Quality | 23% | 78 | Quality scorer 98/100, strong itinerary depth. New site, limited E-E-A-T signals. |
| On-Page SEO | 20% | 75 | Good H1s/OG/keywords; **every title too long** (site-wide). |
| Schema / Structured Data | 10% | 70 | Rich coverage (TaxiService, TouristTrip, FAQPage) but self-serving `aggregateRating` to verify + missing `sameAs`. |
| Performance (CWV) | 10% | 75 | No field data (new domain). Lab proxy OK; 3 hero images lazy-loaded (LCP). |
| AI Search Readiness | 10% | 60 | Server-rendered + schema good; **zero off-site entity footprint**, no `llms.txt`. |
| Images | 5% | 80 | 100% alt coverage. `fill` pattern (benign). 3 LCP heroes not prioritised. |

> **The single most important fact:** the sitemap `lastmod` is uniformly
> **2026-12-15** — this domain is ~2 weeks old. The website build is genuinely
> good; what's missing is *time, indexation, and authority*, not on-page
> craft. Prioritise getting indexed and building a real off-site footprint
> over micro-optimisation.

---

## PERCEIVE — what the site is and how the outside sees it

- **Business type:** Local Service (taxi/airport transfer) **+** tour operator.
  Signals: phone `+94 71 920 8165`, Kandy address, 24/7 hours, service-area
  language, 10 curated itineraries, WhatsApp-first conversion.
- **Structure (18 URLs, all indexable, all HTTP 200):** home, about, contact,
  destinations, itineraries (hub) + 10 itinerary detail pages, services,
  privacy-policy, terms. No broken links, no redirect chains, no orphans,
  internal linking is even (17 inlinks to hubs).
- **Off-site reality (GEO grounding, WebSearch proxy, 3 queries):** the brand
  **"Go Kandy Taxi & Tours" does not surface anywhere** in organic results.
  The query space is dominated by aggregators — Lakpura, Kiwitaxi, GoWithGuide,
  12Go, TripAdvisor, Travel-Buddies. A Google Place ID and a TripAdvisor URL
  exist in the code, so a Business Profile likely exists, but the *website* has
  no discoverable third-party mentions yet.
- **Backlinks:** Common Crawl returned no domain data (scan exceeded limit) —
  consistent with a brand-new domain with ~0 external links.

## ANALYZE — findings by severity

### Critical (blocks indexing / penalty risk)
*None.* The site is fully crawlable and indexable.

### High
1. **No off-site entity footprint / authority (GROW).** New domain, no
   backlinks, brand invisible in search and AI answers. This — not any on-page
   issue — is the ceiling on traffic. *First-principle: search and AI rank what
   the wider web corroborates; a 2-week-old site has nothing to corroborate
   yet.* **Depends on nothing; unblocks everything.**
2. **Schema `sameAs` missing (entity grounding).** Social + TripAdvisor URLs
   exist in config but aren't in the `TaxiService` schema. Cheapest possible
   win to connect the website to the brand's other profiles. *(Fix Kit #2.)*

### Medium
3. **Every page title exceeds ~60 chars** (7/7 checked; 65–95 chars). The
   `%s | Go Kandy Taxi & Tours` template double-brands pages that already name
   the brand, truncating keywords in the SERP. *(Fix Kit #5.)*
4. **Homepage missing canonical.** Interior pages set their own; the home page
   inherits a default that sets none. *(Fix Kit #1.)*
5. **`aggregateRating` (4.8/20) is self-asserted and unverified.** A real Place
   ID exists, so it may be genuine — but it must mirror the live GBP, and
   self-serving LocalBusiness ratings don't earn SERP stars. Verify, don't
   delete. *(Fix Kit #3.)*
6. **3 above-the-fold hero images lazy-loaded** (`/about`, `/destinations`,
   `/itineraries`) → slower LCP. Home + itinerary-detail already use
   `priority`. *(Fix Kit #4.)*
7. **3 meta descriptions >160 chars** (home, itineraries, classic-discovery) —
   minor truncation risk.

### Low
8. **`og:url` mismatch on 5 static pages** (inherits homepage URL). *(Fix Kit #6.)*
9. **No `llms.txt`** (optional; ignored by Google). *(Fix Kit #7.)*
10. **`/services` has no structured data;** `TouristTrip` pages have no `Offer`/
    price. Optional enrichment.
11. **FAQPage present (home + itineraries).** Informational only — Google
    retired FAQ rich results for all sites on **7 May 2026**. Keep; no SERP
    feature anymore, no reason to remove.

### What's genuinely strong (keep doing)
- Server-rendered content (1,769 words visible with JS disabled) — fully
  readable by every crawler and AI fetcher.
- Content quality 98/100: no filler, no AI-pattern boilerplate, high
  information density. Itinerary pages are substantive (750–920+ words).
- 100% image alt-text coverage with descriptive, location-specific alts.
- Clean, flat, keyword-aligned URL structure and even internal linking.
- `TouristTrip` + `ItemList` schema on all 10 itinerary detail pages.

## VALIDATE — how we'd know we're wrong

- *If* the brand **does** already rank for "Go Kandy Taxi" → the grounding
  finding is overstated; re-check once GSC is connected (Impressions > 0 for
  branded queries confirms indexation).
- *If* the GBP shows 4.8/20 live → finding #5 downgrades to "accept, keep."
- The 76 score assumes CWV is roughly "needs improvement"; **connect PageSpeed
  Insights / CrUX to replace the lab estimate with field data** before treating
  Performance as settled.

---

## Business-type note

This is a local + tourism business. A dedicated **`/seo local`** pass (GBP
completeness, NAP consistency across GBP/TripAdvisor/socials, citation
building, review velocity) would be the highest-value follow-up after the
Fix Kit — local and entity signals are exactly what a new travel brand needs.

See **ACTION-PLAN.md** for sequenced Quick Wins vs Strategic Investments, and
**fixes/FIX-KIT.md** for ready-to-paste code.
