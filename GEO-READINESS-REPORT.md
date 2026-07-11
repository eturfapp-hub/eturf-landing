# GEO Readiness Report — Eturf

Getting Eturf cited by AI search — not just ranked by Google.

**Subject:** Eturf — indoor sports venue booking, Bangladesh
**Stage:** Pre-launch / waitlist
**Prepared:** 2026-07-11

---

## 1. Why this matters before launch

Eturf's target users — players in Sylhet looking for a futsal pitch, venue owners deciding who to partner with — are exactly the kind of local, high-intent query that people now increasingly put to **ChatGPT, Perplexity, and Google's AI Overviews** instead of ten blue links. Search behavior is fragmenting: independent tracking has found the overlap between top classic-Google results and the sources AI answers actually cite has fallen from roughly 70% to under 20%, and the gap is widening as models develop their own citation preferences.

The practical shift is that an AI engine typically names only **two to seven sources** in a given answer, and being one of them functions as an implicit endorsement no organic listing can match. For a two-sided marketplace that hasn't launched yet, that's a rare kind of leverage: a well-optimized waitlist page can start earning citations — "there's a new app called Eturf launching in Sylhet" — well before the product itself has users to generate word of mouth.

> **Working definition:** GEO is the discipline of structuring content and technical infrastructure so generative AI systems can retrieve, understand, and cite a brand when answering a user's question — distinct from classic SEO's goal of ranking a link.

---

## 2. Where eturf.app already stands

The codebase is further along technically than most pre-launch sites. `app/layout.tsx` carries a complete `Metadata` object (title template, 20-term keyword set, OG/Twitter cards, canonical), `app/opengraph-image.tsx` renders a dynamic share image, and `components/JsonLd.tsx` already injects five separate schema.org blocks. Next.js's App Router also means all of this — including the marketing copy in `Hero`, `Journey`, `Features`, and `Vision` — is server-rendered HTML, which matters because AI crawlers generally don't execute client-side JavaScript the way a browser does.

Set against 2026 GEO practice, five specific gaps stand out — all inexpensive to close, all inside files already in the repo:

### Gap — FAQ schema has no visible counterpart
`JsonLd.tsx` defines a full `FAQPage` schema — five real questions ("How do I book...", "Is Eturf available in my city?", etc.) — but none of that text is rendered anywhere on the page. AI engines treat schema as a claim about the page's content; when the visible copy doesn't back it up, extraction studies show it's discounted or ignored outright, and it can read as a spam signal rather than a citation source.
*`components/JsonLd.tsx:78–123` — schema-only, no matching UI*

### Gap — Breadcrumb schema is a stub
The `BreadcrumbList` block currently lists a single "Home" node — it isn't doing anything a real breadcrumb trail would, and adds no signal until there are more indexed routes to connect.
*`components/JsonLd.tsx:125–136`*

### Gap — No `llms.txt`
The emerging llms.txt convention gives crawlers a plain-language map of a site's purpose and key pages. Evidence of ranking impact is still thin, but adoption is already past 800,000 domains — it costs one static file to not be the site that's missing it.

### Gap — Sitemap covers 3 routes total
`app/sitemap.ts` lists only `/`, `/privacy`, and `/terms`. There is no content for AI systems to discover beyond the single homepage — no FAQ page, no city or sport-specific page, nothing with its own indexable URL to be cited alongside a quoted answer.
*`app/sitemap.ts:6–25`*

### Gap — Zero long-form, answer-first content
Beyond hero copy and the founder's-note paragraph in `Vision.tsx`, there's no self-contained passage anywhere written the way AI systems extract best: a direct question, a 40–80 word answer, named specifics. This is the highest-ceiling gap — schema and crawler access only remove obstacles, they don't create anything for an AI to actually quote.

> **Not actually a gap:** `app/robots.ts` allows `Googlebot` and `*` unconditionally (with a 2-second crawl delay on the wildcard rule). Since GPTBot, PerplexityBot, ClaudeBot, and Google-Extended aren't singled out or blocked, they fall under the `*` allow rule today. Worth a one-time check only if the site moves behind a CDN or WAF that filters bot traffic at a layer this file can't see.

---

## 3. Recommendations

### Technical GEO
- **Render the FAQ, don't just schema it.** Add a visible FAQ section (e.g. as part of or after `Features`/`Vision`) using the exact same five Q&As already written in `JsonLd.tsx` — question as a heading, 40–80 word answer beneath it, verbatim match to the schema. This single change addresses the largest gap above.
- **Add a root `public/llms.txt`** summarizing what Eturf is, who it's for, and linking the homepage, privacy, and terms pages. Low effort, asymmetric downside if skipped.
- **Grow the sitemap alongside real content** — each new indexable page (see Content GEO below) needs an entry in `app/sitemap.ts` with an honest `lastModified`, since AI crawlers reportedly deprioritize citing content that looks stale after roughly two weeks.
- **Extend `BreadcrumbList`** once there's more than one real route worth connecting — not urgent until the sitemap actually grows.

### Content GEO
- **Write one answer-first passage per core question** a real user or venue owner would ask an AI assistant — "how do I book a futsal court in Sylhet," "does Eturf charge venue owners commission," "what payment methods does Eturf accept." Lead each with a direct definition sentence; AI engines cite definition-first openings at roughly double the rate of buried answers.
- **Stand up a lightweight `/faq` or `/how-it-works` route** that renders the same content as the FAQ schema, plus 2–3 additional questions specific to the Sylhet launch and the venue-owner side — this is the single highest-leverage content addition, since it's also just a page the codebase doesn't yet have.
- **Attribute specific numbers** already in the copy — the 15% commission, real-time sync, bKash/Nagad/Rocket support — as concrete, named facts rather than adjectives ("secure," "instant"). Cited statistics and named specifics extract and quote more reliably than qualitative marketing language.

### Measurement
- There's no live product yet, so formal tracking (LLMrefs, Brandlight, or similar) isn't worth paying for pre-launch. Instead, manually query ChatGPT, Perplexity, and Google's AI mode for "futsal court booking Sylhet" / "indoor sports booking app Bangladesh" once a month and note whether Eturf appears, and where.
- Post-launch, track the three standard GEO metrics: **Mention Rate** (brand named at all), **Citation Rate** (a clickable link back to eturf.app), and **Position** (how early in the answer it appears).

---

## 4. Sequencing

| Action | Effort | When |
|---|---|---|
| Render visible FAQ matching existing schema | Low | Now |
| Add `public/llms.txt` | Low | Now |
| Write 4–6 answer-first Q&A passages for a new `/faq` route | Medium | Now |
| Add the new route(s) to `app/sitemap.ts` | Low | Now |
| City/sport-specific landing content (e.g. Sylhet futsal page) | Medium | Next |
| Expand `BreadcrumbList` once more routes exist | Low | Next |
| Monthly manual AI-search spot checks | Low, ongoing | Next |
| Formal GEO tracking tool (LLMrefs / Brandlight) | Medium, recurring cost | Post-launch |
| 7–14 day content freshness cadence on FAQ/city pages | Ongoing | Post-launch |

---

## 5. What to watch, once live

- **Mention rate** — share of relevant AI answers that name Eturf at all.
- **Citation rate** — share of those answers with a clickable link to eturf.app.
- **Position** — where Eturf lands in the answer: first named source, or an afterthought.

---

## Sources

- [Search Engine Land — Mastering generative engine optimization in 2026](https://searchengineland.com/mastering-generative-engine-optimization-in-2026-full-guide-469142)
- [GenOptima — GEO Best Practices: The Complete 2026 Playbook](https://www.gen-optima.com/blog/generative-engine-optimization-best-practices-complete-2026-playbook/)
- [Averi — The Technical GEO Setup Guide: Schema, Robots.txt, and AI Crawler Config](https://www.averi.ai/how-to/technical-geo-setup-schema-robots.txt-templates)
- [DEV Community — llms.txt, Schema Markup, and Technical GEO: What Actually Works in 2026](https://dev.to/geobuddy/llmstxt-schema-markup-and-technical-geo-what-actually-works-in-2026-o63)
- [Yotpo — What Is LLMs.txt? The Guide to AI Search & GEO](https://www.yotpo.com/blog/what-is-llms-txt/)
- [Frase — Answer Engine Optimization: Complete AEO Guide](https://www.frase.io/blog/what-is-answer-engine-optimization-the-complete-guide-to-getting-cited-by-ai)
- [FindSkill.ai — AEO for Small Business: 7 Free Tactics to Get Cited by AI](https://findskill.ai/blog/answer-engine-optimization-small-business/)
- [Search Engine Land — What is generative engine optimization (GEO)?](https://searchengineland.com/what-is-generative-engine-optimization-geo-444418)
