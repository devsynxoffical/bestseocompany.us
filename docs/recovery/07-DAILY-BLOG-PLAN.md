# 07. Daily Blog Upload and Indexing Plan

Site: https://www.bestseocompany.us
Started: 29 November 2026. The 7-day waiting rule is dropped: changes ship as soon as they pass checks.

## How scheduled publishing works

- Every post lives in `allBlogPosts` in `lib/pages/blog.ts` with a `date` (YYYY-MM-DD).
- At build time only posts with `date <= today` (America/New_York) are published. Future posts stay out of the blog index, the sitemap, the feeds and `generateStaticParams`.
- So a week of posts can be written in one go. Each day's build publishes that day's post automatically.
- `npm run seo:export` checks every post, including scheduled ones, for duplicate primary keywords and secondary/primary overlaps. It must report 0 and 0.

## Daily routine (about 20 minutes)

1. **Build and publish**: `npm run build:hostinger -- --publish`, then click Deploy in hPanel. This pushes today's post live.
2. **Check the post**: open the URL, confirm the title, answer block, FAQ and links render, and that it appears on /blog and in /sitemap.xml.
3. **IndexNow**: submit the new post URL plus any page changed that day (Bing, Yandex, Seznam, Naver; feeds ChatGPT search via Bing).
4. **Google Search Console**: URL Inspection then Request indexing for the new post, plus up to 9 other priority URLs (Google allows about 10 a day). Do not use the Google Indexing API.
5. **Internal links**: add a link to the new post from its target landing page or a related post (the target pages already link to most checklists).
6. **Log it**: one line in `docs/recovery/CHANGELOG.md`.

Weekly (Monday):

- Write the next 7 posts and run `npx tsc --noEmit` and `npm run seo:export`.
- Check GSC Performance for the past 7 days: pages with impressions at positions 8 to 20 get a title, answer block or FAQ refresh.
- Resubmit the sitemap in GSC and Bing Webmaster Tools if pages were added.
- Run the 10 AI prompts in the GEO kit (`08-GEO-KIT.md`) and record where we appear.

## Post template (every post)

- Title and seoTitle at most 60 characters, meta description 120 to 160 characters, one primary keyword not used anywhere else.
- `answer`: 40 to 80 words that answer the title directly (AEO).
- 3 to 5 key takeaways, 3 to 5 sections, 3 FAQs (FAQ schema is generated from these).
- At least 3 internal links: the target landing page, one related post or guide, and pricing, results or the free audit.
- No em dashes, no invented stats, clients or reviews.

## 30-day calendar

| Date | Post (slug) | Primary keyword | Target landing page | Status |
|---|---|---|---|---|
| 29 Nov | how-to-choose-an-seo-company | how to choose an seo company | / and /pricing | Written |
| 30 Nov | hvac-seo-checklist | hvac seo checklist | /industries/hvac-seo | Written |
| 1 Dec | med-spa-seo-checklist | med spa seo checklist | /industries/med-spa-seo | Written |
| 2 Dec | home-services-seo-tips | home services seo tips | /industries/home-services-seo | Written |
| 3 Dec | law-firm-local-seo | law firm local seo | /industries/law-firm-seo | Written |
| 4 Dec | restaurant-seo-checklist | restaurant seo checklist | /industries/restaurant-seo | Written |
| 5 Dec | real-estate-seo-tips | real estate seo tips | /industries/real-estate-seo | Written |
| 6 Dec | electrician-seo-checklist | electrician seo checklist | /industries/electrician-seo | To write |
| 7 Dec | seo-for-financial-advisors-guide | financial advisor seo tips | /industries/financial-services-seo | To write |
| 8 Dec | veterinary-seo-checklist | veterinary seo checklist | /industries/veterinary-seo | To write |
| 9 Dec | what-is-local-seo | what is local seo | /services/local-seo | To write |
| 10 Dec | seo-vs-ppc | seo vs ppc | /services and /pricing | To write |
| 11 Dec | chiropractor-seo-checklist | chiropractor seo checklist | /industries/chiropractor-seo | To write |
| 12 Dec | how-to-show-up-in-chatgpt | how to show up in chatgpt | /services/generative-engine-optimization | To write |
| 13 Dec | landscaping-seo-checklist | landscaping seo checklist | /industries/landscaping-seo | To write |
| 14 Dec | contractor-seo-checklist | contractor seo checklist | /industries/contractor-seo | To write |
| 15 Dec | seo-audit-checklist | seo audit checklist | /free-seo-audit | To write |
| 16 Dec | pest-control-seo-checklist | pest control seo checklist | /industries/pest-control-seo | To write |
| 17 Dec | how-to-get-in-ai-overviews | how to get in google ai overviews | /services/answer-engine-optimization | To write |
| 18 Dec | accountant-seo-tips | accountant seo tips | /industries/accountant-seo | To write |
| 19 Dec | auto-repair-seo-checklist | auto repair seo checklist | /industries/auto-repair-seo | To write |
| 20 Dec | seo-for-new-websites | seo for new websites | /services/small-business-seo | To write |
| 21 Dec | insurance-agency-seo-tips | insurance agent seo tips | /industries/insurance-agency-seo | To write |
| 22 Dec | shopify-seo-checklist | shopify seo checklist | /services/shopify-seo | To write |
| 23 Dec | multi-location-seo-checklist | multi location seo checklist | /services/multi-location-seo | To write |
| 24 Dec | hotel-seo-tips | hotel seo tips | /industries/hotel-seo | To write |
| 25 Dec | seo-reporting-what-to-expect | seo report | /pricing | To write |
| 26 Dec | gym-seo-checklist | gym seo checklist | /industries/gym-seo | To write |
| 27 Dec | personal-injury-lawyer-marketing | personal injury lawyer marketing | /industries/personal-injury-seo | To write |
| 28 Dec | seo-goals-for-2027 | seo plan for small business | /services/small-business-seo | To write |

Before writing each "To write" post, check the keyword in OpenSEO (volume and SERP) and confirm it is not a secondary keyword of the target page. If it is, pick a close variant.

## Priority URLs for GSC "Request indexing" (rotate, 10 a day)

Day 1: /, /services, /pricing, /results, /locations, /locations/texas, /locations/california, /industries/hvac-seo, /industries/med-spa-seo, /industries/home-services-seo
Day 2: /services/local-seo, /services/answer-engine-optimization, /services/generative-engine-optimization, /industries/roofing-seo, /industries/financial-services-seo, /industries/veterinary-seo, /guides/seo-cost, /guides/track-seo-rankings, /guides/best-seo-tools, /about
Day 3 onward: the day's new post, then the 9 landing pages with the most impressions at positions 8 to 30 in the last 7 days.

## What success looks like

- Week 1: every new post indexed in Google within 3 days of publishing.
- Week 2 to 4: landing pages that gained answer blocks move from positions 50 to 90 into the top 30; first AI citations appear in Bing Copilot or ChatGPT search for branded and long-tail prompts.
- Month 2: top 20 for the checklist keywords; steady daily clicks.
