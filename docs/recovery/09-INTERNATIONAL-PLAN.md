# 09 · International pages plan (owner request, 8 Dec 2026)

The US stays the primary market. International pages are built alongside the US work, under the same rules as the US location pages.

## Structure
| Level | URL pattern | Example | Keyword pattern |
|---|---|---|---|
| Hub | /international | /international | global seo company |
| Country | /{country} | /uk, /australia, /canada, /germany, /uae | seo company {country} |
| Region (state, province, emirate) | /{country}/{region} | /australia/new-south-wales (planned) | seo company {region} |
| City | /{country}/{city} | /uk/london | seo company {city} |

- **Data:** `data/international.ts`; types and rules in `data/international-types.ts`.
- **Template:** `components/pages/IntlView.tsx`.
- **Routes:** `app/[country]` and `app/[country]/[city]`.
- **Sitemaps:** included in /sitemap.xml and /sitemap-locations.xml.
- **Links:** mega menu (Locations > International), footer (Company), llms.txt, and the hub links to every country and city.

## Rules (same as the US pages)
- **Facts:** every number links to an official source opened and checked on the day of writing: national statistics offices, government business population data, the World Bank and Statcounter.
- **Location claims:** no offices, addresses, local teams, clients or reviews are claimed. Schema is Service with areaServed (Country, City or AdministrativeArea), never LocalBusiness.
- **Prices:** shown in US dollars only, the same published plans as everywhere else. No converted prices.
- **Quality bar:** `npm run seo:uniq` requires at least 800 words and at least 60% unique 5-word phrases. It now covers US and international pages together.
- **Results:** each page shows different Search Console reports (field `results`), labeled as not specific to that country.
- **Keywords:** one main keyword per page. No page targets "international seo", which belongs to /services/enterprise-seo.

## Built 8 Dec 2026 (11 pages)
| Page | Words | Unique |
|---|---|---|
| /international (hub) | n/a | n/a |
| /uk | 1,338 | 62.0% |
| /uk/london | 1,268 | 63.6% |
| /australia | 1,340 | 63.4% |
| /australia/sydney | 1,256 | 62.3% |
| /canada | 1,274 | 62.8% |
| /canada/toronto | 1,194 | 62.4% |
| /germany | 1,285 | 64.8% |
| /germany/berlin | 1,208 | 65.3% |
| /uae | 1,162 | 64.7% |

## Next runs (3 to 4 pages per run, after the facts are verified)
1. **Dubai** (/uae/dubai). Blocked on facts: the Dubai Statistics Center and Dubai Economy sites did not return usable pages. It needs an official Dubai population and business licence source.
2. **UK:** Manchester, Birmingham, Scotland (region), Leeds. For Birmingham, check that results for Birmingham, AL do not overlap with the US city plan.
3. **Australia:** Melbourne, Brisbane, New South Wales (region), Perth.
4. **Canada:** Vancouver, Ontario (region), Calgary, Montreal (needs a French content decision).
5. **Germany:** Munich, Hamburg, Frankfurt. German-language versions need an owner decision.
6. **UAE:** Abu Dhabi.
7. **Other markets to consider:** Ireland, New Zealand, Singapore and India, once the first five countries show impressions.

## Kill rule
A city or region page with fewer than 10 impressions after 8 weeks indexed is merged into its country page with a 301, the same as the US rule.

## Owner decisions needed
- **Domain:** Google treats .us as a country-code domain targeted at the US, and its target cannot be changed in Search Console. Pages on bestseocompany.us can still rank abroad, but usually more slowly than local domains (.co.uk, .com.au and so on). Separate country domains would mean buying domains and changing DNS, which is the owner's call.
- **Languages:** can the team deliver German, French (Quebec) or Arabic content? The pages promise neither. Today they say that work happens in English.
- **Keyword volumes:** the SEO data tool is out of credits. The pages use the same "seo company {place}" pattern as the US pages. Volumes need checking once credits are added.
- **Sister sites:** confirm that no sister site targets these international keywords.
