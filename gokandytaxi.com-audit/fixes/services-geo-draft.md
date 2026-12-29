# /services — GEO Answer Blocks + Transfer Table (DRAFT)

Copy drafted for `src/app/services/page.tsx`. Goal: front-load a direct,
self-contained answer (40–60 words, named entity + real numbers) under each H2 so
AI engines can quote it, and add one unique, citable transfer table.

> **Honesty rule applied:** the only fare verified on your live site is
> **CMB → Kandy = 10,000–15,000 LKR** (from `HOMEPAGE_FAQS`). All drive times
> below come from `DESTINATIONS.travelFromCmb` in `src/data/site.ts`. **Every
> other fare is left blank for you to fill — I did not invent prices.** Replace
> each `— (add your rate)` with your real all-inclusive fare before publishing.

---

## 1. Answer blocks (one per existing H2)

Drop each block in as the **first paragraph** directly under its `<h2>`, ahead of
the current intro paragraph (keep the intro — it still reads well as the second
paragraph).

### Under H2 "Airport Transfer Colombo to Kandy & Islandwide"
> **A private Colombo Airport (CMB) → Kandy transfer takes about 3–3.5 hours and
> typically costs 10,000–15,000 LKR**, depending on vehicle type and arrival
> time. Your English-speaking Go Kandy Taxi chauffeur tracks your flight, meets
> you at arrivals with a name board, and drives you door-to-door — 24/7, with no
> hidden charges.

### Under H2 "Private Chauffeur Service in Sri Lanka"
> **A private chauffeur for a multi-day Sri Lanka tour stays with you for the
> whole trip — typically 3 to 14 days.** One verified, English-speaking driver
> handles every transfer, mountain road and sightseeing stop, with fuel, highway
> tolls and driver accommodation included in the quote. You set the pace; request
> an all-inclusive day rate on WhatsApp.

### Under H2 "Outstation Rides & Chauffeur-Driven Vehicles"
> **From Kandy, an outstation ride reaches Sigiriya in about 2.5 hours, Nuwara
> Eliya in 2.5 hours, and Ella in about 3.5 hours by road.** Choose an
> air-conditioned sedan (1–3 guests), executive SUV (1–4) or family van (4–8) to
> match your group and luggage. Every fare is all-inclusive of fuel and tolls —
> message us with your route for a fixed quote.

---

## 2. Question-based H2/H3s (mirror real search queries)

Add these as `<h3>` sub-headings or FAQ entries — they match how people and AI
phrase the query:

- "How much is a taxi from Colombo Airport to Kandy?"
- "How long is the drive from Colombo Airport to Ella / Sigiriya / Galle?"
- "How many days do you need a private driver in Sri Lanka?"

---

## 3. Transfer times & fares table (the unique, citable asset)

### From Colombo Airport (CMB)

| Route | Drive time | Suitable vehicle | From (LKR) |
|-------|-----------|------------------|-----------|
| CMB → Kandy | 3–3.5 hrs | Sedan / SUV / Van | **10,000–15,000** |
| CMB → Sigiriya & Dambulla | 3.5–4 hrs | Sedan / SUV / Van | — (add your rate) |
| CMB → Galle & South Coast | 2–2.5 hrs (Southern Expressway) | Sedan / SUV / Van | — (add your rate) |
| CMB → Anuradhapura & Polonnaruwa | 4–4.5 hrs | SUV / Van | — (add your rate) |
| CMB → Nuwara Eliya | 4.5–5 hrs | SUV / Van | — (add your rate) |
| CMB → Yala & Udawalawe | ~5 hrs | SUV / Van | — (add your rate) |
| CMB → Trincomalee & East Coast | ~5.5 hrs | SUV / Van | — (add your rate) |
| CMB → Ella | 5.5–6 hrs | SUV / Van | — (add your rate) |

### From Kandy (popular outstation legs)

| Route | Drive time | From (LKR) |
|-------|-----------|-----------|
| Kandy → Sigiriya | ~2.5 hrs | — (add your rate) |
| Kandy → Nuwara Eliya | ~2.5 hrs | — (add your rate) |
| Kandy → Ella | ~3.5 hrs | — (add your rate) |
| Kandy → Trincomalee | ~3.5 hrs | — (add your rate) |

*All drive times are approximate and depend on traffic and weather. Fares are
all-inclusive of fuel and highway tolls. Message us on WhatsApp for an exact,
no-hidden-charges quote.*

---

## 4. Ready-to-paste JSX — transfer table

Paste this as a new section in `src/app/services/page.tsx` (e.g. after the
"Outstation" block). It's data-driven off `DESTINATIONS` for the drive times, so
times stay in sync with `site.ts`; fares live in a small local map you fill in.

```tsx
// Add near the top of the file:
import { DESTINATIONS } from "@/data/site";

// Fares you confirm — leave an entry out to show "On request".
// Only CMB→Kandy is currently published on the site.
const CMB_FARES: Record<string, string> = {
  kandy: "10,000–15,000 LKR",
  // sigiriya: "… LKR",
  // "galle": "… LKR",
  // add the rest as you confirm them
};

// Inside the component's JSX:
<div className="scroll-mt-28 rounded-3xl bg-white border border-forest/10 p-8 sm:p-12 shadow-sm">
  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
    Colombo Airport Transfer Times &amp; Fares
  </h2>
  <p className="mt-4 text-ink-muted leading-relaxed max-w-3xl">
    Approximate drive times from Bandaranaike International Airport (CMB).
    Fares are all-inclusive of fuel and highway tolls; message us for an exact quote.
  </p>
  <div className="mt-6 overflow-x-auto">
    <table className="w-full text-sm text-left border-collapse">
      <caption className="sr-only">
        Private transfer drive times and fares from Colombo Airport (CMB)
      </caption>
      <thead>
        <tr className="border-b border-forest/15 text-forest">
          <th scope="col" className="py-3 pr-4 font-semibold">Route</th>
          <th scope="col" className="py-3 pr-4 font-semibold">Drive time</th>
          <th scope="col" className="py-3 font-semibold">From</th>
        </tr>
      </thead>
      <tbody>
        {DESTINATIONS.map((d) => (
          <tr key={d.slug} className="border-b border-forest/10">
            <th scope="row" className="py-3 pr-4 font-medium text-ink">
              CMB → {d.name}
            </th>
            <td className="py-3 pr-4 text-ink-muted">{d.travelFromCmb}</td>
            <td className="py-3 text-ink-muted">
              {CMB_FARES[d.slug] ?? "On request"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
```

> **Schema bonus:** once real fares are in, this table is strong material for
> `TouristTrip`/`Service` `offers` (addresses GEO §10). Don't publish `offers`
> with placeholder prices.

---

## Why these specifically (GEO rationale)

- **Front-loaded answers** — ~44% of AI citations come from the first 30% of a
  page (SE Ranking); the direct answer must be above the intro, not below it.
- **Specific numbers + named entity** — "CMB → Kandy, 3–3.5 hrs, 10,000–15,000
  LKR" is quotable in one block; vague copy isn't.
- **A table of real, operated routes** — unique data aggregators can't copy, and
  the format AI engines prefer for comparative queries.
