# Backlink Profile — gokandytaxi.com

**Date:** 2026-12-29 · **Data tier:** 0 (Common Crawl + verification crawler only — no Bing, no DataForSEO)
**Validator:** `validate_backlink_report.py` → **PASS** (0 issues)

## Backlink Health Score: **INSUFFICIENT DATA** (0 / 7 factors scored)

Per this skill's rules, a Common-Crawl-only profile **cannot** be given a numeric
score — a number here would falsely imply "poor health" when the truth is simply
"not measurable with free sources, on a brand-new domain." So every factor is
reported as **Not Assessed**.

| Section | Status | Score | Data source |
|---------|--------|-------|-------------|
| Profile Overview | not assessed | Not Assessed | CC had no data |
| Anchor Distribution | not assessed | Not Assessed | needs Bing/DataForSEO |
| Referring Domain Quality | not assessed | Not Assessed | needs DataForSEO |
| Toxic Links | not assessed | Not Assessed | needs DataForSEO |
| Top Pages by Links | not assessed | Not Assessed | needs DataForSEO |
| Competitor Gap | not assessed | Not Assessed | needs DataForSEO |
| Link Velocity | not assessed | Not Assessed | needs DataForSEO |

## Why there's no data (not an error — expected)

1. **The domain is newer than the data.** Common Crawl's latest web-graph release
   is `cc-main-2026-oct-nov-dec`; the site launched ~**2026-12-15** (sitemap
   `lastmod`). It cannot appear in a graph built before it existed. The lookup
   also exceeded the 500 MiB scan cap — but even a complete scan would not find it.
2. **No premium/free API keys.** No Bing Webmaster key, no DataForSEO extension —
   so referring domains, anchor text, toxic links, and velocity are unmeasurable.
3. **No known inbound links** to feed the verification crawler.

**Realistic expectation:** a 2-week-old brand almost certainly has ~0 earned
backlinks. This is a starting line, not a problem — there is nothing toxic to
disavow and nothing to lose. The job is to *build* the first links.

## Toxic links / disavow

**None to assess, none expected.** With no link history, there is no negative-SEO
or spam exposure. Do **not** create or submit a disavow file — there's nothing to
disavow, and a needless disavow can suppress future legitimate links.

## Link-Building Opportunities (top 10 — the actual action list)

For a new Sri Lanka taxi/tour brand, early links come from the same places that
also build the AI-entity footprint (see `GEO-ANALYSIS.md` §6 — these efforts stack):

1. **Google Business Profile** — the Place ID exists; complete it and link the
   website. Foundational local citation.
2. **TripAdvisor** — claim the listing (ID `d19351057`); it links to the site and
   feeds reviews.
3. **Sri Lanka Tourism / SLTDA** — licensed chauffeur-guide / registered-operator
   directory listings (authoritative, niche-relevant).
4. **Core NAP citations** — Yelp, Foursquare, local Kandy/Sri Lanka business
   directories, with identical name/address/phone.
5. **Travel marketplaces** — a profile on GetYourGuide / Viator / GoWithGuide
   (even as a supplier) earns a relevant referring domain.
6. **Social profiles** — ensure Facebook, Instagram, LinkedIn resolve and link
   back (ties to the `sameAs` fix; verify FB/LinkedIn first).
7. **Hotel / guesthouse partnerships** — Kandy & hill-country properties linking
   to a recommended transfer partner (highly relevant, hard to fake).
8. **Travel-blogger outreach** — offer a complimentary transfer in exchange for an
   honest review + link; one genuine post on a travel blog is worth dozens of
   directories.
9. **Reddit / forums** — genuine participation in r/srilanka, r/travel (no spam);
   these also drive ChatGPT/Perplexity citations.
10. **Digital PR angle** — publish your own unique data (the CMB transfer
    time/price table from the GEO draft) as a reference page bloggers can cite.

## How to upgrade this report

- **Free:** `/seo backlinks setup` → add a free Bing Webmaster API key for
  registered-property link data (confidence 0.70).
- **Paid:** install the DataForSEO extension for a full, scoreable profile
  (referring domains, anchors, toxic scores, velocity, competitor gap).
- **Re-check Common Crawl** after the next release that post-dates the launch
  (~mid-2027) — the domain should begin appearing once it's crawled and linked.
