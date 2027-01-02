# SEO recovery change log

Every change lists the reason (with evidence), the affected URLs, how it was validated before release, how to validate it after release, and the before/after result. Baseline: [`01-BASELINE.md`](01-BASELINE.md).

## Batch 1 — 2026-11-19 (technical blockers and measurement)

### 1.1 Align canonical host to `https://www.bestseocompany.us`
- **Reason:** URL Inspection showed Google-selected canonical `https://www.bestseocompany.us/` but declared canonical `https://bestseocompany.us/`. The Search Console property is www, and every canonical, sitemap `<loc>`, `og:url`, schema URL, robots `Host`/`Sitemap` line and llms.txt link pointed to the non-www host.
- **Affected URLs:** all 98 URLs; `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/blog/rss.xml`.
- **Change:** `site.url` in `lib/content.ts` set to `https://www.bestseocompany.us`; the hard-coded blog hreflang and the audit bot user-agent use it too.
- **Validated before release:** local crawl of all 98 sitemap URLs: 0 problems, every canonical self-referencing on www; 0 occurrences of `https://bestseocompany.us` in rendered HTML, sitemap, robots and llms.txt.
- **Validate after release:** URL Inspection on `/`, `/industries/roofing-seo`, `/services/local-seo`, `/guides/what-is-seo`, `/pricing`. Expected: user-declared canonical = Google-selected canonical, all on www.
- **Before → after:** declared canonical non-www on 98/98 URLs → www on 98/98 URLs.

### 1.2 Keep `*.vercel.app` duplicates out of the index
- **Reason:** the Vercel hostname serves a full copy of the site.
- **Affected URLs:** every URL on `*.vercel.app` hosts.
- **Change:** `X-Robots-Tag: noindex, nofollow` header for `*.vercel.app` hosts (`next.config.ts`).
- **Validated before release:** request with `Host: bestseocompanyus.vercel.app` returns the header; `Host: www.bestseocompany.us` does not.
- **Validate after release:** run the following and expect the `x-robots-tag: noindex, nofollow` header:

  ```bash
  curl -sI https://bestseocompanyus.vercel.app/
  ```

### 1.3 Homepage LCP: keep the headline, intro and form visible from first paint
- **Reason:** lab LCP 7,108 ms on mobile (poor). The hero "agents build" intro hid the headline, paragraph and form until the animation reached them, and typed the paragraph letter by letter.
- **Affected URL:** `/`.
- **Change:** only decorative layers wait for the agents (badge pill, stickers, #1 badge pop, highlight). Headline rows, intro paragraph and audit form render immediately. The typing effect is removed. Selection boxes, cursors, build line, status bar, Skip and Replay are unchanged.
- **Validated before release:** same lab method as the baseline (mobile, 4× CPU, ~1.6 Mbps, median of 3).
- **Validate after release:** PageSpeed Insights (mobile) for `/`; Search Console → Core Web Vitals once field data exists (needs traffic).
- **Before → after:** LCP **7,108 ms → 1,232 ms**; FCP 1,180 → 1,232 ms; CLS 0.022 → 0.018.

### 1.4 Homepage CLS: fix the case-study stack layout toggle
- **Reason:** layout-shift trace attributed a 0.695 shift to `DIV.cs-cards`. The component enabled its pinned layout from a reduced-motion hook value that starts false and flips one frame later.
- **Affected URL:** `/` (case-study section).
- **Change:** read the media query directly on mount (`components/sections/CaseStack.tsx`).
- **Validated before release:** same lab method, reduced-motion profile.
- **Before → after:** CLS **0.695 → 0** (reduced motion); LCP 1,272 → 1,252 ms.

### 1.5 Measurement: GA4 and lead events
- **Reason:** no GA4 property and no conversion tracking, so the business outcome (leads) couldn't be measured.
- **Affected URLs:** all pages (loader); every form (event).
- **Change:** `components/Analytics.tsx` loads GA4 only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set. `generate_lead` fires on every successful form submission, with `form_type`: audit, contact, newsletter, backlink-report, traffic-report, rank-report. `audit_tool_run` fires when the free audit tool completes.
- **Validated before release:** built with a test ID; a contact form submission pushed `["event","generate_lead",{"form_type":"contact","page_path":"/contact"}]`. Built without the ID: no GA script on the page.
- **Validate after release:** create the GA4 property, set the env var, redeploy, submit a test form and see `generate_lead` in GA4 → Realtime. Then mark `generate_lead` as a key event.
- **Before → after:** leads measurable: no → yes (once the ID is set).

### Not changed (deliberately)
- **No pages deleted or merged.** Duplication measured at 17.7% template text on industry pages (max pair overlap 13.5%). There's no evidence of thin or duplicate content, and no index data yet to show Google rejecting pages.
- **Keyword targets unchanged.** No impression data exists yet and volume tools are out of credits; changing targets now would be guessing.

## Batch 2 — 2026-11-19 (lead capture and page experience on money pages)

### 2.1 Mid-page lead form on industry and service pages
- **Reason:** industry and service pages had one lead form, at the very bottom after 9–10 sections. Visitors who are convinced halfway down had no form in view.
- **Affected URLs:** 45 × `/industries/*`, 14 × `/services/*`.
- **Change:** `InlineAudit` card (website + email, four concrete deliverables) after the playbook on industry pages and after the deliverables on service pages. Every submission fires `generate_lead` (`form_type: audit`) with the page path.
- **Validated before release:** forms in `<main>` per page went from 1 → 2 (roofing, local SEO and technical SEO checked).
- **Validate after release:** in GA4, `generate_lead` by `page_path`; compare the share of leads from mid-page vs bottom forms after 30 days.

### 2.2 Interactive local rank grid
- **Reason:** industry and local service pages were text-and-card heavy, with nothing showing what local SEO changes. The grid visualises map-pack coverage. It is labelled as an illustrative example.
- **Affected URLs:** 45 × `/industries/*`; `/services/local-seo`, `/services/google-business-profile-seo`, `/services/multi-location-seo`, `/services/small-business-seo`.
- **Validate after release:** GA4 engagement time on these pages, plus scroll depth if enabled.

### 2.3 Month-by-month timeline and trust cards
- **Reason:** sets expectations (SEO takes months) and answers the main buying objections (contracts, methods, reporting, who does the work). These address early drop-off and low-quality leads.
- **Affected URLs:** 45 × `/industries/*`, 14 × `/services/*`.

### 2.4 Sticky mobile CTA bar
- **Reason:** on phones the header button is hidden below 520px, and the only path to a form was scrolling to it.
- **Affected URLs:** all pages except `/free-seo-audit` and `/contact`, phones and tablets only. It hides near forms, near the footer and while the homepage build bar is visible.
- **Validate after release:** GA4 event `sticky_cta_click`, and leads from `/free-seo-audit` with a referring page.

### Performance check after batch 2 (same lab method, now scrolling the whole page)
| URL | LCP before → after | CLS after | Lead forms in page |
|---|---|---|---|
| /industries/roofing-seo | 1,372 → 1,228 ms | 0.025 | 1 → 2 |
| /services/local-seo | n/a → 1,396 ms | 0 | 1 → 2 |
| /services/technical-seo | n/a → 1,420 ms | 0 | 1 → 2 |
| / | 1,232 → 1,264 ms | 0.099 (full-page scroll; investigate in batch 3) | 1 |

Crawl after batch 2: 98/98 URLs, 0 problems.

## Batch 3 — 2026-11-20 (implement the Semrush keyword map for bestseocompany.us)

Source: *Keyword Research Report* and *Keyword Map CSV* (Semrush US database, Nov 20, 2026; prepared by DEVSYNX). Authority Score 2, so the plan prioritizes "seo for [industry]" terms at KD ≤ 23 (P1/P2). The head terms "seo company", "seo agency" and "best seo company" (KD 49–56) stay long-term targets for the home page; no change was made for them.

### 3.1 Retargeted existing pages: title, H1, primary keyword and first paragraph now use the mapped keyword
| URL | Before (primary) | After (primary) | Volume / KD | Priority |
|---|---|---|---|---|
| /services/ecommerce-seo | ecommerce seo services | **seo services for ecommerce** | 2,400 / 3 | P1 |
| /industries/chiropractor-seo | chiropractor seo (title/H1 already matched) | chiropractor seo, keyword added to intro | 2,400 / 5 | P1 |
| /industries/dental-seo | dental seo | **seo for dentists** (+ local seo for dentists, dental seo) | 2,400 / 7 · 2,400 / 8 · 6,600 / 35 | P1 |
| /industries/accountant-seo | seo for accountants | unchanged (already aligned) | 2,400 / 11 | P1 |
| /industries/wedding-photographer-seo | seo for wedding photographers (title/H1 said "Wedding Photographer SEO") | title and H1 now lead with the keyword | 880 / 12 | P1 |
| /industries/car-dealership-seo → **/industries/car-dealer-seo** | car dealership seo | **seo for car dealers** | 1,900 / 13 | P2 |
| /services/small-business-seo | small business seo services | **seo services for small business** | 3,600 / 14 | P1 |
| /services/local-seo | local seo services | **local seo for small business** | 2,900 / 16 | P1 |
| /industries/med-spa-seo | med spa seo | unchanged (already aligned) | 1,000 / 16 | P1 |
| /industries/hotel-seo | seo for hotels (title said "SEO Company for Hotels") | title, H1 and intro lead with the keyword | 1,900 / 18 | P2 |
| /industries/plumber-seo | plumber seo | **seo for plumbers** | 2,900 / 19 | P1 |
| /industries/law-firm-seo | law firm seo | **seo services for lawyers** | 2,900 / 19 | P1 |
| /industries/roofing-seo | roofing seo | **seo for roofers** (roofing seo kept as secondary) | 2,400 / 21 · 4,400 / 37 | P1 |
| /industries/restaurant-seo | restaurant seo | **seo for restaurants** | 1,900 / 21 | P2 |
| /industries/healthcare-seo → **/industries/medical-seo** | healthcare seo | **seo for doctors** (+ medical seo) | 2,900 / 23 · 4,400 / 28 | P2 |
| /services/technical-seo | technical seo services | unchanged (already aligned) | 6,600 / 26 | P2 |

- **Reason:** the mapped keywords have measured demand and lower difficulty than the variants the pages used. The report's step 2 calls for the "H1, title and first paragraph" to use the mapped keyword.
- **Renames:** both URLs are still unknown to Google (URL Inspection, Nov 19), so renaming costs no rankings. Permanent (308) redirects from the old URLs are in `next.config.ts`, and all internal links were updated.

### 3.2 New pages (status "Check"/"New page" in the map, and not existing on the site)
| URL | Primary keyword | Volume / KD | Priority |
|---|---|---|---|
| /industries/electrician-seo | seo for electricians | 2,400 / 8 | P1 |
| /industries/landscaping-seo | landscaping seo | 1,900 / 19 | P1 |
| /industries/contractor-seo | seo for contractors (+ seo for construction companies) | 3,600 / 20 · 2,400 / 23 | P1 / P2 |
| /industries/personal-injury-seo | seo for personal injury lawyers | 1,900 / 20 | P1 |
| /industries/architect-seo | seo for architects | 1,900 / 15 | P2 |
| /services/white-label-seo | white label seo | 8,100 / 27 | P2 |

### 3.3 Keyword ownership cleanup (report section 1)
Removed secondary keywords that the report assigns to sister sites, so our pages don't compete with them:
| URL | Removed | Owner site | Replaced with |
|---|---|---|---|
| /industries/mass-tort-seo | mass tort marketing, mass tort lead generation, mass tort case acquisition | scalewithads.us | mass tort law firm seo, mass tort seo agency |
| /industries/car-accident-lawyer-seo | motor vehicle accident attorney marketing | scalewithads.us | motor vehicle accident attorney seo |
| /industries/final-expense-insurance-seo | final expense leads seo, burial insurance marketing | scalewithads.us | final expense agency seo, burial insurance agency seo |
| /industries/roofing-seo | roofing company marketing | roofingsystems.co | roofing company seo |
| /industries/chiropractor-seo | chiropractic marketing, chiropractor marketing services | milliondollarfunnels.us | chiropractor seo services, local seo for chiropractors |
| /industries/hvac-seo | hvac marketing | milliondollarfunnels.us | hvac company seo |
| /industries/solar-seo | solar marketing, solar lead generation seo | milliondollarfunnels.us | solar company seo, seo for solar installers |
| /industries/home-services-seo | home service marketing; contractor seo, local seo for contractors (now owned by /industries/contractor-seo) | milliondollarfunnels.us / internal | home service business seo, home service company seo, local seo for home services |

### Validation
- **Before release:** build, crawl of every sitemap URL (status, single H1, title, description, canonical, OG, JSON-LD), mapped keyword present in title + H1 + intro for every mapped page, old URLs return 308 to the new ones, keyword-map export shows no duplicate primary keywords.
- **After release:** Search Console → Performance, filtered by each mapped keyword (impressions and average position), weekly. Semrush Position Tracking for all P1/P2 keywords (report step 6).

### Not done here (needs access we don't have)
- **Report step 5:** review the 29,800 backlinks from 79 referring domains. This needs Semrush (Backlink Audit) or Search Console → Links. Disavow only links that are clearly paid or spam networks; Google ignores most low-quality links on its own.

## Batch 4 · 2026-11-23 · Internal links (from 03-TECHNICAL-AUDIT.md)

**Why:** 16 key pages were "Discovered – currently not indexed" in Google and 13 pages had fewer than 3 links from page text. Google uses in-content links from already indexed pages to decide what to crawl next.

| Change | Where | Before → after (in-content links in) |
|---|---|---|
| "See pricing" buttons and the nav entry pointed to `/#pricing` (a homepage anchor). They now point to the real `/pricing` page. | `app/services/[slug]`, `app/industries/[slug]`, `lib/content.ts` | `/pricing`: 1 → 66 |
| TrustStrip cards link to `/pricing` ("See plans and pricing") and `/about` ("Meet the team"). | `components/pages/TrustStrip.tsx` (all industry and service pages) | `/about`: 1 → 66 |
| Lead band adds "Prefer to talk first? Contact our team". | `components/pages/LeadBand.tsx` | `/contact`: 1 → 94 |
| Related industries: plumber, HVAC and home services → electrician. Roofing and painting → contractor. Law firm and car accident → personal injury. Fence and pool → landscaping. Medical and dental → veterinary. | `lib/pages/industries-a/b/c.ts` | electrician 2 → 5, contractor 3 → 5, personal injury 2 → 4, landscaping 2 → 4, veterinary 2 → 4 |
| Related services: SEO packages and link building → white-label. Ecommerce → enterprise. | `lib/pages/services.ts` | white-label 2 → 4, enterprise 7 → 8 |
| Guides "Read next": what-is-seo → best-seo-agency-usa. best-seo-strategy → ai-seo-services. seo-keyword-research → what-is-seo. how-to-improve-seo → core-web-vitals-inp. track-seo-rankings → seo-site-migration-checklist. ai-seo-services → ai-overviews-local-businesses. Each swap replaces a link to a page that already has 60+ links. | `lib/pages/guides-1/2/3.ts` | best-seo-agency-usa 3 → 4, ai-seo-services 3 → 4, what-is-seo 2 → 3 |
| Blog "Read next": GBP checklist → local citations. Service pages → CWV/INP. CWV/INP → migration checklist. Google reviews → AI overviews. | `lib/pages/blog.ts` | every blog post now has ≥ 3 |
| A related grid with 4 cards uses 2 columns from 800px and 4 columns from 1100px, so no card sits alone. | `app/pages.css` | layout only |

**Validation:** build OK. A crawl of all 104 pages shows 0 problems (canonical, meta, JSON-LD, 1 H1). Pages with fewer than 3 in-content links: 17 → 4, and only site-map/privacy/terms/editorial remain, which is intended. Click depth is unchanged (max 2).
**Measure:** URL Inspection on the 16 "Discovered" URLs, 7 days after the owner requests indexing.

## Batch 5 · 2026-11-23 · Top 10 push (plan in 04-TOP10-PLAN.md)

| Change | Page | Before | After | Reason |
|---|---|---|---|---|
| Title and meta description | / | "Best SEO Company \| US SEO Agency for Local & National Growth"; generic description | "Best SEO Company in the USA \| First Results in 90 Days"; the description now leads with the offer (free audit in 48h, from $1,500/mo, month to month) | CTR was 0.1% on 1,610 impressions |
| New H2 section "An SEO agency in the USA, for US search" with 3 cards (services, industries, pricing) | / | none | added | "seo agency in usa" at position 10.6 |
| 2 FAQs added to the FAQPage schema (7 total) | / | 5 | 7 | Same |
| 4 industry chips added: contractors, plumbers, electricians, chiropractors | / | 12 | 16 | Phase 1: link P1 pages from the homepage |
| Title, H1 and description now target "seo services in us" | /services | "SEO Services \| Local, Technical, AEO & More", H1 "Every way we grow your search traffic." | "SEO Services in the US \| Best SEO Company", H1 "SEO services in the US that grow your search traffic." | "seo services in us" at position 13.1 |
| H2 sections "Which SEO service do you need?" and "How our SEO services work", plus 5 FAQs with FAQPage schema | /services | 337 words, no FAQ | about 900 words, 5 FAQs | Same |
| 5th FAQ (target keyword wording) and a "Local proof you'll see every month" section | contractor, plumber, law-firm, chiropractor, dental, electrician | 4 FAQs, no proof section | 5 FAQs, 4 proof cards | Plan task 3. Proof describes what is reported; no invented results |
| "The proof in every report" section | /services/small-business-seo, /services/ecommerce-seo | none | 4 proof cards | Same |
| Optional `caseResult` slot on industry and service templates | templates | n/a | renders only when real data is added | No invented results |
| Overlap fix: "seo pricing" removed from SEO Packages; title and H1 no longer say pricing | /services/seo-packages | "SEO Packages & Pricing for US Businesses" | "SEO Packages for US Businesses: What Each Includes" | /pricing owns "seo pricing" |
| Overlap fix: "seo services" removed from homepage and layout keywords; the homepage links to /services with the anchor "SEO services in the US" | /, layout | homepage meta keywords included "seo services" | homepage targets brand terms + "seo agency in usa" | /services owns "seo services" |
| Em dashes replaced with en dashes in the pricing table | /pricing | "—" | "–" | Brief rule: no em dashes |
| New article "Plumber SEO Checklist: 21 Fixes That Bring More Calls" | /blog/plumber-seo-checklist | n/a | new | Phase 5; links to plumber, electrician, contractor, small business |
| New article "How Long Does SEO Take for a Small Business?" | /blog/how-long-does-seo-take | n/a | new | Phase 5; links to contractor, dental, plumber, electrician, chiropractor, small business |
| Articles support inline `[text](/path)` internal links | ArticleBody | none | site-relative only | Contextual links to money pages |
| `seo-export` now includes core pages and reports secondary/primary overlaps | scripts/seo-export.mts | 91 rows, no overlap check | 98 rows, overlap check: 0 | Plan task 4 |
| `docs/disavow.txt` template | docs | n/a | instructions, no domains | No backlink export available (OpenSEO had no credits) |
| Sister-site footer links | Footer | already removed in batch 3 | confirmed 0 links to sister sites | Plan task 5 |

**Validation:**
- Build OK. Crawl of 106 sitemap URLs: 0 problems.
- All 15 target pages:
  - return 200
  - have 1 H1 containing the keyword and the keyword in the title
  - have valid JSON-LD and 5 FAQs (3 on the articles)
- 0 em dashes in rendered text across all pages.
- Keyword map: 0 duplicate primaries, 0 overlaps.

## Batch 6 · 2026-11-23 · Unique content for 5 pages (CLAUDE_CODE_CONTENT_bestseocompany.md)

**7-day note:** all 5 pages were edited earlier today in batch 4 (related links) and batch 5 (5th FAQ, proof sections). The content file names these pages, so the full copy was applied.
- The batch 5 FAQs are replaced by the file's FAQs.
- The batch 5 proof sections stay. The file allows them.

**No UI change:** same components, layout, section order and item counts. Only text changed. Where the file gave 5 playbook or process steps and the page has 4 slots, the last two steps share one card.

| Page | Title before → after | Description | H1 | Copy replaced | FAQs |
|---|---|---|---|---|---|
| /services/small-business-seo | "SEO Services for Small Business \| Best SEO Company" → "SEO Services for Small Business \| Bestseocompany.us" (51) | new (146) | "SEO Services for Small Business Budgets" | explained, 6 deliverables, cost paragraph (new), service area, 4 steps, six-month intro | 5 → 6 |
| /services/local-seo | "Local SEO for Small Business \| Best SEO Company" → "Local SEO for Small Business That Brings Calls" (46) | new (154) | unchanged text | explained, "Why local SEO matters" paragraph (new), 6 deliverables, service area, 5 steps in 4 cards | 5 → 6 |
| /industries/contractor-seo | "SEO for Contractors & Construction Companies" → "SEO for Contractors and Construction Companies" (46) | new (149) | unchanged | challenges intro, map pack, 6 searches, playbook (5 in 4), 5 quick wins, included | 5 → 6 |
| /industries/plumber-seo | "SEO for Plumbers: More Booked Calls \| Best SEO Company" → "SEO for Plumbers: More Service Calls From Google" (48) | new (132) | unchanged | same sections as contractor | 5 → 5 (new set) |
| /industries/law-firm-seo | "SEO Services for Lawyers & Law Firms \| Best SEO Company" → "SEO Services for Lawyers That Bring Real Cases" (46) | new (134) | unchanged | same sections as contractor | 5 → 6 |

**In-text links:**
- **small-business-seo** → local-seo, contractor, plumber, law-firm
- **contractor-seo** → local-seo, roofing ("roofers"), plumber, small-business
- **local-seo** → small-business, plumber, contractor, law-firm
- **plumber-seo** → local-seo, contractor, small-business
- **law-firm-seo** → personal-injury ("SEO for personal injury lawyers"), local-seo, small-business

**Code:**
- New optional text fields:
  - industry pages: `challengesIntro`, `mapPackCopy`, `includedCopy`
  - service pages: `explainNote`, `costNote`, `serviceAreaCopy`, `timelineCopy`
- Pages without these fields render exactly as before.
- `[label](/path)` link support moved to `components/ui/Rich.tsx` and is shared with the articles.

**Validation:**
- Build OK. Crawl of 106 URLs: 0 problems.
- Each page: 1 H1, title under 60, description under 155, FAQPage JSON-LD identical to the visible questions and answers, no horizontal overflow at 390px.
- 0 em dashes. Keyword map: 0 duplicates, 0 overlaps.

## Batch 7 · 2026-11-24 · Real Search Console results

**Source:** 10 Google Search Console screenshots from client projects of our partner agency, shared with permission (the owner asked not to name the partner).

**Display rules:**
- Each result is labelled as partner work, never as our own clients.
- Client names are hidden. The one name in the source index was replaced with "Student education platform".
- Figures and periods are exactly as shown in each screenshot. Periods come from the chart dates.

| Change | Where | Before | After |
|---|---|---|---|
| New page "SEO Results: Real Google Search Console Reports" with all 10 reports | /results | none | 10 cards: screenshot, client type, period, clicks, impressions, CTR, position |
| Homepage results section | / | "Sample case studies, replace with your own" (invented Austin Plumbing etc.) | 3 real reports plus a "See all 10 results" button (CaseStack removed from the homepage; the component file is kept) |
| Results links | header mega menu, footer, nav, /site-map, sitemap.xml | /#results, "Example client outcomes." | /results, "Real Search Console reports." |
| Images | public/gsc/*.webp | n/a | 10 WebP files, 16 to 43 KB each, lazy-loaded with width and height set |

**Validation:** build OK, 107 sitemap URLs crawl with 0 problems, /results has 1 H1 and a unique title and description, all 10 images load, no overflow at 390px.

**Still SAMPLE on the homepage:** hero stats, about bento stats, dashboard reel and testimonials.

## Batch 8 · 2026-11-24 · Proof loop section on the homepage

**Source:** the "Proof loop" section kit (design and CSS only).

| Change | Where | Before | After |
|---|---|---|---|
| Dark auto-scrolling row of tilted window cards (CSS only; pauses on hover or focus; static and scrollable with reduced motion) | / (#results) | 3 static result cards | All 10 Search Console reports on a loop, with a "See all results" button to /results |
| Card data | components/sections/ProofLoop.tsx | n/a | Uses lib/results.ts (same 10 reports as /results). Tag = business type, caption = period, right label = clicks |
| Kit CSS adapted | app/globals.css | n/a | Site fonts. Edge fades changed to a mask so the background glow shows through. Long tags truncate on one line |

**Kit images NOT used:** the 9 screenshots in the kit are partner client video calls. They were left out because:
- they show faces and readable names, such as "George Roros"
- they show ads and funnels material (Meta Ads ROAS table, Instagram insights, a high-ticket clients landing page), which is outside this site's SEO-only niche
- the kit tags labelled them as SEO work ("Rank tracking", "Technical audit", "Keyword mapping") they do not show

**Footer text is accurate:** "10 Search Console reports", "Figures exactly as Google shows them", "Shared with permission". The kit's "Live recording" and "Real client sessions" labels were dropped because they do not describe these images.

**Validation:** build OK, 0 crawl problems, all 10 images load, the animation runs, no overflow at 390px and 1280px, 1 H1 on the homepage.

## Batch 7 · 2026-11-24 · Results shown one by one (owner request)

| Change | Before | After |
|---|---|---|
| Homepage results section | "Proof loop": a dark, auto-scrolling row of small tilted windows with all 10 reports | "Real results from Search Console.": 3 results, each in its own full-width row (education website, publisher network, home services company), plus a "See all 10 results" button |
| /results | 3-column grid of small cards | 10 full-width rows. Each row has a large screenshot beside its clicks, impressions, CTR and average position, alternating left and right |
| Code | `components/sections/ProofLoop.tsx` and its CSS (about 50 lines) | removed. `GscResults` now takes `ids` to pick which reports to show |

The figures are unchanged and come from `lib/results.ts`, exactly as Google shows them.
**Validation:**
- Build OK. Crawl: 0 problems.
- Homepage shows 3 rows and /results shows 10. No overflow at 390px or 1366px.

## Batch 8 · 2026-11-24 · Proof loop section above the footer (owner request, RankEmpire kit)

- **What:** a new dark "Proof loop" band on the homepage only, placed after the final CTA and directly above the footer. It is an auto-scrolling row of 9 recorded client-call screenshots that pauses on hover. No other section was changed or moved.
- **Files:**
  - `components/sections/ProofLoop.tsx`
  - `app/proof-loop.css` (kit CSS scoped to `.pmq`, plus site fonts), imported by `app/page.tsx` only
  - 9 images in `public/proof/`, about 340 KB in total, all lazy-loaded
- **Footer spacing:** the footer's 40px top margin is removed only when this section is the last thing on the page, so the dark band meets the dark footer. Other pages are unchanged; checked on /pricing.
- **Captions:** the kit's tags ("Rank tracking", "Technical audit", "Keyword mapping") did not match the screenshots. The screenshots show video calls, an ads report, a landing page and Instagram insights. Tags, captions and alt text now describe what each image shows, and nothing is labelled as an SEO result.
- **Copy:**
  - Heading: "Inside our client sessions, on a loop."
  - Intro: "Recorded calls from real client work by our partner team, published with permission."
  - The button goes to /results.
- **Owner to confirm:**
  - The people shown agreed to appear on bestseocompany.us, not only on rankempire.us.
  - Some screenshots show participant names, for example "George Roros" and "Gaurav Kapoor". The kit's own guide says to blur names.
- **Validation:**
  - Build OK. Crawl: 0 problems.
  - No horizontal overflow at 390px or 1366px.
  - Section order checked: blog, FAQ, CTA, proof loop, then the footer.

## Batch 9 · 2026-11-24 · Proof loop: pause on click, not hover (owner request)

| Before | After |
|---|---|
| The row stopped whenever the cursor was over the section | The row keeps scrolling on hover |
| No other way to pause | Clicking a card pauses the row and lifts that card. Clicking the same card again, or anywhere outside the row, resumes it. Another card can be clicked while paused. |
| Keyboard focus paused it | Each card is a focusable button: Enter or Space pauses and resumes, with a focus outline |

The intro text now says "Click any window to pause and look closer." The component became a small client component; the CSS changed only for the pause rule and the lifted-card state.
**Validation:**
- Tested in Chromium with the outcomes above.
- Build OK.

## Batch 10 · 2026-11-24 · Proof loop: button position and site colors (owner request)

- **Button:** "See our results" now sits on its own line under the three trust points, left-aligned with them. It was floating to the far right.
- **Colors:** the dark RankEmpire styling is replaced by the site palette:
  - background: white with lavender, pink, lime and taupe glows
  - cards: framed in lavender, pink, lime and taupe in rotation, with black borders and white tags
  - text: black; the heading accent "on a loop." has a lime highlight
  - button: black pill, like the site's other buttons
- **Edge fade:** the kit's dark edge strips are removed and replaced with a transparent mask, so the colors show through at both sides.

**Validation:** build OK. No overflow at 390px or 1366px. Click to pause still works.

## Batch 11 · 2026-11-24 · Footer redesign (owner request)

| Area | Before | After |
|---|---|---|
| Layout | The left column stacked logo, contact, newsletter and the Google button, running far taller than the link columns | Brand column (logo, tagline, email, hours, Google button) beside 5 link columns of similar height |
| Link columns | Plain headings, bright links | Headings with a divider line, muted links that brighten on hover, lime "All ..." links |
| Newsletter | Small field squeezed into the left column | Full-width strip: "One practical SEO email a month." beside the email field and a lime Subscribe button. Fits on mobile. |
| Wordmark | "bestseo.us" on one line in near-invisible dark gray | Two lines, "best" / "seo.us", tinted lavender, pink and green with a lime dot; each letter lights up on hover |
| Right of wordmark | empty | Closing line "Rank #1 with Best SEO Company..." and a "Get my free audit" button |
| Legal bar | unchanged | unchanged, with more space above |

The CTA band at the top of the footer, all links, the newsletter form handler and the Google preferred source button behave exactly as before.
**Validation:**
- Build OK. Crawl: 0 problems.
- No overflow at 390px, 820px and 1366px. Checked on / and /pricing.

## Batch 12 · 2026-11-24 · Footer wordmark: "best" / "seocompany.us" (owner request)

- **Text:** the second line now reads the full domain, "seocompany.us", not "seo.us".
- **Colors:** "best" lavender, "seo" pink, "company" taupe, dot lime, "us" green.
- **Size:** `clamp(38px,13.4vw,170px)`, so the 13-letter line fits from 360px to 1600px+ wide (measured, never clipped). There is extra bottom room so the descenders of "p" and "y" show.
- **Closing call to action:** shortened to "Rank #1 with Best SEO Company. Start with a free 40-point audit." It sits beside "best" from 1200px wide and below the wordmark on smaller screens, where it would otherwise overlap.

**Validation:** build OK. Crawl: 0 problems. No overflow at 360, 390, 820, 1024, 1200, 1366 and 1600px.

## Batch 13 · 2026-11-24 · Footer fully redesigned and animated (owner request)

**New look:** dark ink base in the site palette (lavender, pink, lime, taupe).

**Background**
- Four slowly drifting color glows ("aurora").
- A moving 3D perspective grid floor behind the wordmark.
- Two floating glass orbs placed in empty space (checked: they never cover text at 1200 to 1440px; hidden below 1100px).

**CTA band** (only on pages without their own lead section)
- Pulsing eyebrow dot.
- "rank?" in an animated color gradient.
- Pill buttons with a sliding fill on hover.

**Service ticker:** a scrolling row of services, alternating solid and outline text, with spinning color stars. It slows down on hover.

**Columns**
- Each column has its own accent color: a diamond that spins on hover, and a heading underline that draws in on reveal.
- Links slide right with an arrow and a colored underline.
- "All ..." links widen their arrow gap on hover.

**Brand block**
- The logo mark flips in 3D on hover.
- The email has a gradient underline.
- The hours have a live "ping" dot.

**Newsletter**
- Rotating rainbow gradient border.
- 3D tilt toward the cursor, with a soft spotlight that follows it.
- Glowing focus ring on the email field.

**Wordmark** "best" / "seocompany.us"
- 3D extruded letters in theme tints.
- The whole word tilts in 3D toward the cursor.
- Letters flip in one by one when the footer scrolls into view.
- Hovered letters lift, light up and glow.
- The lime dot bounces.

**Legal bar**
- Animated underlines.
- The back-to-top button is a ring that fills as you scroll down the page.

**Performance and accessibility**
- Animations pause while the footer is off screen.
- Everything is static with prefers-reduced-motion.
- Content is fully visible without JavaScript.

**Files**
- New `app/footer.css`; the old footer block was removed from `app/pages.css`.
- `components/layout/Footer.tsx` rewritten. Same links, forms, newsletter handler and Google button.

**Validation**
- Build OK. Crawl: 0 problems.
- No overflow at 390px or 1366px.
- Tested: reveal, hover lift, 3D tilt and the progress ring (full at page bottom).

## Batch 14 · 2026-11-24 · Header dropdowns redesigned (owner request)

| Dropdown | Before | After |
|---|---|---|
| Services | 4 uneven columns (5, 2, 5, 3) with a full sentence from each page intro under every link; the green audit card stretched to the full height | 3 columns of 5 (Core SEO, By business, AI search and more). Each link has an icon, a bold name and a one-line description. Compact audit card. Bottom strip: "Plans from $1,500 a month" with "See pricing" and "All 15 services" |
| Industries | 5 uneven columns, long "X SEO" labels | 4 columns of 5 with plain names (Contractors, Plumbers, Dentists, Law firms...). Side card "SEO built for your market". Bottom strip "All 50 industries" |
| Free tools | full-width panel with one column | narrow panel under its own trigger: 4 tools with icons and a "Live tool" card |
| Resources | full-width panel; guide questions as long labels | narrow panel: Blog, Guides, Results with icons, plus 5 short guide links |
| Company | small panel pinned oddly to the right | small panel under its trigger, 4 links with icons |

**Design**
- White panels with a soft shadow and a subtle open animation.
- Each column has a theme-color marker.
- Link hover is tinted in the column color; the icon tile scales and fills.
- Bottom strip on each dropdown with "All ..." links.

**Responsive**
- Below 1240px the side card of the two wide panels is hidden, so the descriptions are never cut off. Checked at 1080px and 1366px: no panel goes off screen.
- The mobile menu lists the same short labels, plus the bottom-strip links.

**Files**
- `lib/pages/menu.ts` rewritten with short labels and descriptions.
- New `components/layout/MenuIcon.tsx`.
- `components/layout/Header.tsx` dropdown markup updated.
- Mega menu CSS in `app/pages.css` replaced.

## Batch 15 · 2026-11-24 · Icons in the Industries dropdown (owner request)

- All 20 industry links now have a line icon in a tile tinted with their column color, the same style as the Services dropdown:
  - **Home services:** hammer, water drop, roof, snowflake, bolt
  - **Health:** tooth, medical cross, spine, leaf, paw
  - **Legal and finance:** scales, shield, car, calculator, umbrella
  - **Local business:** fork and knife, house, wrench, bed, cloud
- 20 new icons were added to `components/layout/MenuIcon.tsx`, and `lib/pages/menu.ts` assigns them.
- **Validation:** build OK. The panel fits at 1080px and 1366px with nothing cut off.

## Batch 16 · 2026-11-24 · Hero: agents type the headline letter by letter again (owner request)

- **Why:** batch 1 (19 Nov) showed the headline, intro and form at once to cut mobile LCP from 7.1s. The owner wants the original effect back, where the cursor agents write the hero.
- **Desktop (1024px and wider):**
  - Each headline line is typed letter by letter ("Rank … with", "Best SEO", "Company.") while its agent cursor sweeps across it.
  - Then the "#1" badge pops, the lime highlight draws, the Writer agent types the intro paragraph and the form is assembled.
  - Skip and Replay work as before.
- **Mobile (under 1024px) and reduced motion:** no build. The hero shows at once, so mobile LCP stays fast. Measured 1.54s with 4× CPU and slow 4G; Google ranks on mobile.
- **SEO:** the letters are real text in the H1. Its text content is still "Rank #1 with Best SEO Company."
- **Files:**
  - `components/sections/Hero.tsx`: `typeLetters()`, the typing schedule and the intro typing.
  - `app/globals.css`: build-state rules and `typeIn`.
  - `app/layout.tsx`: the build script requires `innerWidth>=1024`.
- **Validation:** sampled in Chromium:
  - at 1.9s the letters "Rankwi" were visible
  - at 2.4s "RankwithBestS"
  - at 3.0s the full headline, with the intro typing
  - at 6.5s everything was done

## Batch 17 · 2026-11-24 · Fix squashed count-up numbers (owner report)

- **Bug:** the CountUp number renders inside a `<span>`, and two label rules also matched it:
  - `.stat span{font-size:15px}`
  - `.kpi span{font-size:11px}`

  The numbers dropped to 15px and 11px but kept the tight letter-spacing sized for 64px and 44px, so the digits overlapped ("350+", "12 yrs", "94%", "48h", plus the dashboard KPIs 48,210 / 1,284 / 4.2 / 612).
- **Fix:** both label rules now apply only to the direct label (`.stat>span`, `.kpi>span`), and `.stat b span` inherits the number's size.
- **Validation:** every count-up on the homepage now matches its parent size (64px, 64px and 43.5px at 1280px wide; 40px at 390px wide).

## Batch 18 · 2026-11-24 · AEO and GEO, week 1 (plan in 05-AEO-GEO-PLAN.md)

**7-day rule:** every target page was edited on 23 Nov, so only titles, meta and FAQs changed today. Content blocks are scheduled for 1 Dec (listed in 05).

| Change | Page | Before → after |
|---|---|---|
| FAQ "What is the best SEO company for small businesses in the USA?" | / (FAQPage schema) | 7 → 8 FAQs |
| FAQs "How much does SEO cost?", "How much do SEO companies charge?", "What is included in each SEO plan?" (real plan prices and published market ranges only) | /pricing | 5 → 8 FAQs |
| Cost FAQ now states real prices ($1,000 to $2,500 market range; our $1,500 and $3,500 plans) | /services/small-business-seo, /services/local-seo | FAQ text updated |
| FAQs "first 90 days" and "contractor SEO checklist" | /industries/contractor-seo | 6 → 8 FAQs |
| FAQs "plumber SEO checklist" and "best SEO company for plumbers" | /industries/plumber-seo | 5 → 7 FAQs |
| FAQs on local SEO timing and new websites | /blog/how-long-does-seo-take | 3 → 5 FAQs |
| FAQs on plumber SEO cost and the first fix | /blog/plumber-seo-checklist | 3 → 5 FAQs |
| One brand sentence (154 characters) | site meta, Organization schema, llms.txt, RSS, manifest | replaced the old description |
| llms.txt: published results line, /results link, pricing summary and a "Common questions" map to the answering pages | /llms.txt | added |
| IndexNow key file | /4fd23f9947164d549d3eecb6147d4e4d.txt | new |

**Validation:**
- Build OK. Crawl: 0 problems. Keyword map: 0 duplicates, 0 overlaps.
- Each changed page has:
  - 1 H1, a title under 60 and a description of 155 or under
  - FAQPage JSON-LD identical to the visible Q&A
  - no overflow at 390px
- No em dashes.

**IndexNow:** the first submission created the key. Bing returned "no key file" because the file isn't live yet. Resubmit after the Hostinger deploy.

**IndexNow update (24 Nov, after deploy):** the key file is live on www.bestseocompany.us. Submitted 9 URLs: /, /pricing, /services/small-business-seo, /services/local-seo, /industries/contractor-seo, /industries/plumber-seo, /blog/how-long-does-seo-take, /blog/plumber-seo-checklist and /llms.txt. Status: submitted (Bing and the other IndexNow engines verify the key file first).

## Batch 19 · 2026-11-25 · Locations hub + Texas and California (City Plan, week 2)

**Why now:** every week 1 row of the 25 Nov page map is blocked by the 7-day rule (until 30 Nov or 1 Dec) or needs the owner. The owner approved starting the week 2 city pages instead. 3 new pages this run, the maximum per run.

| URL | Action | Words | Unique vs siblings | Checks |
|---|---|---|---|---|
| /locations | New hub ("seo services near me", "seo agency near me", "local seo company near me") | 764 | n/a (hub) | 200, self canonical, 1 H1, title 59, description 157, JSON-LD BreadcrumbList + Service + FAQPage, FAQ schema matches visible text, 0 em dashes, no overflow at 390px |
| /locations/texas | New state page ("seo company texas") | 1,240 | 71.6% | same checks pass, 5 sourced facts, title 39, description 152 |
| /locations/california | New state page ("seo company california") | 1,195 | 70.7% | same checks pass, 5 sourced facts, title 44, description 154 |
| /sitemap-locations.xml | New: hub + state pages | | | listed in robots.txt; Hostinger .htaccess serves it as application/xml |
| /sitemap.xml | +3 location URLs | | | crawl of 110 URLs: 0 problems |
| Footer (all pages) | Company column: + "SEO in Texas", "SEO in California", "All locations" | | | link only, no page rewrite |
| /llms.txt | + Locations section | | | |

**Sources used on the pages:**
- SBA Office of Advocacy, 2025 Small Business Profiles for Texas and California (number of small businesses, employees, sector counts, net job growth)
- U.S. Census Bureau QuickFacts (July 1, 2024 population)

**No local offices, clients or reviews are claimed.** The results section uses the national Search Console reports and is labeled "not [state]-specific".

## Batch 20 · 2026-11-25 · 10 case study pages from the Search Console reports (owner request)

| Change | Detail |
|---|---|
| New: /results/{slug} × 10 | education-website-6-months, education-platform-28-days, education-website-3-months, publisher-network, digital-agency-france, saas-analytics-blog, home-services-company, seo-consultant-site, ecommerce-store, b2b-saas-tool |
| Page content | Each page has: 4 KPI tiles; the full report screenshot; an answer block; 3 to 4 notes on what the report shows; how to read the metrics; what we can share; related services; 3 more case studies; lead form |
| Honesty rules | Only the figures in each screenshot, simple math labeled "about" (such as clicks per day) and trends visible in the chart. No client names and no invented work. An optional `approach` field (lib/case-studies.ts) renders a "What was done" section only once the owner or partner agency confirms details |
| Schema | BreadcrumbList + Article |
| /results and homepage | Each result row links "Read the case study"; the button reads "See all 10 case studies" |
| Header, Company dropdown | sm → md panel: Company column (About, Locations, Contact, Free SEO audit) + "Case studies" column (5 case studies with clicks) + bottom strip "All 10 case studies" |
| sitemap.xml, llms.txt | 10 case study URLs added |

**Validation:**
- All 10 pages: 200, self canonical, 1 H1, unique titles of 40 to 55 characters, descriptions of 128 to 160, valid JSON-LD, 0 em dashes, no overflow at 390px, the report image loads.
- About 460 to 515 words each.
- The dropdown fits on screen at 1366px.
- Crawl: 0 problems.

## Batch 21 · 2026-11-25 · Locations dropdown in the header (owner request)

- **New top-level "Locations" dropdown** (between Resources and Pricing): All locations, SEO in Texas and SEO in California, each with a pin icon and its small business count. The bottom strip reads "More states and cities coming soon" with an "Ask about your area" link. It lists new location pages automatically from `data/locations.ts`.
- **Company dropdown:** Results moved back into the Locations slot (Locations now has its own menu). The Case studies column is unchanged.
- **7 menu items on smaller desktops:** labels never wrap, and spacing tightens from 1060px to 1279px. Checked at 1060, 1180 and 1366px: one line, no overlap with the logo or the Free audit button, no horizontal scroll, and the dropdown stays on screen.
- **Mobile menu:** gets the Locations section automatically.

## Batch 22 · 2026-11-26 · Two-day SEO, AEO and GEO sprint

**7-day rule:** pages edited on or after 19 Nov only got title, meta and FAQ changes. Full content work went only to pages last edited on or before 18 Nov: About, Contact, Free SEO audit, the tool pages, guides and blog hubs, and the structured data component.

### Metadata and slugs (all 122 URLs audited with the new `scripts/seo-audit.mjs`)
| Page | Before | After |
|---|---|---|
| / | Best SEO Company in the USA \| First Results in 90 Days | Best SEO Company for Small Businesses in the USA (plan's "best seo company" + small business target, brand not repeated) |
| /guides | 64 characters | SEO Guides: Straight Answers \| Best SEO Company (47) |
| /blog | 64 characters | SEO Blog: Practical Tactics \| Best SEO Company (46) |
| /about | About Best SEO Company \| Best SEO Company (brand twice) | About Us: A US-Based SEO Agency \| Best SEO Company |
| /contact | Contact Us \| Best SEO Company (29) | Contact an SEO Strategist \| Best SEO Company |
| /results | SEO Results: Real Google Search Console Reports | SEO Case Studies: Real Search Console Results, with a new description |
| /site-map | Sitemap \| Best SEO Company | HTML Sitemap: Every Page \| Best SEO Company, with a new description and BreadcrumbList schema |
| /services/small-business-seo | "\| Bestseocompany.us" | "\| Best SEO Company" (consistent brand) |
| /services: technical-seo, link-building, google-business-profile-seo | no brand or no "Services" | brand or "Services" added |
| 16 industry pages (gym, saas, carpet cleaning, fence, pool, yoga, plastic surgeon, car dealer, yacht, private jet, med spa, locksmith, hair salon, pest control, real estate, car accident lawyer) | generic ("Gym SEO Services") | keyword + benefit ("Gym SEO: Get More Members From Google") |

Slugs: all lowercase and hyphenated, no trailing slashes or double hyphens, none over 60 characters. No changes needed.

### Technical
- **Sitemap lastmod:** each URL's date now comes from the git history of its own source files (`lib/lastmod.ts`). Before, every page carried 18 Nov.
- **Organization + WebSite schema:** now in the root layout, so it is on every page (before, homepage only).
  - The Organization schema adds `alternateName`, the brand description and a `hasOfferCatalog` of all 15 services.
  - The homepage keeps its FAQPage.
- **HTML sitemap:** added the Locations and Case studies sections, which were missing, plus breadcrumb schema.
- **Article links:** text now supports external source links (open in a new tab, `noopener`).
- **New audit script:** `scripts/seo-audit.mjs` checks title and description length, duplicates, H1, canonical, og:url, OG and Twitter tags, JSON-LD, img alt, noindex, slug format, em dashes and broken internal links.

### AEO and GEO content
- **/about:** answer block "Who is Best SEO Company?" (entity definition using the brand sentence).
  - Key facts: + pricing, + published results.
  - 5 company FAQs with FAQPage schema.
- **/free-seo-audit:** answer block "What is a free SEO audit?", plus 3 FAQs (what is an SEO audit, how often, audit vs tool); 7 in total.
- **5 tool pages:** an answer block under each tool and 1 FAQ each. Claims checked against the audit tool's real checks.
- **New article: /blog/how-to-rank-in-google-map-pack.**
  - 1,036 words.
  - Built on Google's documented local ranking factors (relevance, distance, prominence), with a source link.
  - Links to local SEO, Google Business Profile, plumbers, electricians, dentists and three related posts.
- **New article: /blog/dental-seo-checklist.**
  - 779 words, 18 checks.
  - Patient-privacy note on review replies.
  - Links to dental SEO, local SEO, the map pack post and the audit tool.

### Validation
- Build OK. Audit of 122 URLs: 0 issues, 0 broken internal links.
- Keyword map: 0 duplicate primaries, 0 overlaps.
- Throttled mobile (4× CPU, slow 4G): LCP 0.29 to 1.67 s and CLS 0 on all changed templates. FAQ schema matches the visible text.

## Batch 23: landing page answers, daily blog system, GEO kit (29 November 2026)

The 7-day waiting rule is dropped at the owner's request; changes ship once checks pass.

### Landing pages (AEO and GEO)
- **New `AnswerFacts` block** (`components/pages/AnswerFacts.tsx`): a question H2, a direct 70 to 87 word answer, an "Updated" date and a Key facts panel (who it is for, price, timeline or deliverables, contract, where, proof).
- **All 50 industry pages:** answer block "What is SEO for {audience}?" plus key facts and links to the matching checklist posts (plumber, dental, contractor, electrician, home services).
- **All 15 service pages:** a hand-written answer for each service (71 to 86 words) that no longer repeats the "explained" copy, plus key facts. Local SEO gained a "How much does local SEO cost?" section.
- **Homepage:** answer block "What is the best SEO company for small businesses?" and a "How we compare" table (Best SEO Company vs typical agency vs DIY).
- **Pricing:** a Price row in the comparison table, an answer block "How much does SEO cost?", a cost-by-business-size table sourced from the SEO cost guide, and 8 FAQs.
- **Retitles:** AEO and GEO service pages now target "what is answer/generative engine optimization"; roofing now targets "roofing seo guide" with a partner link to roofingsystems.co.
- **Navigation:** roofing replaced with HVAC in the footer and Landscapers added to the Industries menu.

### Daily blog system
- `lib/pages/blog.ts` now holds `allBlogPosts`. Only posts dated today or earlier (US Eastern) are built, listed, put in the sitemap or linked. Future posts stay hidden until their date.
- 7 posts written and scheduled, 29 Nov to 5 Dec: how to choose an SEO company, HVAC checklist, med spa checklist, home services tips, law firm local SEO, restaurant checklist, real estate tips. Each has an answer block, takeaways, 3 FAQs and 3 or more internal links.
- `docs/recovery/07-DAILY-BLOG-PLAN.md`: the daily publish and indexing routine (build, IndexNow, GSC Request indexing for 10 URLs a day), the post template and a 30-day calendar to 28 Dec.
- `docs/recovery/08-GEO-KIT.md`: brand copy (one sentence plus short and long descriptions), a profile checklist (Bing Webmaster Tools, GBP, LinkedIn, Clutch, GoodFirms, UpCity, DesignRush, Sortlist, Crunchbase, Trustpilot, BBB) and a weekly 10-prompt AI visibility tracker. Baseline: 0 of 10.

### Validation
- Build OK. Audit of 123 URLs: 0 issues.
- Keyword map (including scheduled posts): 0 duplicate primaries, 0 overlaps.
- Scheduled gating checked: today's post returns 200 and tomorrow's returns 404.
- Mobile (390 px) and desktop: no horizontal overflow on the home, service or pricing answer blocks.

## Batch 24: page standard upgrades, 6 new pages, honesty fixes (30 November 2026)

Rules for this run: 7-day rule back in force. Guides (last changed 23 Nov) were eligible. Industry, service, tool, pricing and home pages were changed on 26 to 29 Nov but never deployed, so this release ships those changes once; only link additions and bug fixes were made to them today.

### Fixes (bugs and rule breaks)
- Removed the homepage testimonials section. Before: 5 sample quotes credited to "Client name" with a visible "Sample quotes" note. After: section removed until real reviews are supplied.
- Replaced sample figures on the homepage with published facts:
  - Hero stickers: before "+212% traffic", "4,800+ page-one keywords", "Top 3". After: "200+ websites optimized", "26.9% client CTR in 28 days", "10 Search Console case studies".
  - Stats row: before "350+ businesses, 12 yrs since 2014, 94% retention". After: "200+ websites, 10 case studies, 40-point audit, 48h turnaround".
  - Dashboard: before sample KPIs (48,210 clicks, 1,284 leads). After: the education website report (42,100 clicks, 240,000 impressions, 17.6% CTR, position 7.5, Apr to Oct 2026), linked to its case study.
  - Before "4,800+ pages ranked" and a sample lead-source split. After: "200+ websites optimized" and a list of the channels we optimize for, with no percentages.
  - Floating section: before "+212% traffic", "4.9 / 612 Google reviews" and an unsourced "97%" statistic. After: "26.9% CTR", "Your reviews on Google Maps" and "Most people search online...".
- Removed the RankEmpire links from the AEO and GEO service pages (cross-family rule) and replaced them with internal guide links.
- Removed the Roofing Systems partner link from the roofing page (sister-site links need approval).
- Replaced every en and em dash in rendered copy (hours, process timeline, pricing table, audit tool messages).
- Shortened 12 meta descriptions to 155 characters or fewer.
- Added width and height to the 9 proof-loop images.
- Fixed a hydration mismatch in the snippet preview tool.

### Wrong page ranking
- "seo consulting services" was ranking on /services. Added a link from /services to /services/seo-consultant with that anchor, plus an "ecommerce SEO services" link to /services/ecommerce-seo.
- "free seo ranking tool" was ranking on /tools/free-seo-tools. Added a link from the hub to /tools/seo-rank-checker with that anchor.
- Link building guide: added "link building services" link to /services/link-building at the top.

### Guides upgraded to the page standard (6)
track-seo-rankings, best-seo-tools, what-is-link-building, best-seo-strategy, what-is-seo, seo-cost.
- Changes on each guide:
  - keyword-first titles where needed
  - new descriptions
  - a "Who this guide is for" section
  - numbered steps
  - a comparison section
  - published pricing
  - a dated, sourced case study result
  - 6 FAQs of 40 to 80 words
  - a real updated date in the page and in schema
  - a call to action under the short answer
- best-seo-strategy H1 changed from "What is the best strategy for SEO?" to "What is the best SEO strategy?" to contain the exact keyword.

### New pages (6)
- /tools/seo-roi-calculator (seo roi calculator): working calculator, formula, worked example, how to improve the number.
- /tools/serp-snippet-preview (serp snippet preview tool): live Google snippet preview with character and pixel checks.
- /guides/seo-vs-ppc (seo vs ppc): comparison, when to use each, how to combine them.
- /guides/in-house-seo-vs-agency (in house seo vs agency): comparison, decision test, hybrid model.
- /industries/therapist-seo (seo for therapists): who it is for, 5 steps, website vs directories, pricing.
- /industries/moving-company-seo (moving company seo): who it is for, 5 steps, SEO vs lead marketplaces, pricing and proof.

### Templates
- Guides: per-guide published and updated dates, audit call to action above the fold.
- Industry pages: optional custom answer, extra sections with steps and tables, WebPage schema with dateModified.
- Tools: calculator mode, updated date, calls to action.
- FAQs render links in the page and plain text in schema.
- llms.txt: new pages and questions. llms-full.txt: adds tool pages and new industry sections; link markup converted to plain absolute URLs.
- Scheduled checklist posts are linked from their industry pages automatically once published.

### Validation
- Build OK. Strict crawl of 130 sitemap URLs found 0 issues:
  - titles 60 or fewer, descriptions 155 or fewer, no duplicates
  - one H1 per page, self canonicals, valid JSON-LD
  - no dash characters, OG and Twitter tags on every page
  - image alt text and sizes set
- Every new and upgraded page has 5 or more contextual internal links in.
- Keyword map: 113 pages, 0 duplicate primaries, 0 overlaps.
- Mobile (390 px) and desktop: no overflow, no page errors.

## 3 Dec 2026: contact dock

- Added a floating contact button on every page with three options: WhatsApp, Email us (opens an email to hello@bestseocompany.us) and Send a message (a quick form in a popup).
- The popup form uses the same form handler as the contact page, so every message is emailed to hello@bestseocompany.us.
- The WhatsApp option and a WhatsApp line on /contact stay hidden until the owner supplies the number (one setting: `site.whatsapp` in `lib/content.ts`).
- Lead email subject separator changed from a dash to "|".
- 4 Dec 2026: WhatsApp number supplied by the owner and switched on (floating contact menu and /contact).

## 4 Dec 2026: agent readiness

- MCP Server Card published at /.well-known/mcp/server-card.json, pointing at a new read-only MCP server at /mcp (tools: get_business_info, search_pages, get_page). Runs as api/mcp.php on Hostinger.
- Organization schema now typed as Organization plus ProfessionalService, so agents find an Organization node.
- robots.txt now carries a Content-Signal line: search=yes, ai-input=yes, ai-train=yes (matches the existing policy of allowing AI crawlers).
- Every page has a Markdown copy. Requests with "Accept: text/markdown" get Markdown, others get HTML (Vary: Accept). Each page also links its Markdown copy in the head.
- Homepage sends an RFC 8288 Link header pointing at the Markdown copy, llms.txt, llms-full.txt, the MCP card and the sitemap. Other pages link llms.txt and the MCP card.
- llms.txt contact line now lists email, WhatsApp and the contact form.
- Not done: sameAs. No real social or directory profiles exist yet; add them to site.sameAs once they are live.

## 6 Dec 2026: official profiles linked

- Facebook, LinkedIn and YouTube profiles supplied by the owner added to Organization schema `sameAs`, to the footer (profile buttons on every page) and to llms.txt.
- GEO kit profile table updated.

## 6 Dec 2026: full-site audit with the claude-seo toolkit

Ran the claude-seo audit scripts (crawler, on-page checks, content quality, agent readiness) against the built site.
- Crawl: 136 pages, all 200, 0 duplicate titles/descriptions/H1s, 0 broken links, 0 orphans, 0 redirect chains.
- On-page: 0 invalid JSON-LD, 0 images missing alt or dimensions. Lazy-loaded first images on /, /results and location pages are all below the fold on desktop and mobile (correct as is).
- Content quality: average 80.6/100, 0 filler or AI-pattern matches.
- Agent readiness: all P0 and P1 checks pass.
Fixes shipped:
- llms.txt "Common questions" rewritten as proper Markdown links (Lighthouse llms.txt format warning).
- Blog posts now link the three newest other posts under "Read next", so each new post gets links from every article on publish day (newest posts had only 2 to 3 links in).
- Declarative WebMCP annotations (toolname, tooldescription) on the contact, free audit, report and newsletter forms.
Queued (7-day rule): /contact is under 200 words; add a "what happens next" section and FAQs on or after 11 Dec.

## 7 Dec 2026: four new case studies from seven Search Console reports

Source: seven Google Search Console screenshots of client sites, supplied by the owner. They cover four sites; screenshots of the same site were matched by their chart lines. Update the same day: the owner confirmed all seven are client case studies, so the 189K report is labeled as a client website (it was first labeled as our own site).

| New URL | Reports |
|---|---|
| /results/client-website-28-days-15-percent-ctr | 4.86K clicks, 28 days; plus 1.17K clicks, 7 days (same site) |
| /results/client-website-impressions-growth | 40.2K impressions, 3 months; plus 41.7K, 9 Aug to 4 Dec (same site) |
| /results/client-website-159k-impressions | 159K impressions, 28 days |
| /results/client-website-189k-impressions-28-days | 189K impressions, 28 days; plus 11.9K, 24 hours (same site) |

- The case study page can now show more than one report for the same site.
- /results now opens with an index of all 14 case studies, above the 17 reports.
- Counts are now computed, not hard-coded: home answer, about page, mega menu and the /results description.
- The new screenshots carry the same watermark as the existing ones. One overlay thumbnail was cropped out of the 24-hour screenshot.
- Industries are not named for the new client sites, because the screenshots do not show them. They are labeled "Client website".
- Checks: build passes. Crawl: 140 pages, all 200, 0 broken links, 0 orphans. JSON-LD is valid. No overflow at 390px or 1366px.

## 8 Dec 2026: international pages, phase 1

Owner request: country and city pages for international markets, with the US kept as the primary market. Plan and rules: `docs/recovery/09-INTERNATIONAL-PLAN.md`.

| New URL | Main keyword |
|---|---|
| /international | global seo company |
| /uk, /uk/london | seo company uk, seo company london |
| /australia, /australia/sydney | seo company australia, seo company sydney |
| /canada, /canada/toronto | seo company canada, seo company toronto |
| /germany, /germany/berlin | seo company germany, seo company berlin |
| /uae | seo company uae |

- **Facts:** every figure links to an official source checked on 8 Dec 2026. Sources: UK Government and ONS; ABS and ASBFEO; ISED, Statistics Canada and the City of Toronto; Destatis and Amt fuer Statistik Berlin-Brandenburg; World Bank; Statcounter.
- **Claims:** no offices or local teams claimed. Prices are in US dollars. Service schema with areaServed.
- **Links:** mega menu Locations now has a United States column and an International column. The footer Company column links /international. All new pages are in llms.txt and both sitemaps.
- **Uniqueness checker:** `npm run seo:uniq` now checks US and international pages together, and all 11 pass. The two US state pages also still pass, at 62.4% and 61.0%.
- **Network:** the environment's network allowlist gained the official statistics hosts needed for this research, approved by the owner.
- **Checks:** the build passes. Crawl: 150 pages, all 200, 0 broken links, 0 orphans. JSON-LD is valid. No overflow at 390px or 1366px.
- **Not built:** Dubai, because no verified Dubai figures were available.

## 9 Dec 2026: SEO fix plan (owner PDF, 9 Dec)

| Page | Change |
|---|---|
| / (home) | H1 is now real words: "Rank #1 with Best SEO Company." The typing effect uses one clip per word instead of one tag per letter, so search engines and screen readers read normal words. Title, logo label and Organization schema already used the normal spelling. |
| /services/local-seo | Title "Local SEO Services for Small Businesses \| Best SEO Company", main keyword "local seo services", new meta and H1. New sections: packages and prices (from the published plans), local SEO checklist, local SEO by industry (HVAC, plumber, dental, med spa, home services), and what the free 40-point audit covers. FAQs rewritten to the brief's four questions, 40 to 60 words each. Service schema now has Offers; FAQPage matches the visible FAQs. |
| /services/google-business-profile-seo | Title "Google Business Profile Optimization Service \| Best SEO", main keyword "google business profile optimization service", new meta. |
| /pricing | Title "Affordable SEO Services and Pricing: From $1,500 a Month", main keyword "affordable seo services" (moved from /services/small-business-seo, so no two pages share it). "SEO packages" stays with /services/seo-packages. Cost table now links local SEO services, Google Business Profile optimization and ecommerce SEO services. |
| /services/small-business-seo | Cost note links /pricing ("affordable SEO services"), /services/local-seo and the GBP page. |
| Home hero and stats | Case study count corrected from 10 to 14. |
| All service pages | Service schema lists the Starter and Growth monthly Offers. |

- **Internal links:** every money page in the plan has at least 8 linking pages; local SEO 85, pricing 108, GBP 18, ecommerce 8, HVAC 11, home services 23, plumber 13, dental 10, med spa 11.
- **/industries:** already links all 52 industry pages with a one-line summary each.
- **404s:** every page Google Search Console reports for the last 3 months returns 200. No 301 was needed.
- **Sitemap:** every URL returns 200 and none is noindex.
- **Left out (no verified data):** the map pack before/after case study for /services/local-seo.
- **Waiting on owner:** noindex for industry pages without proof, disavow, paid links, directory profiles, and the keywordkrusher subdomain returning 502.
- **Checks:** build passes. Crawl: 150 pages, all 200, 0 broken links, 0 orphans. All 11 location uniqueness checks pass.

## 10 Dec 2026: new contact email and footer message form (owner request)

- Contact email is now info@bestseocompany.us everywhere: footer, contact page, contact dock, About page, Organization schema, llms.txt, the MCP server card, policy pages and form error messages.
- Form submissions (contact, free audit, reports, newsletter) are now emailed to info@bestseocompany.us.
- Footer: new "Send us a message" form on every page, next to the email address. It uses the same contact form and handler as /contact.
- Owner action: create the info@bestseocompany.us mailbox in Hostinger Emails (noreply@ stays the sender). If the live server keeps its own config, set LEAD_EMAIL to info@bestseocompany.us in public_html/api/config.php.
- Checks: build passes, no layout overflow at 390px or 1440px.

## 10 Dec 2026: Google Analytics 4 switched on (owner request)

- GA4 measurement ID G-1C5NFTENX8 (property 568942912) is now built into every page. Before this, the tag only loaded when the ID was set as a build setting, so the Hostinger builds sent no analytics.
- The existing events keep working: generate_lead on every form (contact, footer form, free audit, reports, newsletter) and contact_click for WhatsApp, email and the message button.
- Owner action: in GA4, mark generate_lead as a key event so form leads count as conversions.

## 11 Dec 2026: best SEO tool guide rebuilt (owner request)
- Page: /guides/best-seo-tools (main keyword "best seo tool"). Edited on the owner's request, inside the 7-day window.
- Why: Search Console, 11 Nov to 8 Dec, shows 158,303 impressions at average position 9.6 for "best seo tool" and 0 clicks. The old title and snippet did not match list intent.
- Title: "Best SEO Tool: Free and Paid Picks by Use Case" to "Best SEO Tool in 2026: 12 Free and Paid Tools Compared".
- Description rewritten (142 characters). H1 now "What is the best SEO tool in 2026?".
- New hero: picks panel (6 picks linking to their sections), stats strip (12 tools, 8 free, 9 jobs), second call to action to the free SEO audit tool. Built as an optional `hero` on the guide template so other guides can use it.
- New content: "12 best SEO tools at a glance" table and a numbered section for each tool with best for, cost and watch out. Results section from the 28-day and education website case studies. 8 FAQs (added beginners and ranking tool questions). Plain-text tool URL turned into links.
- Checks: build passes, 0 dashes, all anchors and internal links return 200, no horizontal scroll at 390px.

## 11 Dec 2026: images and lead blocks on every guide and blog post (owner request)
- All 15 guides and 19 blog posts now carry two lead blocks:
  - Mid-article "Rather have us do this for you?": three relevant services picked from the article topic, a free consultation button, pricing link and a real Search Console proof image from the 28-day case study.
  - End of article "Talk to an SEO strategist": the site contact form (sends the same generate_lead event), email link and three plain facts (free 40-point audit on request, prices from $1,500, monthly report).
- Tool logos next to any heading that names a tool. Real marks from the Simple Icons set for Search Console, Google Analytics, PageSpeed Insights, Lighthouse, Keyword Planner (Google Ads), Google, Semrush, Perplexity and Yoast. Neutral monograms for Bing Webmaster Tools, Screaming Frog, Ahrefs, Moz and our own tools (no published icon).
- Real screenshots only, no generated images:
  - best-seo-tools: Search Console report (case study 14), our SEO audit tool run on www.gov.uk, our SERP snippet preview checking the guide's own title and description.
  - track-seo-rankings: Search Console Performance report (case study 01). Updated date set to 11 Dec.
- best-seo-tools meta description shortened to 130 characters after our snippet tool showed the previous one at about 934 px, over the 920 px limit.
- Bug fix: the audit tool API returned "30–60" and "120–160" with en dashes; now "30 to 60" and "120 to 160".
- Checks: build passes, crawl 150 pages all 200, 0 broken links, 0 dashes, no horizontal scroll at 390 px.

## 15 Dec 2026: contact page, best SEO tool links, four new city pages (owner request: "we need clients")
- **/contact:** new "What happens after you send a message" steps (message, strategist reads it, free 40-point audit usually within 48 hours, you decide), a proof block with the 28-day Search Console report and published pricing, and six visible FAQs with FAQPage schema that matches the visible text word for word. "Where we work" now links /international. Every fact already appears elsewhere on the site (48-hour audit, $1,500 and $3,500 plans, 90-day start then month to month).
- **Internal links to /guides/best-seo-tools:** one contextual sentence each on /tools/free-seo-tools, /tools/seo-audit-tool, /tools/website-traffic-checker and /tools/seo-rank-checker (anchors "best SEO tool", "best SEO tool comparison", "best SEO tools", "best SEO tool guide"). These pages were last changed on 30 Nov, outside the 7-day window.
- **New pages:** /uk/manchester, /uk/birmingham, /australia/melbourne, /australia/brisbane. Facts from ONS and ABS files opened on 15 Dec 2026. No offices, clients or reviews claimed; prices in US dollars. Each uses a Search Console report not shown on any other page in the same country. They appear on their country hubs, /international, both sitemaps and llms.txt automatically.
- **Bug fix:** links inside guide figure captions displayed as separate lines (`.g-fig a{display:block}`); caption links are now inline.
- **Checks:** build passes. Uniqueness check passes on every US and international location page (new pages 69.5% to 71.9%; London 60.7%, Sydney 60.2% after rewording overlaps on the new pages). Crawl: 155 pages, 0 broken links, 0 orphans. JSON-LD valid. 0 dashes. No horizontal scroll at 390px.

## 16 Dec 2026: lead safety, free audit page, indexing push (owner request: "no leads")
- **Diagnosis (Search Console, 16 Nov to 13 Dec):** 28 clicks in 28 days. Homepage average position 22.6; ten buying searches sit at positions 5 to 11. URL Inspection: /pricing, /free-seo-audit, /services/small-business-seo and /services/seo-consultant are "Discovered, currently not indexed"; /results, /industries and /services/google-business-profile-seo are "unknown to Google". All are in the sitemap and linked from the homepage, so the cause is low crawl demand (new site, very few external links).
- **Lead backup:** `LEAD_LOG_FILE` in hostinger/api/config.php is now on (public_html/../leads.csv). Every lead is saved even if the email to info@ bounces. Tested with PHP: the test lead was written and the API returned ok.
- **/free-seo-audit:** 560 to 829 words. New sections: how the free audit works (3 steps), who it is for (4 cards linking local, small business, ecommerce and technical SEO), Search Console proof image and "After the audit" with published pricing. All facts already on the site. Last changed 30 Nov.
- **Homepage:** one sentence under the comparison table links small business SEO, Google Business Profile optimization and SEO consultant (none had an in-body homepage link). Last changed 10 Dec.
- **IndexNow:** 8 live URLs submitted (pricing, free audit, results, industries, contact and the three service pages).
- **Plan:** docs/plans/SEO-and-Lead-Plan-bestseocompany-us-2026-12-16.pdf (90 days).
- **Checks:** build passes, 0 dashes.

## 16 Dec 2026: floating WhatsApp, call and email buttons (owner request)
- **Contact dock:** the single "Contact us" toggle is replaced by four always-visible round buttons on every page, bottom right: WhatsApp (wa.me/918287782334), Call (tel:+918287782334, the same number, owner confirmed), Email (info@bestseocompany.us) and Send a message (the existing popup form). Desktop shows a label on hover; on phones the stack sits above the sticky CTA bar.
- `site.phone` added to lib/content.ts. GA4 `contact_click` events kept, with a new method value "phone".
- **Checks:** build passes, checked at 390px and 1440px, no overlap with the sticky CTA.

## 16 Dec 2026: Middle East and India country pages (owner request: "work on middle east ... and india cities")
- **New pages:** /saudi-arabia, /qatar, /kuwait, /oman, /bahrain, /india. Each has an answer block, 3 or 4 sourced facts (World Bank population, internet use and new business registrations; Statcounter Google share, November 2026), 3 matched industries, 4 search notes, 4 services, 10 target areas, one Search Console case study and 5 FAQs. No offices, clients or reviews claimed; prices in US dollars only. They appear in the menu, /international, both sitemaps and llms.txt.
- **/international:** hero, meta description, FAQ and answer text now list the new countries; badge codes added. llms.txt country list updated.
- **Held:** 10 city pages (Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Mumbai, Delhi, Bengaluru, Hyderabad, Chennai). Their official statistics sites are blocked from this workspace, so no city figure could be verified. Nothing was published with unverified numbers.
- **Checks:** build passes. Uniqueness check passes on all 21 location pages (new pages 65.7% to 68.9%; Australia, Sydney and Germany kept above 60% by giving the new pages different case studies and wording). Titles 35 to 43 characters, descriptions 150 to 160, 0 dashes, no horizontal scroll at 390px.

## 16 Dec 2026: fixes from the SEO audit (owner request: "fix all")
- **Correction to the audit:** a real throttled Chromium run (4x CPU, 1.6 Mbps) measured mobile LCP at 1.1 to 1.7 s on /, /pricing, /services/local-seo and /industries/dental-seo, and 1.9 s on desktop home. The headline is visible at first paint; the lab test's simulated 2.9 to 3.5 s overstated it. No headline change was needed.
- **robots.txt:** removed the non-standard Host line; the content signal is kept as a comment, so the file has only standard directives. AI and search crawlers stay allowed.
- **Sitemaps:** location and international URLs are now listed only in sitemap-locations.xml (sitemap.xml 136 URLs, sitemap-locations.xml 23, no duplicates).
- **/tools redirect:** the menu and tool breadcrumbs link straight to /tools/free-seo-tools; no page links to /tools any more.
- **Industry pages:** the generic month-by-month timeline and the repeated service blurbs are removed from industry pages (the timeline stays on service pages); the example map grid numbers are drawn by CSS. Unique text per industry page rose from 43 to 44% to 49 to 51%. All lead forms and CTAs are unchanged.
- **Case studies:** the shared "How to read this report" glossary moved to /results (#how-to-read); each case study links to it. Unique text rose from 31.6 to 36% to 35.5 to 41%.
- **Internal links:** new "City pages" list on /international (each city page now has 2 links in); orthodontist SEO linked from plastic surgeon SEO; yacht charter SEO from limousine and hotel SEO; best SEO tools guide links to the homepage ("best SEO company") and to /blog/how-to-choose-an-seo-company.
- **Accessibility:** logo and homepage slider accessible names now include their visible text; statement and process step numbers meet contrast. Lab accessibility and SEO now 100 on / and /pricing.
- **Images:** 700 px copies of the four 1,400 px guide figures, served to phones with srcset.
- **Checks:** build passes, crawl 159 pages all 200, 0 JSON-LD errors, one H1 per page, no horizontal scroll at 390 px and 1440 px, 0 dashes.

## 17 Dec 2026: second round of audit fixes (owner request: "yes fix it")
- **Industry pages:** the answer block, key facts, map example line and mid-page audit points are now built from each page's own searches and playbook (first three steps, four target searches, its local search query). No new claims. Unique text per industry page: 53.5 to 55% (was 43 to 44% before the audit).
- **Case studies:** new "How this report compares" table: click-through rate, average position and clicks ranked against the other 16 published Search Console reports, impressions per click (simple math, stated as such) and links to the two reports with the closest click-through rate. Repeated disclosure text shortened (the hero keeps the full disclosure). Unique text: 37% and up (was 31.6 to 36%); 512 to 638 words each.
- **Homepage (near-win searches):** new visible FAQ "How do you compare the best SEO agencies in the US?" (FAQ schema built from the same text). Targets "best seo agencies in the us" (position 5.2), "best seo companies in the united states" (9.3) and "best seo companies ranking" (9.5).
- **Consistency fix:** the homepage FAQ, the US agency section and the services FAQ said we work only in US search markets, which contradicted the 13 international country pages. They now say the US is our home market and name the other countries.
- **Checks:** build passes, crawl 159 pages all 200, 0 JSON-LD errors, one H1 per page, sitemaps 159 unique URLs, no horizontal scroll at 390 px, 0 dashes.
- **17 Dec, after the owner's deploy:** IndexNow accepted 84 URLs: home, /services, /results and the 14 case studies, all 52 industry pages, the 7 tool pages, /guides/best-seo-tools, /international and the six new country pages.

## 17 Dec 2026: hreflang and Search Console query matching (owner request: full SEO engineering pass)
- **hreflang:** country and city pages now declare their own market (en-GB, en-AU, en-DE, en-CA, en-AE, en-SA, en-QA, en-KW, en-OM, en-BH, en-IN) with a matching og:locale. Before, all 159 pages said en-US with x-default, which told Google the UK, Australia and Gulf pages were US pages. US pages keep en-US plus x-default.
- **Titles matched to the searches Google already shows them for (Google Search Console, 17 Nov to 14 Dec):**
  - /services: "Professional SEO Services in the US | Best SEO Company" ("search engine optimization services" 1,061 impressions, "professional seo services" 823).
  - /services/seo-packages: "Monthly SEO Packages: What Each Plan Includes" ("monthly seo services" 385, "monthly seo packages" 115).
  - /services/ecommerce-seo: "Ecommerce SEO Services for Online Stores | Best SEO Company" ("ecommerce seo services" 1,413).
  - /services/seo-consultant: "SEO Consulting Services: Hire an SEO Consultant" ("seo consulting services" 902, "seo consulting" 441). These searches were landing on /services at positions 82 to 96.
- **Internal link:** /services links "monthly SEO packages" to /services/seo-packages, so the hub stops competing with it.
- **Homepage intro:** now opens "Best SEO Company is an SEO company in the USA..." ("seo companies in usa" position 10.7, "seo company usa").
- **Keyword map:** secondary searches added for the five pages above; primaries unchanged and still unique.
- **Checks:** build passes, crawl 159 pages all 200, sitemaps 159 unique URLs, hreflang verified on every country and city page, titles 45 to 59 characters, 0 dashes.
- **18 Dec, after the owner's deploy:** IndexNow accepted 24 URLs: home, /services, /services/seo-packages, /services/ecommerce-seo, /services/seo-consultant, and the 11 country and 8 city pages with new market tags.

## 18 Dec 2026: Florida and 10 US city pages (owner request: "work on more seo pages ... cities page")
- **New pages:** /locations/florida and /locations/new-orleans-la, fort-myers-fl, boca-raton-fl, the-woodlands-tx, boise-id, albuquerque-nm, frisco-tx, plano-tx, grand-rapids-mi, naperville-il. Picked from the 25 Nov page map (Semrush volumes 390 to 720, KD 3 to 25). None of the cities is on the sister site's list.
- **Skipped:** Birmingham, AL ("seo company birmingham" is already the main keyword of /uk/birmingham).
- **Sources (real figures only):** U.S. Census Bureau population estimates, Vintage 2025 (city and county files) and County Business Patterns 2023 (county and state files), downloaded from www2.census.gov. Every fact, growth claim and table cell is taken from those files. Claims that could not be verified were rewritten with the Census number instead.
- **Template changes (all location pages):** new "Business mix in [area], 2023" table (business locations, locations under 20 employees, employees, with the Census source linked); a "City pages in [state]" link list on state pages; a "City pages" list on /locations; compact pricing cards that link to the full plan page (prices unchanged); the site menu lists state pages only. Texas and California now show the business table and their city links.
- **Keyword map:** 13 rows added (Texas and California were missing). Each page has its own "seo company [place]" primary.
- **Checks:** build passes, crawl 170 pages all 200, 0 JSON-LD errors, tech checks clean, titles 39 to 51 characters, descriptions 140 to 157, unique text 61 to 71% on every location page (32 of 32 pass the 800 word and 60% rule), no horizontal scroll at 390 px, 0 dashes.

## 18 Dec 2026: 11 European city pages (owner request: city pages in India, the Middle East and Europe)
- **New pages:** /uk/leeds, /uk/glasgow, /uk/edinburgh, /uk/liverpool, /uk/bristol, /uk/sheffield, /uk/cardiff, /germany/hamburg, /germany/munich, /germany/cologne, /germany/frankfurt. Each is linked from its country page, /international and the location sitemap, and links back to its country.
- **Sources (real figures only):** UK pages use ONS "UK business: activity, size and location 2026" (Tables 1 and 10, counts published rounded to the nearest 5) and ONS mid-2025 population estimates (MYE2, MYE4, MYE5). German pages use Destatis city population at 31 Dec 2024, and Eurostat urb_cpop1, urb_clma (2024 estimates), tour_occ_nin3 (2024 and 2025) and sbs_r_nuts2021 (regional for Munich, Cologne and Frankfurt, and labelled as regional).
- **Template:** international city pages can now show a business table (UK: enterprises by industry group and by size band; Germany: jobs by sector group). Pricing cards on international pages are compact like the US pages, with a link to the full plan page; prices unchanged.
- **Not built:** Indian cities (the census site was unreachable and the other official Indian data hosts are blocked), Gulf cities (official figures still being checked).
- **Checks:** build passes, crawl 181 pages all 200, 0 JSON-LD errors, tech checks clean, en-GB and en-DE hreflang on the new pages, titles 36 to 40 characters, descriptions 149 to 158, unique text at or above 60% on all 43 location pages, no horizontal scroll at 390 px, 0 dashes.

## 18 Dec 2026: service keyword push (owner request: "work on top 10 keywards and make it increase")
- **Data:** Google Search Console, 15 Sep to 15 Dec 2026, queries on /services pages and all queries at position 30 or better.
- **Top 10 service keywords chosen** (impressions, average position, page):
  1. seo services in usa / seo services in us (87, 10.2 to 12.6, home; the only service searches with clicks, 4)
  2. top seo services (49 at 13.4 on home; 180 at 77 on /services)
  3. seo services usa (121 at 26.4 on home; 179 at 72.3 on /services)
  4. best seo services (862 at 59.2, /services)
  5. professional seo services (850 at 74.3, /services; "in usa" 15.8 on home)
  6. search engine optimization services (1,096 at 73.6, /services)
  7. seo services company (446 at 65.6, /services)
  8. ecommerce seo services (1,474 at 82.7, /services/ecommerce-seo)
  9. seo packages / monthly seo services (786 at 88.9 and 393 at 95.7, /services/seo-packages)
  10. seo services (1,849 at 88.0, /services)
- **Changes (made the day after the 17 Dec title changes, at the owner's request; titles and URLs not touched again):**
  - /services: three new sections ("What professional SEO services include" with links to each service, "Which SEO services fit your business?" table with published plan prices, "How to choose an SEO services company" six checks) and three new visible FAQs, mirrored in FAQ schema. 843 to 1,492 words.
  - /services/ecommerce-seo: "SEO services for ecommerce websites: what we fix first" table, ecommerce SEO packages and prices (published plans only), ecommerce SEO checklist. 1,243 to 1,598 words.
  - /services/seo-packages: what monthly SEO services include, how to compare SEO packages table, SEO plans and pricing by business size. 1,281 to 1,558 words.
- **Checks:** build passes, crawl 181 pages all 200, 0 JSON-LD errors, tech checks clean, no horizontal scroll at 390 px, 0 dashes.
- **Note:** positions 60 to 95 on /services pages are mostly an authority gap. Content helps; links from the directory profiles waiting on owner approval are the bigger lever.

## 18 Dec 2026: Abu Dhabi, Riyadh and Jeddah city pages (owner request: Middle East city pages)
- **New pages:** /uae/abu-dhabi, /saudi-arabia/riyadh, /saudi-arabia/jeddah, linked from their country pages and /international.
- **Sources:** Statistics Centre Abu Dhabi (Establishments Statistics 2022, Hotel Statistics December 2025), the UAE Government portal citing Abu Dhabi Census 2024, and GASTAT (2010 census city populations, Register-based Labour Market Statistics Q2 2026, Tourism Establishments Statistics Q2 2026). Emirate-wide and region-wide figures are labelled as such on the page.
- **Not built:** Dubai (Dubai Statistics Center refuses automated requests and no other official source had enough figures), Doha, and all Indian cities (official data hosts unreachable or not allowed).
- **Also:** the UAE country page FAQ "How long does SEO take in the UAE?" was reworded so the page stays above 60% unique text after Abu Dhabi was added (bug-level fix, no new claims).
- **Checks:** build passes, crawl 184 pages all 200, 0 JSON-LD errors, en-AE and en-SA hreflang, unique text at or above 60% on all 46 location pages, no horizontal scroll at 390 px, 0 dashes.
- **18 Dec 2026, after owner deploy:** 36 new or updated pages plus both sitemaps submitted to IndexNow (38 URLs, accepted).

## 18 Dec 2026: eight Indian city pages (owner request: city pages in India)
- **New pages:** /india/delhi, /india/mumbai, /india/bangalore, /india/hyderabad, /india/chennai, /india/pune, /india/kolkata, /india/ahmedabad. Linked from /india, /international, the location sitemap and llms.txt; hreflang en-IN; Service schema with areaServed only.
- **Sources (all on data.gov.in, checked 18 Dec 2026):** Ministry of MSME Udyam registrations by district (total, manufacturing, services; live datasets, labelled as December 2026), Census 2011 city and district populations, state active companies 2018-19 to 2022-23, companies registered in 2024-25, Annual Survey of Industries factories, DPIIT recognised startups, foreign tourist visits 2023, Telangana active companies by sector (30 Nov 2024). State and district figures are labelled on the page.
- **Not used:** Census 2011 urban agglomeration totals (no national table available), Sixth Economic Census establishment counts (no clearly dated dataset), city level literacy and GST registration counts.
- **Template:** city tables can now carry their own second table headings and a second source link (sizesCols, sizesSource, source2); the source links are stacked. Existing pages render the same.
- **Network:** data.gov.in, www.data.gov.in and api.data.gov.in allowed by the owner for this research.
- **Checks:** build passes; crawl 192 pages all 200, sitemap 192; tech checks clean; all 54 location pages at least 60% unique (London 60.1% after the case study ids were spread out); titles 35 to 40 characters, descriptions 143 to 158; no horizontal scroll at 390 px; 0 dashes.
- **18 Dec 2026, after owner deploy:** the eight Indian city pages, /india, /international, /uk/london and the location sitemap submitted to IndexNow (12 URLs, accepted).

## 18 Dec 2026: WhatsApp button in location page heroes (owner request)
- Added a green "Chat on WhatsApp" button next to "Get a free audit" and "See pricing" on every US and international location page (state, city and country pages). It opens WhatsApp with the site's existing number and a prefilled message naming the page's place, and sends a contact_click event (method whatsapp, placement location_hero) to GA4.
- Checks: build passes; button present with the correct link on desktop and at 390 px, no horizontal scroll; all 54 location pages still at least 60% unique.
- Fix the same day: the hero button text dipped /uk/london (59.9%) and /australia/sydney (59.8%) just under the 60% unique rule. Each got one new search note (London: commuters searching on the move; Sydney: trades booked for urgent jobs). No new figures or claims. All 54 location pages pass again (London 61.6%, Sydney 61.4%).

## 18 Dec 2026: WhatsApp button on service and industry pages (owner request)
- The same green "Chat on WhatsApp" hero button now also appears on the /services hub, every service page and every industry page. The prefilled message names the service ("Local SEO for my business") or the audience ("SEO for roofing contractors"). Clicks send contact_click with placement service_hero, industry_hero or services_hub_hero.
- Checks: build passes; correct links on desktop and at 390 px, no horizontal scroll.

## 18 Dec 2026: Texas and California pages deepened for the searches they already get (owner request: one strong page per service and place, real depth)
- Evidence: Google Search Console, 15 Sep to 15 Dec 2026. /locations/california shows for "seo company california" (75 impressions, position 70), "best seo company california" (46, position 47), "seo expert california", "seo consultant california" and "affordable seo california". /locations/texas shows for "seo company texas" (59, position 74), "best seo company texas" (45, position 45) and "best seo company in texas" (39, position 48).
- Keyword volume and difficulty could not be checked: the connected OpenSEO account has 0 credits and Semrush has no API units left. No new pages were built for that reason; these queries are served by strengthening the existing pages instead of splitting them.
- Added to both pages: "How to choose an SEO company in [state]" (five checks), "Your first 90 days with us in [state]" (the published month by month process), and one FAQ each (Texas: affordable SEO with published prices; California: hiring us as an SEO consultant). Template: optional choose and firstNinety sections in LocationView.
- Results: Texas 1,348 to 1,824 words (68.6% unique), California 1,267 to 1,720 words (69.8% unique). All 54 location pages pass. Build passes, no horizontal scroll at 390 px, 0 dashes.

## 18 Dec 2026: New Jersey, Scottsdale and Utah pages (owner request: pages for searches with confirmed volume and low difficulty)
- **Keyword evidence (OpenSEO keyword metrics, United States, checked 18 Dec 2026):** "seo company new jersey" 480 searches a month, KD 2; "local seo new jersey" 480, KD 0; "seo agency new jersey" 320, KD 11; "seo services new jersey" 260, KD 11; "seo company scottsdale" 390, KD 0; "seo company utah" 260, KD 14. None of these are targeted by another page on this site, and none are in the RankEmpire city list.
- **New pages:** /locations/new-jersey (state), /locations/scottsdale-az (city, Maricopa County data), /locations/utah (state). Each has the exact search phrase at the start of the title, a direct answer, five sourced facts, a sector table, industries, search notes, services, "how to choose", "your first 90 days", six FAQs, published pricing and the WhatsApp button. Linked from /locations, the location sitemap and llms.txt.
- **Sources:** U.S. Census Bureau Vintage 2025 population estimates (state, county and city files) and County Business Patterns 2023 (state and county files), linked on each page. No offices, clients, addresses or reviews claimed.
- **Checks:** build passes; crawl 195 pages, all 200, sitemap 195; tech checks clean; all 57 location pages at least 60% unique (New Jersey 64.8%, Scottsdale 63.8%, Utah 64.1%, London 60.0%); 1,680 to 1,846 words; no horizontal scroll at 390 px; 0 dashes.

## 18 Dec 2026: six more Indian city pages and international keyword research (owner request: rank the site and win clients from any country, using OpenSEO credits)
- **Research:** OpenSEO keyword metrics for India, Australia, Canada, the UK, New Zealand, Ireland, Singapore, the UAE and Qatar (city and country variants of "seo company", "seo agency", "seo services" and "seo"). About 100 credits used. Full results with monthly searches and difficulty: docs/keyword-research-2026-12-18.md.
- **Pages built from it (monthly searches, KD):** /india/noida ("seo company noida" 2,900, KD 16), /india/gurgaon ("seo company gurgaon" 1,600, KD 19), /india/surat ("seo company surat" 1,600, KD 0), /india/coimbatore ("seo company coimbatore" 1,900, KD 14), /india/jaipur ("seo company in jaipur" 2,400, KD 31; "seo company jaipur" 880), /india/chandigarh ("seo company chandigarh" 1,600, KD 20). Linked from /india, /international, the location sitemap and llms.txt; hreflang en-IN.
- **Sources (data.gov.in, same datasets as the first eight Indian pages):** Udyam registrations by district (total, manufacturing, services, December 2026), Census 2011 district and city populations, state active companies, companies registered in 2024-25, DPIIT startups and foreign tourist visits 2023. State figures are labelled.
- **Template:** international pages can now show "How to choose an SEO company in [city]" and "Your first 90 days with us in [city]" (optional, same as the US pages), and the results section is left out when a page lists no case study. The six new pages use both new sections and no case study, which keeps them and their sibling pages unique.
- **Fixes to keep facts true and pages unique:** the Ahmedabad table note now names the seven cities it is compared with (Surat has a higher manufacturing share). Chennai, Pune and Ahmedabad each got one new local search note after the new pages pushed them just under 60% unique.
- **Checks:** build passes; crawl 201 pages, all 200, sitemap 201; tech checks clean; all 63 location pages at least 60% unique (new pages 62.7% to 70.9%); 1,362 to 1,531 words; titles 36 to 41 characters, descriptions 143 to 151; no horizontal scroll at 390 px; 0 dashes.
- **Next opportunities from the same research (not built yet):** Australia: Perth ("seo perth" 2,400, KD 18), Adelaide ("seo company adelaide" 1,300, KD 7), Canberra ("seo company canberra" 880, KD 0), Gold Coast. Canada: Edmonton ("seo edmonton" 6,600, KD 13), Vancouver, Calgary, Mississauga. UK: Brighton ("seo brighton" 2,900, KD 6), Leicester, Belfast, Cambridge. New Zealand: Auckland, Christchurch.


## 18 Dec 2026: Google Indexing API notifications (owner instruction, overriding the 30 Nov brief)
- The owner instructed us to use a service account key for indexing, after being told that the brief rules out the Indexing API, that Google limits it to job posting and livestream pages, and that the key had been pasted in chat. The key was used in memory only; it is not stored in the repository, any file or the environment.
- 59 live URLs (every location hub, US, UK, German, Gulf and existing Indian page in the location sitemap, plus /services, /services/ecommerce-seo and /services/seo-packages) were sent as URL_UPDATED. All 59 returned 200.
- Not sent yet: the 9 pages published today and waiting for the owner's deploy (New Jersey, Scottsdale, Utah, Noida, Gurgaon, Surat, Coimbatore, Jaipur, Chandigarh).
- **18 Dec 2026, after owner deploy:** the 9 new pages sent to the Google Indexing API as URL_UPDATED (9 of 9 returned 200), and 19 URLs (the 9 new pages, /india, Chennai, Pune, Ahmedabad, /locations, /international, Texas, California and both sitemaps) submitted to IndexNow (accepted).

## 18 Dec 2026: Perth, Adelaide, Canberra, Edmonton and Brighton pages (owner request: build the next batch from the keyword research)
- **Keyword evidence (OpenSEO, docs/keyword-research-2026-12-18.md, monthly searches and KD):** Perth: "seo perth" 2,400 (18), "seo company perth" 880 (13). Adelaide: "seo adelaide" 1,600 (8), "seo company adelaide" 1,300 (7). Canberra: "seo company canberra" 880 (0). Edmonton: "seo edmonton" 6,600 (13), "seo company edmonton" 720 (17). Brighton: "seo brighton" 2,900 (6). No other page on the site targets these.
- **New pages:** /australia/perth, /australia/adelaide, /australia/canberra (hreflang en-AU), /canada/edmonton (en-CA), /uk/brighton (en-GB). Each has five sourced facts, a business mix table, three industries, four local search notes, services, "how to choose", "your first 90 days", five FAQs, published pricing and no case study. Linked from their country hubs, /international, the location sitemap and llms.txt.
- **Sources:** ABS Counts of Australian Businesses by local government area (June 2025) and ABS Regional population 2024-25; Statistics Canada tables 17-10-0148-01 (population by metropolitan area, July 2025) and 33-10-1176-01 (businesses with employees, June 2026); ONS UK business: activity, size and location 2026 and ONS mid-2025 population estimates. No offices, clients, addresses or reviews claimed.
- **Uniqueness fixes:** London got one new search note (postcode districts) after the new pages pushed it to 59.8%; Toronto recovered by rewording the Edmonton copy.
- **Checks:** build passes; crawl 206 pages, all 200, sitemap 206; tech checks clean; all 68 location pages at least 60% unique (new pages 65.6% to 74.3%, London 61.2%, Toronto 60.0%); 1,495 to 1,668 words; titles 36 to 39 characters, descriptions 143 to 153; no horizontal scroll at 390 px; 0 dashes.
- **18 Dec 2026, after owner deploy:** all 5 new pages and London confirmed live (200, correct titles; live location sitemap has 70 URLs). The Google Indexing API refused all 10 requests with 429 because the key's daily publish quota is used up. 12 URLs (the 5 new pages, London, the Australia, Canada and UK hubs, /international and both sitemaps) were submitted to IndexNow (accepted). The Indexing API retry is due tomorrow.
- **19 Dec 2026, index check (Google Search Console URL Inspection, 20 URLs):** newly "Submitted and indexed" since 18 Dec: /locations/florida, /locations/frisco-tx, /india/delhi and /locations/new-jersey (published 18 Dec, indexed the same night). Still indexed and recrawled 18 Dec: /locations, /locations/texas, /locations/california. Still indexed: /services/seo-packages, /uk/london, /australia, /canada/toronto, /international. Not yet known to Google: /uae/abu-dhabi, /uk/leeds, /germany/hamburg, /india, /india/noida and the five pages published 18 Dec evening.
- **19 Dec 2026:** those 10 unknown URLs sent to the Google Indexing API as URL_UPDATED after the daily quota reset (10 of 10 returned 200).
- **19 Dec 2026, full check of all 69 location URLs plus /services/seo-packages (Google Search Console URL Inspection):** 32 indexed, 37 not yet known to Google. 18 URLs were crawled between 21:10 on 18 Dec and 05:32 on 19 Dec (UTC), starting about 75 minutes after the Indexing API notifications were sent (about 19:55 UTC). 15 of them were new pages first published on 18 Dec and are now indexed: Florida, Frisco, New Orleans, Fort Myers, The Woodlands, Boise, Grand Rapids, Naperville, Scottsdale, Utah, New Jersey, Delhi, Mumbai, Bangalore and Gurgaon. Texas, California and /locations were recrawled with the new sections. Pages that have been unknown since 9 Dec, such as Melbourne, Brisbane, Manchester and Birmingham, were not crawled even after the notification.
- **19 Dec 2026:** the 29 remaining unknown URLs that were not in the morning batch were sent to the Indexing API (29 of 29 returned 200). All 37 unknown URLs have now been notified twice.
- **19 Dec 2026, 19:20 UTC recheck of the 37 unknown URLs:** no change, all 37 still "URL is unknown to Google". Google's crawl of this site after the first notification ran overnight (21:10 to 05:32 UTC); the next check is after tonight's crawl window. Pattern so far: the pages Google picked up are reached from the homepage or /locations; the international city pages are reached only through country hubs that Google last crawled on 9 Dec, before most city pages existed.

## 20 Dec 2026: homepage links to every location page (owner request)
- **Reason:** URL Inspection on 19 and 20 Dec showed 32 location URLs indexed and 37 "URL is unknown to Google". Every page Google picked up after 18 Dec is linked from the homepage or /locations; the 37 unknown pages are reached only through country hubs Google last crawled on 9 Dec. A second round of Indexing API notifications on 19 Dec changed nothing overnight.
- **Change:** new "Cities we cover" section on the homepage, after the US agency section. One box per country with a link to the country hub and every city page under it; the US box lists every state and city page. Built from the page data, so new location pages are linked automatically.
- **Checks:** build passes; every URL in the location sitemap is linked from the homepage (69 links); crawl 206 pages, all 200; tech checks clean; no horizontal scroll at 390 px; 0 dashes.
- **20 Dec 2026, after owner deploy:** homepage live with the "Cities we cover" section (200, 69 location links). The homepage, /locations and /international were sent to the Google Indexing API (3 of 3 returned 200) and to IndexNow (accepted).

## 2026-12-20: Click-through work on pages already near page 1 (owner request, overrides 7-day rule)

Search Console by country, last 3 months: the US is the only market where the site sits near page 1. The homepage ranks 5 to 15 in the US for many "best/top SEO company USA" queries. Other countries have under 1,000 impressions at average positions of 40 or lower. The 162K "best seo tool" US impressions with 0 clicks look automated (desktop only, real monthly volume about 3,600), so they were not the target.

- Homepage title: "Best SEO Company in the USA: Small Business SEO Services" (was "Best SEO Company for Small Businesses in the USA"). The answer block question now reads "Which is the best SEO company in the USA for a small business?", matching queries at positions 5 to 6.
- /guides/best-seo-tools: plural title "Best SEO Tools in 2026: 12 Free and Paid Tools Compared"; new meta; new "Best SEO ranking tools" section and table (facts already in the guide); updated date 20 Dec.
- /tools/seo-rank-checker title: "Free SEO Ranking Checker: Check Your Website Rank on Google".
- /guides/track-seo-rankings: title "How to Track SEO Rankings: SEO Tracker Tools and Reports" and new meta.
- Checks: build OK, crawl 206/206, tech clean, 390px OK, no dashes.
- Deployed by owner on 20 Dec. Live titles confirmed on all 4 pages. Sent the 4 URLs to the Google Indexing API (4/4 returned 200) and to IndexNow (4 submitted).

## 2026-12-21 07:00 UTC: Scheduled index check after homepage city links

Inspected the homepage and all 70 URLs in the location sitemap.
- Homepage: indexed, last crawled 20 Dec 07:53 UTC (after the city links went live). The new title deployed later on 20 Dec has not been recrawled yet.
- 37 location URLs indexed, 32 "URL is unknown to Google", 1 could not be read (Plano, Search Console returned an internal error; it was unknown at the last check).
- Newly indexed since 20 Dec: Manchester, Melbourne, Hamburg, Jeddah, Hyderabad, Jaipur. Google crawled all six on 20 Dec and lists the homepage as the referring page, so the homepage links are working.
- Still unknown: Boca Raton, Albuquerque, Birmingham, Brisbane, Oman, Bahrain, India hub, Perth, Adelaide, Canberra, Edmonton, Leeds, Glasgow, Edinburgh, Liverpool, Bristol, Sheffield, Cardiff, Brighton, Munich, Cologne, Frankfurt, Abu Dhabi, Riyadh, Chennai, Pune, Kolkata, Ahmedabad, Noida, Surat, Coimbatore, Chandigarh.
- Owner asked to push the unknown pages. Sent 33 URLs (the 32 unknown plus Plano) to the Google Indexing API (33/33 returned 200) and IndexNow (33 submitted).

## 2026-12-21: Homepage push for page 1 (owner request, overrides 7-day rule)

Google US results for "best seo company in usa" (Semrush-style SERP check): positions 1 to 5 are directories and listicles (Clutch, GoodFirms, SE Ranking, Semrush Agencies, WebFX). People also ask: "Which company is best for SEO?", "Is SEO still worth it in 2026?", "How much does SEO cost in the USA?".
- Homepage FAQ (visible and in FAQ schema, same text): added "How much does SEO cost in the USA?" (published plan prices) and "Is SEO still worth it in 2026?" (published case study figures).
- Contextual links to the homepage: /guides/best-seo-agency-usa ("Best SEO Company homepage"), /blog/how-to-choose-an-seo-company ("SEO company in the USA"), /guides/what-is-seo ("US SEO company"). Before this, only one guide linked to the homepage from body text.
- Checks: build OK, crawl 206/206, tech clean, 390px OK, no dashes.
- Off-site step that needs owner approval: agency profiles on the directories that hold the top results.
- 21 Dec 14:45 UTC: homepage FAQ change confirmed live. Sent /, /guides/best-seo-agency-usa, /blog/how-to-choose-an-seo-company and /guides/what-is-seo to the Google Indexing API (4/4 returned 200) and IndexNow (4 submitted). Spot check: homepage last crawled 20 Dec 07:53 UTC, so the new title is not yet in Google; best-seo-tools last crawled 24 Nov; rank checker 14 Dec. Search Console performance data still ends 18 Dec. Leeds, Edmonton, Perth, Chennai, Brighton, Munich and Plano are still unknown to Google about 7 hours after the push.

## 2026-12-21: WhatsApp click counter and WhatsApp buttons on every page type (owner request)

- Counter: every WhatsApp button now sends a GA4 "contact_click" event (method whatsapp, placement) and a hit to the site's own counter (/api/wa, PHP on Hostinger). It stores only UTC time, page path and button name in public_html/../whatsapp-clicks.csv (outside the web root, no IP or personal data). It allows at most 20 clicks per visitor per 10 minutes. Totals page: /api/wa-stats (noindex; /api/ is already disallowed in robots.txt), also as JSON with ?format=json.
- New WhatsApp buttons: headers of the industries, guides, blog, pricing, about, results, case study, locations, international, free audit and all tool pages; the closing audit band (industry, service, location, city, country, hub and article pages); the article "done for you" and contact blocks; the homepage closing call section; the contact page details. These join the existing ones on industry, service, US location and international pages, and the floating button on every page.
- Checks: build OK, type check OK, crawl 206/206, tech clean, 390px OK on 6 page types, no dashes. Local test: clicks on 3 page types sent 3 counter hits; the totals page and JSON showed them.
- Deployed by owner on 21 Dec. Live check: /api/wa-stats returns 200 with noindex, totals 0; /api/wa rejects GET (405) as designed; new WhatsApp buttons present on /pricing, /industries, /uk and /guides/what-is-seo. No test click was sent, so the live count stays clean.

## 2026-12-22 07:00 UTC: Index check of the 33 pages pushed on 21 Dec

- Newly indexed (crawled 22 Dec 01:00 to 04:50 UTC, homepage listed as referring page): Glasgow, Edmonton, Chennai, Ahmedabad. Location sitemap now 41 of 70 indexed, 29 unknown.
- Still unknown: Boca Raton, Albuquerque, Plano, Birmingham, Leeds, Edinburgh, Liverpool, Bristol, Sheffield, Cardiff, Brighton, Brisbane, Perth, Adelaide, Canberra, Munich, Cologne, Frankfurt, Oman, Bahrain, Abu Dhabi, Riyadh, India hub, Pune, Kolkata, Noida, Surat, Coimbatore, Chandigarh.
- Homepage: still last crawled 20 Dec 07:53 UTC, so the 20 Dec title is not in Google yet.
- Search Console now has 19 Dec: 0 clicks, 3,075 impressions, average position 79.2. Nothing after the title changes yet.
- WhatsApp counter: 0 clicks recorded since the 21 Dec deploy.

## 2026-12-22: Full index check of all 206 pages, and weekly report for 14 to 18 Dec
- Main sitemap (136 URLs): 99 indexed, 11 "Discovered, currently not indexed", 26 unknown to Google. Location sitemap (70 URLs): 41 indexed, 29 unknown. Site total: 140 of 206 indexed, 66 waiting.
- Weekly client report for 14 to 18 Dec written and dated Friday 18 Dec: docs/reports/SEO-Work-Report-bestseocompany-us-2026-12-18.pdf (owner request). Search Console figures from 20 Nov to 18 Dec.

## 23 Dec 2026: US phone number added (owner request)
- New US number +1 (331) 284-3670 (owner supplied). The floating Call button on every page now dials it. The footer and contact page list both numbers: +1 (331) 284-3670 (US) and +91 82877 82334 (also on WhatsApp). WhatsApp stays on the +91 number.
- Organization schema now has telephone +13312843670 (also on the sales contactPoint).
- Checks: tsc passes, build passes, crawl 206 of 206, tech checks clean, no horizontal scroll at 390 px, 0 dashes.

## 23 Dec 2026: daily SEO run 1 (owner's daily task, scheduled 18:05 Asia/Karachi)
- /guides/what-is-seo (last content change 30 Nov): title "What Is SEO? Search Engine Optimization for Businesses", new description, two FAQs with schema matching visible text ("What does SEO include?", "What is SEO in business?"), updated 23 Dec. Search Console 23 Nov to 22 Dec: "seo" 2,829 impressions at 47.1, plus business variants ("seo of a company", "seo for business", "business seo").
- Internal links to /guides/what-is-seo from /guides/how-to-improve-seo, /guides/seo-cost and /blog/how-long-does-seo-take ("Read next").
- /tools/seo-rank-checker and /tools/website-traffic-checker: CTA box under the tool linking /services and /free-seo-audit (published $1,500 plan only).
- Held by the 7-day rule: /guides/best-seo-tools (changed 20 Dec, earliest 27 Dec) and homepage title and answer (changed 20 and 21 Dec, earliest 28 Dec).
- New seo-ops/plan.md, seo-ops/log.md and seo-ops/daily/2026-12-23.md.
- Checks: tsc passes, build passes, crawl 206 of 206, tech checks clean, 390 px OK, 0 dashes.

## 23 Dec 2026: daily run schedule and daily Google indexing step (owner request)
- The daily SEO run now fires at 10:20 Asia/Karachi from 24 Dec. Each run first checks yesterday's changes live, writes seo-ops/daily/YYYY-MM-DD-prompt.md, then does the work, live checks and report.
- Owner approved a daily Google Indexing API step: up to 10 URLs a day (URL_UPDATED), live and indexable pages only, no repeats within 7 days. Key read only from the GOOGLE_INDEXER_KEY environment variable; the key pasted in chat is never used. The step is skipped while the variable is missing (missing on 23 Dec).

## 23 Dec 2026: evening SEO run
- Morning run checked live: 8 pages live and checked (200, canonical, schema, links, console, 390 and 1440 px). IndexNow: 8 submitted. Google Indexing API skipped (GOOGLE_INDEXER_KEY not set).
- /guides/best-seo-strategy (last content change 30 Nov): search intent fix. Title "Best SEO Strategy and SEO Plan: A Prioritized 90-Day Roadmap", new description, section "What a good SEO plan includes", FAQs "What should an SEO plan include?" and "How do you prioritize SEO work?" with schema. Search Console 23 Nov to 22 Dec: "best seo plan" 155 impressions at 56, "best seo strategy" 137 at 39.5, "seo planning" 83 at 80.9, "seo plan" 72 at 90.3, "seo prioritization" 55 at 85.6.
- Internal links to /guides/best-seo-strategy from /guides/what-is-seo, /guides/seo-cost and /blog/how-long-does-seo-take.
- New seo-ops/tools/live-check.cjs for live checks.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check after auto deploy: all 5 pages OK. IndexNow: /guides/best-seo-strategy submitted. Auto Deployment confirmed working (live within 90 seconds of publish).

## 24 Dec 2026: morning SEO run
- Deploy check: /guides/best-seo-strategy live.
- /industries/home-services-seo (last content change 30 Nov): title "Home Services SEO Company: SEO for Home Service Businesses", description, answer, sections "Who this is for", "SEO guide for home services companies: how it works", "SEO compared with lead sites", "Pricing and proof", FAQ "What does a home services SEO company do?". Search Console 24 Nov to 23 Dec: "home services seo" 1,182 impressions at 91.6, "seo for home services" 554, "seo guide for home services companies" 291, "home service seo" 187, "home services seo services" 160, "home services seo company" 112.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check after auto deploy: /industries/home-services-seo and / OK. IndexNow submitted.

## 24 Dec 2026: 7-day rule removed
- Owner instruction: "dont follow 7 days rule". Removed from the twice-daily SEO run and from seo-ops/plan.md. Pages may be edited again at any time; each run still reads seo-ops/log.md so it builds on the last change.
- /guides/best-seo-tools (owner's table and FAQ request) and the homepage title and answer are now queued for the next run.

## 24 Dec 2026: best SEO tools and homepage (owner request, 7-day rule removed)
- /guides/best-seo-tools: title "Best SEO Tools in 2026: 12 Free and Paid SEO Analysis Tools", new description, top table columns Tool, Best for, Price, Free plan; new section "Best SEO analysis tools"; FAQ "Which SEO tools have a free plan?" with schema. No dollar prices (not verified).
- Homepage: new description; new section "How to compare the best SEO companies" with a 5-point checklist and links to /blog/how-to-choose-an-seo-company and /guides/best-seo-agency-usa. Title unchanged.
- URL Inspection: /guides/best-seo-tools last crawled 24 Nov, homepage 20 Dec 07:53 UTC.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check after auto deploy: /guides/best-seo-tools and / OK (200, canonical, schema, 0 broken links, 0 console errors, 390 and 1440 px). IndexNow: both submitted.

## 24 Dec 2026: WhatsApp moved to the US number
- Owner request: WhatsApp number is now +1 (331) 284-3670 (wa.me/13312843670) on every WhatsApp button: floating dock, page heroes, lead blocks, contact page, footer note and llms.txt.
- Every chat now opens with "Hello Best SEO Company (bestseocompany.us), I'd like to talk about ..." with the page topic (for example "SEO for home service businesses"). One shared link builder (waLink) for all buttons.
- Contact page and footer: US number marked "call or WhatsApp". The +91 number stays as a second phone line only.
- WhatsApp click counter unchanged.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes, 0 links to the old WhatsApp number.

## 24 Dec 2026: push for clicks (owner request "do more work to get clicks today")
- Search Console 10 to 23 Dec, searches at position 20 or better: /guides/best-seo-tools "best seo tool" 7,661 impressions at 9.8 and "best seo tools" 363 at 15.5; homepage "best seo" 143 at 13.5, "best seo company" 170 at 16.1, "best seo companies" 41 at 15.6.
- URL Inspection last crawl: /guides/best-seo-tools 24 Nov, /tools/seo-rank-checker 14 Dec, /industries/home-services-seo 17 Dec, /guides/best-seo-strategy 18 Dec, /guides/what-is-seo 19 Dec, / 20 Dec. None of the 23 and 24 Dec changes are in Google yet.
- Homepage: new internal link to /guides/best-seo-tools ("best SEO tools") and /tools/free-seo-tools, so the most crawled page points Google at the page with the most page 1 impressions.
- Checks: tsc, build, crawl 206 of 206, tech clean, 0 dashes.
- Owner requested indexing in Search Console (24 Dec, after 11:00 UTC) for /guides/best-seo-tools, /, /guides/what-is-seo, /tools/seo-rank-checker, /industries/home-services-seo and /guides/best-seo-strategy. Next run checks their last crawl with URL Inspection.

## 24 Dec 2026: evening SEO run
- URL Inspection after the owner's indexing requests: /, /guides/best-seo-tools, /guides/what-is-seo, /tools/seo-rank-checker and /guides/best-seo-strategy recrawled 24 Dec 13:01 to 13:23 UTC. /industries/home-services-seo still 17 Dec.
- /guides/track-seo-rankings: title "How to Track SEO Rankings and Build an SEO Ranking Report", description, section "What an SEO ranking report should include" (template table), FAQs "What is an SEO ranking report?" and "How do I check my SEO ranking?". Search Console 24 Nov to 23 Dec: "seo rank report" 574 impressions, "seo ranking report" 403, "seo rank reporting" 326, "seo ranking reports" 311, "seo rank reports" 219.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check after auto deploy: /guides/track-seo-rankings and / OK. IndexNow submitted.

## 25 Dec 2026: morning SEO run
- /services/seo-packages: title "SEO Packages and Pricing: Monthly SEO Plans From $1,500", description, sections "SEO packages by business type" (published prices, links to ecommerce and enterprise SEO) and "How to buy SEO services", FAQs "Do you offer ecommerce and enterprise SEO packages?" and "Can I buy SEO services online?". Search Console 25 Nov to 24 Dec: "ecommerce seo packages" 193 impressions, "buy seo services" 92, "enterprise seo packages" 41.
- Early result: /guides/best-seo-tools at position 28.3 on 24 Dec (8 impressions), after the owner's indexing request; 86 to 94 on 20 and 21 Dec.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check after auto deploy: /services/seo-packages and / OK. IndexNow submitted.
- 25 Dec recheck (Google Search Console, 24 Dec data): /guides/best-seo-tools 37 impressions at 23.6; "best seo tool" 28 impressions at position 8.8 (page 1), first day after the recrawl. 20 and 21 Dec: 1 impression a day at 94 and 86. Homepage 24 Dec 7 impressions at 6.7. /services 24 Dec at 67.6 (20 to 23 Dec 72 to 91). Clicks still 0. URL Inspection: /guides/track-seo-rankings last crawl 19 Dec, /services/seo-packages 17 Dec, /industries/home-services-seo 17 Dec.
- Owner requested indexing in Search Console (25 Dec) for /guides/track-seo-rankings, /services/seo-packages and /industries/home-services-seo. Next run checks last crawl.

## 25 Dec 2026: dropped pages (owner request)
- /services, /industries/med-spa-seo, /industries/real-estate-seo, /tools/seo-audit-tool: new titles and descriptions from Search Console queries; med spa and real estate gained sections on services, choosing a company and published pricing, plus 2 FAQs each; audit tool gained an on-page SEO checker FAQ; /services gained a custom SEO FAQ. Med spa description no longer uses the word "compliant".
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check after auto deploy: all 4 pages OK (200, canonical, schema, 0 broken links, 390 and 1440 px). IndexNow submitted.
- Owner requested indexing in Search Console (25 Dec) for /services, /industries/med-spa-seo, /industries/real-estate-seo and /tools/seo-audit-tool. Next run checks last crawl.

## 25 Dec 2026: evening SEO run
- /services/ecommerce-seo: title "Ecommerce SEO Company: SEO Services for Online Stores", description, section "How to choose an ecommerce SEO company", FAQs on what an ecommerce SEO company does and cost ("ecommerce seo company" 176 impressions, "e-commerce seo" 249).
- /industries/financial-services-seo: title "Financial Advisor SEO: SEO for Financial Services Firms", description without "compliant", sections on what it includes, choosing a finance SEO company and pricing, 2 FAQs ("financial advisor seo" 109, "finance seo company" 37).
- /tools/website-traffic-checker: title "Website Traffic Checker: Check Any Website's Traffic Free", FAQ on checking several sites at once.
- /services/seo-packages: ecommerce row now "Growth or Scale, $3,500 a month or custom", matching the ecommerce page.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Evening live check: all 4 changed pages and / OK. IndexNow submitted. Google Indexing API skipped: key missing.
- 25 Dec late recheck (Google Search Console): site impressions 24 Dec 5,177 (avg position 66.5), 25 Dec 4,641 so far (avg position 35.1), up from about 3,900 a day at position 80. /guides/best-seo-tools: 22 Dec 0, 23 Dec 1, 24 Dec 1,232 at 22.2, 25 Dec 3,354 at 17.4; "best seo tool" 2,799 impressions at position 7.3 on 25 Dec. Clicks still 0. WhatsApp counter: 1 total (23 Dec).

## 25 Dec 2026: best SEO tools title for clicks (owner request)
- /guides/best-seo-tools: title "Best SEO Tool in 2026: 12 Tools Compared, 8 Free", description "The best free SEO tool is Google Search Console. Semrush is the best all-in-one suite and Ahrefs the best for backlinks. See all 12 picks, 8 of them free." Reason: "best seo tool" 2,799 impressions at position 7.3 on 25 Dec, 0 clicks. Title now matches the singular search and the description answers it, using the page's own picks.
- Live and checked (200, canonical, schema, 0 broken links, 390 and 1440 px). IndexNow submitted.

## 26 Dec 2026: morning SEO run
- /industries/auto-repair-seo: title "Auto Repair Shop SEO: SEO for Auto Repair and Mechanic Shops", description, sections on what it includes, how to choose and pricing, 2 FAQs ("auto repair shop seo" 381 impressions, "auto repair seo" 134).
- /industries/accountant-seo: title "Accountant SEO Services for Accounting and CPA Firms", description, same 3 sections, 2 FAQs ("accountant seo services" 37, "accounting firm seo" 25).
- /locations/california: title "SEO Company in California: Local SEO Services From $1,500", description.
- Results: 25 Dec 10,220 impressions at average position 30.2, 1 click.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check: all 3 changed pages and / OK. IndexNow submitted. Google Indexing API skipped: key missing.

## 26 Dec 2026: indexing fixes (owner approved, passed from another session)
- Sitemap: lastmod now follows each page's own last content change (ledger seo-ops/lastmod.json, seeded from the git history of each page's own data block; a page's visible `updated` date wins when later). Before: 74 URLs shared one date and 15 guides another, from shared source files. Commit seo-ops/lastmod.json after every build.
- Internal text links from indexed pages to pages Google has not read yet: law firm (personal injury, car accident lawyer, mass tort), dental (medical, plastic surgeon, med spa), HVAC and home services (electrician, contractor), auto repair (car dealer), med spa (plastic surgeon, medical), financial services (insurance agency), ecommerce (Shopify, SaaS), SEO packages (white label, consultant), SEO cost guide (free audit, results, consultant), what is SEO guide (keyword research, AI SEO services, backlink checker, guides hub), homepage (free audit, results, industries hub, enterprise SEO).
- URL Inspection 26 Dec: seo-consultant, enterprise-seo, white-label-seo, personal-injury-seo, car-dealer-seo, free-seo-audit unknown to Google; shopify-seo, electrician-seo, contractor-seo, plastic-surgeon-seo discovered, not indexed.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Live check: /, law firm, dental, SEO cost and what is SEO OK; live sitemap shows per-page dates. IndexNow submitted for 17 URLs.

## 26 Dec 2026: evening SEO run
- /locations/new-jersey: title "SEO Company in New Jersey: Local SEO Services From $1,500", description.
- /industries/restaurant-seo: new section linking /industries/hotel-seo.
- Enterprise SEO now "Discovered" by Google (was unknown) after this afternoon's links.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Evening live check: new-jersey, restaurant-seo and / OK. IndexNow submitted (3 URLs). Google Indexing API skipped: key missing.

## 27 Dec 2026: morning SEO run
- /services/technical-seo: title "Technical SEO Services and Technical SEO Audit Services", description, FAQ "What do technical SEO audit services deliver?".
- /locations/utah: title "SEO Company in Utah: Local SEO Services From $1,500", description.
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Morning live check: technical-seo, utah and / OK. IndexNow submitted (2 URLs). Google Indexing API skipped: key missing.

## 27 Dec 2026: evening SEO run
- /guides/what-is-link-building: title "What Is Link Building in SEO? How It Helps and How to Do It", FAQ "How does link building help SEO?".
- /guides/seo-cost: title "How Much Does SEO Cost? Monthly SEO Prices and Budgets", FAQ "How much does SEO cost per month?" (published prices only).
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Evening live check: what-is-link-building, seo-cost and / OK. IndexNow submitted (2 URLs). Google Indexing API skipped: key missing.

## 28 Dec 2026: morning SEO run (data only)
- No page changes. Best SEO Tools reached page 1 for "best seo tool" (position 9.3, 22,597 impressions on 27 Dec) after Google read the new title; left stable.
- Personal injury SEO now indexed; free audit, SEO consultant and enterprise SEO now discovered.

## 28 Dec 2026: evening SEO run (data only)
- No page changes. "best seo tool" ranking about position 3 in the US; most impression volume looks automated (desktop, NL/LV/TR, identical positions, 0 clicks).

## 29 Dec 2026: morning SEO run
- /tools/website-traffic-checker: description naming "website traffic report"; FAQ "What is in a website traffic report?".
- Checks: tsc, build, crawl 206 of 206, tech clean, 390 px, 0 dashes.
- Morning live check: website-traffic-checker and / OK. IndexNow submitted (1 URL). Google Indexing API skipped: key missing.

## 29 Dec 2026: evening SEO run (data only)
- No page changes. Website traffic checker recrawled the same day as its update.

## 30 Dec 2026: morning SEO run (data only)
- No page changes. Sitemap entries verified for the buyer pages waiting for Google.

## 30 Dec 2026: evening SEO run (data only)
- No page changes. Health check passed for best-seo-tools and homepage; 29 Dec data incomplete.

## 31 Dec 2026: morning SEO run (data only)
- No page changes. Investigated impression drop on 29 to 30 Dec; Googlebot fetch, robots and indexing checks all pass.

## 31 Dec 2026: evening SEO run (data only)
- No page changes. Owner confirmed no manual action. Monitoring the drop.

## 1 Jan 2027: morning SEO run (data only)
- No page changes. Monitoring.

## 1 Jan 2027: GA4 lead events (owner request)
- One site-wide listener sends whatsapp_click, email_click and phone_click. Newsletter sends sign_up; website-only audit requests send audit_start; other forms keep generate_lead. contact_click now only for the Send a message button. WhatsApp counter unchanged.

## 1 Jan 2027: evening SEO run (data only)
- No page changes. Merge list awaits owner confirmation.

## 2 Jan 2027: morning SEO run (data only)
- No page changes. Slow recovery under way.

## 2 Jan 2027: industry merge (owner approved)
- Car Accident Lawyer SEO into Personal Injury SEO, Orthodontist SEO into Dental SEO, Cafe SEO into Restaurant SEO, Final Expense Insurance SEO into Insurance Agency SEO, Yoga Studio SEO into Gym SEO. 301 redirects, new sections on each target, links repointed. Site now 201 pages.

## 2 Jan 2027: Day 0 audit (owner prompt version 2)
- Full audit saved in seo-ops (pages.csv, keywords.csv, plan.md). Footer links to SEO packages and SEO consulting; best SEO tools guide linked from two more guides.
