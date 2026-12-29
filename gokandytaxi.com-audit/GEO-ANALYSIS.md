# GEO / AI-Search Analysis — gokandytaxi.com

**Date:** 2026-12-29 · **Business:** Go Kandy Taxi & Tours (Sri Lanka private chauffeur + tours)
**Framing:** Per Google's AI Optimization Guide (2026-05-15), *"optimizing for
generative AI search is optimizing for the search experience, and thus still
SEO."* Everything below is SEO fundamentals applied to AI-search surfaces — not
a separate discipline.
**Analysis target:** the **live** site. Several gaps are already fixed on the
uncommitted branch `seo/quick-win-fixes` (noted inline); they take effect on deploy.

---

## 1. GEO Readiness Score: **67 / 100**

> Heuristic checklist score, **not** a predicted citation rate. It weights five
> criteria (25/20/15/20/20) to prioritise work, nothing more.

| Criterion | Weight | Score | Verdict |
|-----------|:---:|:---:|--------|
| Citability | 25% | 70 | FAQ answer blocks are specific and quotable; "What is / how much" definitions not front-loaded on service pages. |
| Structural Readability | 20% | 78 | Clean H1→H2, day-by-day lists, FAQ Q&A. Few comparison tables. |
| Multi-Modal | 15% | 55 | Good captioned images; no video, charts, or data visualisations. |
| **Authority & Brand** | 20% | **40** | **The binding constraint.** No off-site entity footprint, no author/operator credentials, no visible dates. |
| Technical Accessibility | 20% | 90 | Excellent SSR; all AI crawlers allowed. llms.txt absent (no Google weight). |

**The one thing that matters most:** Authority & Brand. Ahrefs' 75,000-brand
study (2025-12-12) found *brand mentions correlated ~3× more strongly with AI
visibility than backlinks* (correlation, not proven causation). This site has
effectively zero third-party brand presence — so it has little for any AI
engine to ground a citation on. Fixing citability/structure matters, but it is
second-order until the brand exists off-site.

---

## 2. Platform Breakdown (qualitative — not tool-measured)

No paid AI-visibility scraper (e.g. DataForSEO AI Optimization) was available,
so these are **qualitative readiness** reads, not measured citation rates.

| Platform | Readiness | Why |
|----------|-----------|-----|
| **Google AI Overviews** | Low (now) | AIO cites pages that already rank; a ~2-week-old site with no authority isn't ranking yet. SSR + schema mean it's *technically eligible* once it ranks. |
| **Google AI Mode** | Low–Moderate (potential) | Broader pool (~9 domains/query) rewarding freshness + entity authority. The itinerary pages are fresh and specific — good raw material once the entity exists. |
| **ChatGPT (OAI-SearchBot)** | Low | Leans on Wikipedia (47.9%) + Reddit (11.3%) (Profound, 2025-06-05). No presence on either. |
| **Perplexity (PerplexityBot)** | Low | Leans heavily on Reddit (46.7%). No community footprint. |
| **Bing Copilot** | Unknown | Not in Bing Webmaster Tools (no credentials); submit + IndexNow recommended. |

---

## 3. Search & Entity Grounding Check (WebSearch Proxy)

**Method:** 6 real queries via WebSearch (a proxy for live-assistant grounding,
**not** a live assistant scrape). Point-in-time snapshot, 2026-12-29.
**30-day recheck date: 2027-01-28.**

| # | Type | Query | Brand appeared? | Domain cited? | Who got cited instead |
|---|------|-------|:---:|:---:|------|
| 1 | Brand | "Go Kandy Taxi & Tours Sri Lanka" | ❌ No | ❌ No | Go Tours Lanka, Go Lanka Tours, gobytaxi.com |
| 2 | Brand | "Go Kandy Taxi reviews gokandytaxi.com" | ❌ No | ❌ No | Trustpilot (gobytaxi), Lakpura, Pelago |
| 3 | Commercial | "Colombo airport to Kandy private taxi transfer price" | ❌ No | ❌ No | Lakpura, Kiwitaxi, Holiday Extras |
| 4 | Category | "best Sri Lanka private driver chauffeur tour Kandy" | ❌ No | ❌ No | GoWithGuide, Travel-Buddies, Happytovisit |
| 5 | Use-case | "7 day Sri Lanka itinerary private driver Sigiriya Kandy Ella" | ❌ No | ❌ No | RoughGuides, Lakpura, Kuoni, TourHQ |
| 6 | Use-case | "Sri Lanka cultural triangle tour private chauffeur…" | ❌ No | ❌ No | Lakpura, GoWithGuide, ToursByLocals, Pelago |

**Factual errors observed:** none about this brand (it simply doesn't appear).
**Reading:** 0/6. The brand is invisible to the grounding layer; a stable set of
aggregators owns the entire query space. This is the single clearest signal in
the whole GEO audit.

---

## 4. AI Crawler Access Status

Live `robots.txt` is one group only — `User-Agent: *` / `Allow: /` — so **every
named crawler falls through to `*` and is allowed.** Reported separately by the
capability each governs (training vs search citability are distinct claims):

| Crawler | Governs | Status |
|---------|---------|:---:|
| **Googlebot** | Google Search / AI Overviews / AI Mode eligibility | ✅ Allowed |
| **OAI-SearchBot** | ChatGPT Search citability | ✅ Allowed |
| **PerplexityBot** | Perplexity citability | ✅ Allowed |
| **Claude-SearchBot** | Claude search citability | ✅ Allowed |
| **Applebot** | Siri/Spotlight/Safari discoverability | ✅ Allowed |
| GPTBot | OpenAI *model training* | ✅ Allowed |
| Google-Extended | Gemini/Vertex *training & grounding* | ✅ Allowed |
| ClaudeBot | Anthropic *model training* | ✅ Allowed |
| CCBot | Common Crawl *training* | ✅ Allowed |
| Applebot-Extended | Apple Intelligence *training opt-out* | ✅ Allowed (not opted out) |

**Verdict:** no access problem — all search-citability *and* all training
crawlers can reach the site. If you ever want to withhold content from
model-*training* while keeping search citability, block `GPTBot` /
`Google-Extended` / `ClaudeBot` / `CCBot` and keep the `*-SearchBot` + `Googlebot`
groups open. Not needed for visibility; a licensing choice only.

> **Note:** a blocked `Google-Extended` would **not** remove you from Google
> Search or AI Overviews (those serve from the Googlebot index). Don't conflate
> the two.

---

## 5. llms.txt Status

**Missing** (`/llms.txt` → 404). Per Google's guide (2026-07-10), `llms.txt` is
**not needed for Google Search and neither helps nor hurts rankings.** It may
aid some non-Google tools. **No action required for Google.** Optional template
if you want one for other AI tools (ships in the Fix Kit as Fix #7). This carries
**zero weight** in the score above.

---

## 6. Off-Site Entity Consistency & Brand Mentions

This is where the work is. The business has NAP data and social handles in
`src/data/site.ts`, but they aren't yet consolidated into a coherent, verifiable
entity.

**NAP (from schema + config) — the canonical facts to keep identical everywhere:**
- Name: **Go Kandy Taxi & Tours** (config also uses short form "Go Kandy Taxi")
- Address: 325A William Gopallawa Mawatha, Kandy 21000, LK
- Phone: +94 71 920 8165 · Email: info@gokandytaxi.com
- Google Place ID present: `ChIJa97FKJpo4zoR3OltZqiz1og`

**`sameAs` targets (status when fetched — sites block bots, so inconclusive, not verdicts):**

| Profile | Fetch status | Action |
|---------|:---:|--------|
| Instagram `/gokandytaxi` | 200 | Likely live — confirm it's the right account |
| Twitter/X `/gokandytaxi` | 301 (normal redirect) | Confirm active |
| Facebook `/gokandytaxi` | 400 (bot-block?) | **Verify it exists** |
| LinkedIn `/company/gokandytaxi` | 404 | **Verify — may not exist; remove from config if not** |
| TripAdvisor (d19351057) | 403 (bot-block?) | **Verify listing is live & claimed** |

**Consistency issues to resolve:**
1. **Name variant split** — "Go Kandy Taxi & Tours" vs "Go Kandy Taxi." Pick one
   canonical name and use it identically on GBP, TripAdvisor, and every social
   profile. Variant splits fragment the entity AI systems try to assemble.
2. **`sameAs` not yet on the live site** — the live `TaxiService` schema has no
   `sameAs`. The `seo/quick-win-fixes` branch adds it (from `SITE_CONFIG.social`);
   **deploy it, but first confirm every target resolves** (a `sameAs` to a 404
   LinkedIn hurts more than helps).
3. **No high-correlation mentions** — nothing on YouTube (highest AI-citation
   correlation, ~0.737), Reddit, or Wikipedia/Wikidata.

**Brand-mention plan (ordered by AI-citation correlation):**
- **GBP (own it fully)** — the Place ID exists; complete every field, add photos,
  post updates, link to the website. This is your strongest, fastest entity anchor.
- **YouTube** — short "Colombo Airport → Kandy with a private driver" / itinerary
  walkthrough videos; mention the brand name in title + description.
- **Reddit** — genuine, non-spammy participation in r/srilanka, r/travel threads
  about transfers (ChatGPT & Perplexity lean on Reddit heavily).
- **TripAdvisor** — claim and populate the listing; drive reviews.
- **Travel directories / licensing** — SLTDA chauffeur-guide licence pages, local
  directories, consistent NAP.

---

## 7. Passage-Level Citability

**Strong, keep these (good self-contained answer blocks):** the homepage FAQ
answers are exactly the quotable format AI engines extract — specific and
standalone, e.g. *"A private airport transfer from Bandaranaike International
Airport (CMB) to Kandy typically ranges between 10,000 LKR and 15,000 LKR…"*
Numbers + named entities + a complete answer in one block. The itinerary
day-by-day structure is also highly extractable.

**Weak, improve:** service/destination pages bury the direct answer. Front-load a
40–60-word direct answer under each H2 (see §11).

---

## 8. Server-Side Rendering Check

✅ **Pass.** The agentic check measured **1,769 words present with JavaScript
disabled** and no JS-shell marker. All AI fetchers (most of which don't run JS —
e.g. GPTBot, PerplexityBot) get the full content; Googlebot renders anyway. No
SSR remediation needed — this is a genuine strength of the Next.js build.

---

## 9. Top 5 Highest-Impact Changes

1. **Build the off-site entity (GBP → YouTube → Reddit → TripAdvisor).** The #1
   lever by far; the brand must exist where AI engines ground citations.
   *Falsify:* re-run §3 in 30 days — does the brand appear for query #1?
2. **Deploy `sameAs` + confirm every target resolves** (branch already written).
   Standardise one canonical brand name across all of them.
3. **Add operator authority + visible dates** — a named owner/operator with a
   short credentialed bio (Person/Organization), and a "last updated" date on
   itinerary pages (recency correlates ~3× in SE Ranking's study).
4. **Front-load definition/answer blocks** — a 40–60-word direct answer
   ("A private Colombo Airport→Kandy transfer costs…") at the top of `/services`
   and each destination section.
5. **Create one piece of unique, citable data** — a real drive-time + price table
   (CMB→Kandy/Ella/Galle/Sigiriya) you actually operate. Unique numbers are what
   aggregators can't copy and AI engines like to cite.

---

## 10. Schema Recommendations (AI discoverability)

- **`sameAs` on `TaxiService`** (branch: done) — connects the site to its other
  profiles; core entity-grounding signal.
- **Organization/LocalBusiness identity** — ensure the entity carries `image`,
  `priceRange`, `areaServed` (branch: done) and a logo.
- **Person/Organization for authorship** — add a named operator entity so content
  has an attributable author (authority signal).
- **TouristTrip `offers`** — the itinerary `TouristTrip` schema has no price/offer;
  add `offers` (even "from" pricing) for richer, more citable structured data.
- **Keep FAQPage** — informational only (Google retired FAQ rich results
  2026-05-07); no SERP feature now, but the Q&A content remains citable prose.
  Don't add new FAQPage expecting a Google rich result.

---

## 11. Content Reformatting Suggestions

- **`/services`** — open with: *"A private Colombo Airport (CMB)→Kandy transfer
  with Go Kandy Taxi takes about 3–3.5 hours and costs roughly 10,000–15,000 LKR
  depending on vehicle."* Direct answer, first 60 words, named entity + numbers.
- **`/destinations`** — give each destination a one-line extractable fact
  (drive time from CMB + best season) as the first sentence under its heading.
- **Itinerary pages** — add a short "Who this is for / at a glance" box (duration,
  vehicle, highlights, from-price) above the day-by-day — a compact, quotable summary.
- **Add question-based H2s** that mirror real queries: "How much is a taxi from
  Colombo Airport to Kandy?", "How long is the drive to Ella?"

---

## Google update correlation

No AI Overviews/AI Mode visibility to correlate yet (new domain, not ranking).
Re-assess after indexation (connect Search Console). There is also a Search
Console **"Search generative AI"** eligibility control (include by default) worth
confirming once GSC is connected — separate from `Google-Extended`, not a ranking
signal.

---

**Bottom line:** Technically, this site is *more* AI-ready than most — perfect SSR,
all crawlers allowed, specific quotable FAQ passages, good schema (better after the
branch deploys). The gap is entirely **off-site**: a 2-week-old brand with no
mentions, reviews, or entity presence has nothing for AI engines to ground a
citation on. GEO here = classic entity/authority building, done patiently.

*Point-in-time snapshot. 30-day recheck: **2027-01-28**.*
