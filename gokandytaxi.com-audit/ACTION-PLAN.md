# Action Plan — gokandytaxi.com

Sequenced for a ~2-week-old site. Entity/authority building (slow to compound)
runs in parallel with the fast code fixes. Effort: **S** < 30 min, **M** a few
hours, **L** ongoing.

---

## Quick Wins — ship this week (all in-repo, low risk)

| # | Action | Surface | Effort | Depends on / Unblocks | Verify / Falsify | Leading indicator |
|---|--------|---------|:---:|------|------|------|
| 1 | Add `sameAs` + `image` + `priceRange` + `areaServed` to `TaxiService` schema | `src/app/page.tsx` | S | Needs live social/TripAdvisor URLs (Fix 2/3) | Rich Results Test shows the new props, no errors | Entity appears in Google's Knowledge signals over time |
| 2 | Add homepage canonical (`alternates.canonical:"/"`) | `src/app/layout.tsx` | S | — / clean indexation | view-source shows `rel=canonical` on `/` | No duplicate-URL selection in GSC |
| 3 | Add `priority` to 3 above-fold hero images | about, destinations, ItinerariesCatalog | S | — / better LCP | PSI LCP element no longer "lazy" | LCP < 2.5 s (field) |
| 4 | Shorten all page titles to ≤ 60 chars rendered | layout + 5 pages + `data/itineraries.ts` | M | — / better CTR | SERP snippet no longer truncates | Branded + non-branded CTR in GSC |
| 5 | Trim 3 long meta descriptions to ≤ 160 chars | home, itineraries, classic-discovery | S | — | Snippet shows full description | — |
| 6 | Fix per-page `og:url` (remove hard-coded homepage URL) | `src/app/layout.tsx` | S | — | OG debugger shows correct URL per page | Cleaner social shares |

## Strategic Investments — the real growth levers (start now, compound over weeks)

| # | Action | Effort | Why it matters | Verify / Falsify | Leading indicator |
|---|--------|:---:|------|------|------|
| A | **Confirm indexation.** Connect Google Search Console, submit `sitemap.xml`, request indexing for all 18 URLs | S | A 2-week-old site may be only partially indexed; nothing else matters until pages are in the index | GSC "Pages" shows 18 indexed | Impressions > 0 |
| B | **Build the off-site entity.** Claim/verify GBP (the Place ID already exists), TripAdvisor, and the 4 social profiles; make NAP identical everywhere; link each back to the site | M | The brand is invisible off-site — this is the traffic ceiling (Report: High #1) | Brand name search surfaces the official site + GBP | Branded-search impressions rise |
| C | **Local citations + reviews.** List on Sri Lanka travel directories; drive genuine Google reviews via `writeReviewUrl` | L | Local pack + review count are primary ranking factors for taxi/transfer intent | GBP review count climbs; map-pack appearances | Map-pack impressions in GSC |
| D | **Verify the 4.8/20 rating matches the live GBP** (Fix 3); keep schema in sync | S | Accuracy + policy safety | GBP numbers == `site.ts` | — |
| E | **Connect PageSpeed/CrUX** and re-score Performance with field data | S | Current perf score is a lab estimate | CrUX returns field CWV | INP / LCP / CLS "Good" |
| F | **Run `/seo local`** for a full GBP/NAP/review/citation deep-dive | M | Highest-value follow-up for this business type | — | — |

---

## 30-Day Recheck

1. **Re-run `/seo audit`** and confirm: homepage canonical present, all titles
   ≤ 60 chars, `sameAs` live, no lazy LCP heroes.
2. **GSC:** 18/18 pages indexed; branded impressions ("go kandy taxi") > 0.
3. **Entity grounding:** re-run the WebSearch brand check — does the official
   site now appear for "Go Kandy Taxi"? (Falsifies/confirms Report High #1.)
4. **Field CWV:** once CrUX has data, replace the 75 lab estimate.
5. **GBP:** review count trending up; NAP consistent across GBP / TripAdvisor /
   socials / site.

> **Guiding principle:** the build quality is already high. For the next 30
> days, spend effort on *indexation + off-site entity + reviews* (B, C, A),
> not on more on-page tuning. On-page is already an 8/10; authority is a 1/10.
