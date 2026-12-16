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

## Built 15 Dec 2026 (4 pages)
| Page | Words | Unique |
|---|---|---|
| /uk/manchester | 1,253 | 71.6% |
| /uk/birmingham | 1,203 | 71.1% |
| /australia/melbourne | 1,292 | 71.9% |
| /australia/brisbane | 1,250 | 69.5% |

Sources: ONS UK business 2026 workbook (Tables 1 and 10), ONS mid-2025 population (MYE2), ABS Counts of Australian Businesses data cube 10 (local government areas, June 2025) and ABS Regional population 2024-25. Birmingham's title and H1 say "UK" to separate it from Birmingham, Alabama, which is not in the US city plan.

## Built 16 Dec 2026 (6 country pages, owner request: "Middle East and India")
| Page | Words | Unique |
|---|---|---|
| /saudi-arabia | 1,249 | 68.7% |
| /qatar | 1,178 | 68.9% |
| /kuwait | 1,141 | 66.7% |
| /oman | 1,128 | 68.2% |
| /bahrain | 1,107 | 65.7% |
| /india | 1,189 | 67.5% |

Sources: World Bank World Development Indicators (population 2025, internet use 2024 or 2025, new businesses registered) read from the World Bank API on 16 Dec 2026, and Statcounter search engine share for November 2026. Arabic copy is described as planned by us and written by a native writer, since Arabic delivery is still an owner decision.

**City pages held (facts could not be verified on 16 Dec):** Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Mumbai, Delhi, Bengaluru, Hyderabad, Chennai. The official sources (Dubai Statistics Center, Statistics Centre Abu Dhabi, GASTAT, Qatar PSA, Press Information Bureau and the MSME Udyam dashboard) are blocked by this workspace's network settings. Once the owner allows them, each city page can be built with verified local figures.

## Next runs (3 to 4 pages per run, after the facts are verified)
1. **Dubai** (/uae/dubai). Blocked on facts: the Dubai Statistics Center and Dubai Economy sites did not return usable pages. It needs an official Dubai population and business licence source.
2. **UK:** Scotland (region), Leeds. (Manchester and Birmingham built 15 Dec.)
3. **Australia:** New South Wales (region), Perth. (Melbourne and Brisbane built 15 Dec.)
4. **Canada:** Vancouver, Ontario (region), Calgary, Montreal (needs a French content decision).
5. **Germany:** Munich, Hamburg, Frankfurt. German-language versions need an owner decision.
6. **UAE:** Abu Dhabi.
7. **Gulf and India cities:** the ten held city pages above.
8. **Other markets to consider:** Ireland, New Zealand and Singapore.

## Kill rule
A city or region page with fewer than 10 impressions after 8 weeks indexed is merged into its country page with a 301, the same as the US rule.

## Owner decisions needed
- **Domain:** Google treats .us as a country-code domain targeted at the US, and its target cannot be changed in Search Console. Pages on bestseocompany.us can still rank abroad, but usually more slowly than local domains (.co.uk, .com.au and so on). Separate country domains would mean buying domains and changing DNS, which is the owner's call.
- **Languages:** can the team deliver German, French (Quebec) or Arabic content? The pages promise neither. Today they say that work happens in English.
- **Keyword volumes:** the SEO data tool is out of credits. The pages use the same "seo company {place}" pattern as the US pages. Volumes need checking once credits are added.
- **Sister sites:** confirm that no sister site targets these international keywords.
