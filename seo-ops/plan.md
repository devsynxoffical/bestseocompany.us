# SEO plan: bestseocompany.us

Started 23 Dec 2026. Actions marked **approved** may run in the daily job; everything else waits for the owner.

## Index status by template (URL Inspection, 22 Dec 2026, all 206 sitemap URLs)

Totals: 140 indexed, 11 "Discovered, currently not indexed", 55 "URL is unknown to Google". No sitemap URL is in "Crawled, currently not indexed".

The owner's Search Console report shows 39 "Crawled, currently not indexed" and 37 "Discovered, not indexed". The 39 crawled URLs are not in either sitemap, so they are likely old or variant URLs. **Needs owner:** export that list (Indexing, Pages, the "Crawled, currently not indexed" row, Export) so each can be checked for a 301 or left to drop out.

### Core pages (2)
- Unknown to Google: /free-seo-audit, /pricing
- Proposal: Keep. /pricing, /free-seo-audit and /results are money pages: add 1 or 2 contextual links each from indexed guides, then request indexing. No merge, no noindex.

### Service pages (7)
- Unknown to Google: /services/google-business-profile-seo, /services/google-seo, /services/seo-consultant, /services/small-business-seo, /services/enterprise-seo, /services/shopify-seo, /services/white-label-seo
- Proposal: Keep. Each targets its own keyword. Add contextual links from indexed guides and the services hub copy; recheck in 7 days.

### Industry pages (16)
- Discovered, not indexed: /industries, /industries/car-accident-lawyer-seo, /industries/final-expense-insurance-seo, /industries/medical-seo, /industries/saas-seo, /industries/car-dealer-seo, /industries/electrician-seo, /industries/personal-injury-seo
- Unknown to Google: /industries/mass-tort-seo, /industries/insurance-agency-seo, /industries/credit-repair-seo, /industries/cafe-seo, /industries/plastic-surgeon-seo, /industries/orthodontist-seo, /industries/hotel-seo, /industries/contractor-seo
- Proposal: Keep for now. These 15 pages share one template; uniqueness was raised to 53 to 55% on 17 Dec. If still not indexed by 20 Jan, propose merging the weakest (no impressions) into their closest sibling with a 301. Needs owner approval.

### Guides (4)
- Discovered, not indexed: /guides, /guides/ai-seo-services
- Unknown to Google: /guides/seo-tools-for-aeo, /guides/seo-keyword-research
- Proposal: Keep. Add links from related indexed guides.

### Case studies (3)
- Discovered, not indexed: /results/publisher-network
- Unknown to Google: /results, /results/b2b-saas-tool
- Proposal: Keep. /results/publisher-network and /results/b2b-saas-tool: link from the matching service pages.

### Tools (1)
- Unknown to Google: /tools/backlink-checker
- Proposal: Keep. Link /tools/backlink-checker from /services/link-building.

### Legal and info pages (4)
- Unknown to Google: /site-map, /editorial-policy, /privacy, /terms
- Proposal: Keep indexable. Low value in search but harmless; noindex not proposed. Leave as is.

### Location pages (29)
- Unknown to Google: /locations/boca-raton-fl, /locations/albuquerque-nm, /locations/plano-tx, /uk/birmingham, /uk/leeds, /uk/edinburgh, /uk/liverpool, /uk/bristol, /uk/sheffield, /uk/cardiff, /uk/brighton, /australia/brisbane, /australia/perth, /australia/adelaide, /australia/canberra, /germany/munich, /germany/cologne, /germany/frankfurt, /oman, /bahrain, /uae/abu-dhabi, /saudi-arabia/riyadh, /india, /india/pune, /india/kolkata, /india/noida, /india/surat, /india/coimbatore, /india/chandigarh
- Proposal: Keep. All 29 are 60%+ unique with sourced data; Google has been adding 3 to 6 a day since 20 Dec. Recheck weekly; no merge or noindex.

## Day 0 audit (2 Jan 2027, owner prompt version 2)

Files: seo-ops/pages.csv (202 URLs incl. the Next.js not-found page), seo-ops/keywords.csv (167 main keywords from docs/keyword-map.csv; volume and difficulty not pulled yet), seo-ops/prompt-v2.md.

### Data
- No seo-ops/data exports. Search Console data was pulled through the API instead (90 days, 4 Oct 2026 to 1 Jan 2027). Still needed from the owner: the Page indexing lists (Crawled, not indexed: 39 URLs; Discovered, not indexed; Duplicate; Not found 404; Excluded by noindex).
- 90-day totals by page: best-seo-tools 269,211 impressions at 10.8 (1 click); seo-rank-checker 40,104 at 74.4 (8 clicks); services hub 19,659 at 77.7; track-seo-rankings 13,628 at 78.8; website-traffic-checker 7,331; seo-packages 6,699; what-is-seo 5,655 at 52.6 (16 clicks); ecommerce-seo 5,632; homepage 4,736 at 22.1 (6 clicks).
- Bot evidence: Search Console lists numbered queries such as "14432: seo rank checking service" and "21552: track seo ranking", which come from automated rank trackers, plus the 27 to 28 Dec spike from NL, GB, TR, LV and DE desktop. Impression totals for best-seo-tools, seo-rank-checker and track-seo-rankings are inflated; positions are real.

### Technical crawl (built site, 201 pages)
- Sitemaps: sitemap.xml and sitemap-locations.xml list all 201 indexable pages, no extras; both referenced in robots.txt. /free-seo-audit and /services/seo-consultant ARE in sitemap.xml with real lastmod dates. Google's "no referring sitemap" is Google's last-crawl view, not a missing entry.
- robots.txt: allows all, including GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended. /llms.txt returns 200.
- Nav and footer links are in the server HTML (static export), so no rendering gap.
- Canonicals self-referencing and absolute on every page; one H1 on every page; no title over 60 or description outside 70 to 160 characters; no duplicate titles; no broken internal links; no orphans.
- Schema: service, industry and location pages carry ProfessionalService, Service, BreadcrumbList and FAQPage; guides carry Article, Organization and FAQPage.
- Lighthouse mobile, live site: home 70 (LCP 2.6 s, CLS 0, TBT 930 ms), best-seo-tools 91 (LCP 2.3 s), seo-packages 90 (LCP 2.6 s). Home page JavaScript is the one flag (TBT 930 ms); unused JS about 150 to 200 KB per page.
- Internal links (body links in): best-seo-tools only 10 in; seo-packages 19; ecommerce-seo 20; services hub 22; seo-consultant 26. 80 pages have under 5 body links in, almost all location pages (2 to 4 each).
- Shared text by template: industries 33% avg (998 unique words avg), services 28%, blog 28%, locations 18 to 23%. Over 40% shared or under 600 unique words: 6 blog checklists, /guides and /industries hubs, /about, /contact and the 15 /results pages (45% shared, about 300 unique words each).

### Cannibalisation (90 days, query with 2+ URLs)
- "best seo": / (267 at 21.4), best-seo-tools (199 at 19.3), best-seo-strategy (91 at 31.3), /services (48 at 70.5). Winner: / (homepage owns "best seo company").
- "best seo services": /services (862 at 59.2) and / (126 at 32.5). Winner: /services.
- "best seo service": /services (129 at 60.8) and / (47 at 24). Winner: /services.
- "best seo services in usa": / (59 at 32.4) and /services (62 at 75.6). Winner: /.
- "best seo plan": best-seo-strategy (191 at 56.9) and seo-packages (108 at 66.2). Winner: seo-packages (buyer intent); strategy guide links to it.

### Keep and improve (priority order)
1. /guides/best-seo-tools: title still says 2026. New title, description and a comparison table (tool, best for, starting price, free plan) at the top, after every price is checked against each tool's pricing page. Eligible now (last edit 25 Dec).
2. Homepage: "best seo company" 28.5, "best seo" 21.4, "best seo companies ranking" 9.5. Strengthen H1 intro and proof. Eligible 3 Jan (last edit 26 Dec).
3. /services: own "best seo services" (862 impressions). Title and intro for that query. Eligible now.
4. /services/seo-packages: own "best seo plan" and "best seo packages" (43.2). Eligible 3 Jan.
5. /guides/track-seo-rankings: "seo tracker" 28.4. Eligible now.
6. /guides/best-seo-strategy: "best seo strategy" 38.6. Eligible now.
7. /locations/california (2,623 impressions), /locations/new-jersey, /locations/texas, /locations/utah: more body links in.

### Merge
- Done 2 Jan: 5 industry pages (see above). Next review after 20 Jan.
- Proposal: the 15 /results pages are short (about 300 unique words, 45% shared). Consider merging the weakest into fewer, fuller case studies. Needs owner approval.

### Noindex (proposal, needs owner approval)
- International city pages: UK 12, Australia 7, Germany 6, India 15, Canada 3, Gulf 8 (about 51 pages). 90 days: about 700 impressions combined, 0 clicks, 2 to 3 body links in each, on a .us agency domain. Options: noindex,follow the city pages and keep the country hubs, or keep all and add real local proof. No change without approval.

### Return 410
- None found.

### Missing pages to create
- Pending keyword volume and difficulty data (OpenSEO has 0 credits; Semrush can be used if the owner agrees to spend units).

### Technical fixes
- Done 2 Jan: footer now links SEO packages and SEO consulting; best-seo-tools linked from best-seo-strategy and how-to-improve-seo.
- Home page JavaScript: TBT 930 ms. Investigate which hero scripts run on load. Needs care because the owner wants the design kept.
- Every guide and tool page: confirm a clear path to /services and /free-seo-audit (next runs).

### Competitor check
- Blocked: the SERP tool has 0 credits. Needs OpenSEO credits or approval to use Semrush units.

## Approved actions (daily job may do these)
- Internal links from indexed pages to the not-indexed pages above (no URL, noindex or redirect changes).
- IndexNow for pages after they change and go live.

## Done 24 Dec (7-day rule removed by the owner)
- /guides/best-seo-tools: last changed 20 Dec (title, description, new section). Owner asked for a new title and description, a comparison table at the top (tool, best for, price, free plan) and FAQ schema. Can be done in the next run. Note: the 174,710 impressions at position 10.7 are almost all from late November; in 19 to 21 Dec the page had 5 impressions at position 62.8.
- Homepage /: title changed 20 Dec and FAQs added 21 Dec. Title and direct-answer work can be done in the next run if the data supports it.

## Done 2 Jan 2027
- Merged 5 industry pages with 301s (owner approved): car accident lawyer to personal injury, orthodontist to dental, cafe to restaurant, final expense insurance to insurance agency, yoga studio to gym. Next batch review after 20 Jan.

## Waiting for owner approval
- Any merge, 301, noindex or deletion listed above.
- Directory profile text for Clutch, GoodFirms, SE Ranking and Semrush Agencies.

## Sitemap dates (26 Dec)
- seo-ops/lastmod.json holds each page's own last change date. The build updates it when a page's data changes; always commit it with the run.
