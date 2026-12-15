/**
 * International pages (owner request, 8 Dec 2026). Rules: see data/international-types.ts.
 * Facts verified on the linked source pages on 8 Dec 2026 (Manchester, Birmingham, Melbourne
 * and Brisbane on 15 Dec 2026).
 */
import type { Source } from "./locations";
import type { IntlPage } from "./international-types";

const WB = (code: string, ind: "SP.POP.TOTL" | "IT.NET.USER.ZS" | "IC.BUS.NREG", label: string): Source => ({
  label: `World Bank, World Development Indicators: ${label}`,
  url: `https://data.worldbank.org/indicator/${ind}?locations=${code}`,
});
const SC = (slug: string, name: string): Source => ({
  label: `Statcounter Global Stats, Search Engine Market Share ${name}, November 2026`,
  url: `https://gs.statcounter.com/search-engine-market-share/all/${slug}`,
});

// United Kingdom
const BPE_UK: Source = { label: "UK Government, Business population estimates for the UK and regions 2026", url: "https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release" };
const ONS_RETAIL: Source = { label: "Office for National Statistics, Retail sales, Great Britain: October 2026", url: "https://www.ons.gov.uk/businessindustryandtrade/retailindustry/bulletins/retailsales/latest" };
const ONS_POP: Source = { label: "Office for National Statistics, Population estimates for the UK: mid-2025", url: "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/latest" };
const ONS_POP_TABLE: Source = { label: "Office for National Statistics, Population estimates for the UK, mid-2025 (MYE2 table)", url: "https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/populationandmigration/populationestimates/datasets/populationestimatesforukenglandandwalesscotlandandnorthernireland/mid2025/mye25tablesuk.xlsx" };
const ONS_DEMOG: Source = { label: "Office for National Statistics, Business demography, UK: 2025", url: "https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/businessdemography/latest" };
const ONS_UKBUS: Source = { label: "Office for National Statistics, UK business: activity, size and location: 2026", url: "https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/ukbusinessactivitysizeandlocation/latest" };
const ONS_UKBUS_XLS: Source = { label: "Office for National Statistics, UK business: activity, size and location 2026 workbook, Table 1", url: "https://www.ons.gov.uk/file?uri=/businessindustryandtrade/business/activitysizeandlocation/datasets/ukbusinessactivitysizeandlocation/2026/ukbusinessworkbook2026.xlsx" };
const ONS_UKBUS_T10: Source = { label: "Office for National Statistics, UK business: activity, size and location 2026 workbook, Table 10", url: "https://www.ons.gov.uk/file?uri=/businessindustryandtrade/business/activitysizeandlocation/datasets/ukbusinessactivitysizeandlocation/2026/ukbusinessworkbook2026.xlsx" };

// Australia
const ABS_COUNTS: Source = { label: "Australian Bureau of Statistics, Counts of Australian Businesses, July 2022 to June 2026", url: "https://www.abs.gov.au/statistics/economy/business-indicators/counts-australian-businesses-including-entries-and-exits/latest-release" };
const ABS_COUNTS_XLS: Source = { label: "Australian Bureau of Statistics, Counts of Australian Businesses, July 2022 to June 2026, Data cube 1", url: "https://www.abs.gov.au/statistics/economy/business-indicators/counts-australian-businesses-including-entries-and-exits/jul2022-jun2026/8165DC01.xlsx" };
const ABS_LGA_XLS: Source = { label: "Australian Bureau of Statistics, Counts of Australian Businesses, June 2021 to June 2025, Data cube 10 (local government areas)", url: "https://www.abs.gov.au/statistics/economy/business-indicators/counts-australian-businesses-including-entries-and-exits/jul2021-jun2025/8165DC10.xlsx" };
const ASBFEO: Source = { label: "Australian Small Business and Family Enterprise Ombudsman, Small business population and key issues", url: "https://www.asbfeo.gov.au/small-business-data-portal/small-business-population-and-key-issues" };
const ABS_POP: Source = { label: "Australian Bureau of Statistics, National, state and territory population, March 2026", url: "https://www.abs.gov.au/statistics/people/population/national-state-and-territory-population/latest-release" };
const ABS_REGPOP: Source = { label: "Australian Bureau of Statistics, Regional population, 2024-25", url: "https://www.abs.gov.au/statistics/people/population/regional-population/latest-release" };

// Germany
const DESTATIS_KMU: Source = { label: "Destatis (Federal Statistical Office), 54 % in kleinen und mittleren Unternehmen taetig, 12 August 2026", url: "https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Unternehmen/Kleine-Unternehmen-Mittlere-Unternehmen/aktuell-beschaeftigte.html" };
const DESTATIS_UMSATZ: Source = { label: "Destatis (Federal Statistical Office), SME turnover by sector, 12 August 2026", url: "https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Unternehmen/Kleine-Unternehmen-Mittlere-Unternehmen/aktuell-umsatz.html" };
const DESTATIS_IKT: Source = { label: "Destatis (Federal Statistical Office), Internetnutzung und Online-Einkaeufe im Zeitvergleich", url: "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/IT-Nutzung/Tabellen/internetnutzung-online-einkaeufe-zvgl-mz-ikt.html" };
const DESTATIS_POP: Source = { label: "Destatis (Federal Statistical Office), Bevoelkerungsstand, 22 September 2026", url: "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Bevoelkerungsstand/_inhalt.html" };
const AFS_POP: Source = { label: "Amt fuer Statistik Berlin-Brandenburg, Einwohnerregisterstatistik Berlin, 30 June 2026", url: "https://www.statistik-berlin-brandenburg.de/presse/2026/106-einwohnerregisterstatistik" };
const AFS_UNT: Source = { label: "Amt fuer Statistik Berlin-Brandenburg, Unternehmen (business register), 2015 to 2024", url: "https://www.statistik-berlin-brandenburg.de/wirtschaft/volkswirtschaft/unternehmen/" };
const AFS_GEW_Q3: Source = { label: "Amt fuer Statistik Berlin-Brandenburg, Gewerbemeldungen 3. Quartal 2026 Berlin", url: "https://www.statistik-berlin-brandenburg.de/presse/2026/137-gewerbeanmeldungen-2026-berlin" };
const AFS_GEW: Source = { label: "Amt fuer Statistik Berlin-Brandenburg, Gewerbeanzeigen, 2016 to 2025", url: "https://www.statistik-berlin-brandenburg.de/wirtschaft/volkswirtschaft/gewerbeanzeigen/" };

// Canada
const ISED: Source = { label: "Innovation, Science and Economic Development Canada, Key Small Business Statistics 2025", url: "https://ised-isde.canada.ca/site/sme-research-statistics/en/key-small-business-statistics/key-small-business-statistics-2025" };
const STATCAN_NET: Source = { label: "Statistics Canada, The Daily, Trends in online banking and shopping (Canadian Internet Use Survey, 2022)", url: "https://www150.statcan.gc.ca/n1/daily-quotidien/240321/dq240321b-eng.htm" };
const STATCAN_POP: Source = { label: "Statistics Canada, The Daily, Canada's population estimates: Age and gender, 2026", url: "https://www150.statcan.gc.ca/n1/daily-quotidien/260923/dq260923a-eng.htm" };
const TES: Source = { label: "City of Toronto, Toronto Employment Survey 2025", url: "https://www.toronto.ca/city-government/data-research-maps/research-reports/planning-development/toronto-employment-survey/" };
const TES_SUM: Source = { label: "City of Toronto, Toronto Employment Survey 2025 Summary", url: "https://www.toronto.ca/wp-content/uploads/2025/11/97af-CityPlanning-Toronto-Employment-Survey-Two-Pager-Summary-2025.pdf" };
const TES_BUL: Source = { label: "City of Toronto, Toronto Employment Survey Bulletin 2025", url: "https://www.toronto.ca/wp-content/uploads/2025/11/89a7-CityPlanning-Toronto-Employment-Survey-Bulletin-2025.pdf" };
const TORONTO_CENSUS: Source = { label: "City of Toronto, 2021 Census: Population and Dwelling Counts backgrounder", url: "https://www.toronto.ca/wp-content/uploads/2022/02/92e3-City-Planning-2021-Census-Backgrounder-Population-Dwellings-Backgrounder.pdf" };

export const intlPages: IntlPage[] = [
  // ───────────────────────────── United Kingdom
  {
    slug: "uk",
    kind: "country",
    name: "United Kingdom",
    short: "the UK",
    country: "United Kingdom",
    keyword: "seo company uk",
    title: "SEO Company UK | Best SEO Company",
    metaDescription: "SEO company for UK businesses: local SEO, technical fixes, content and links for Google UK. Published plans from $1,500 a month. Get a free SEO audit.",
    h1: "SEO Company for UK Businesses",
    answer:
      "Best SEO Company helps UK trades, professional firms and online shops rank on Google UK and in the map pack for the towns they serve. A plan covers technical fixes, service and location pages written in British terms, your Google Business Profile, reviews and links from UK sites. Published plans start at $1,500 a month, month to month after a 90-day start. We work remotely and say so openly.",
    marketIntro:
      "The UK has 5.6 million private sector businesses, and almost all of them are small or medium-sized. Most buyers start on Google, so the businesses that rank for their town and their trade take a large share of the enquiries.",
    facts: [
      { stat: "5.6 million", text: "private sector businesses operated in the UK at the start of 2026.", source: BPE_UK },
      { stat: "99.85%", text: "of UK private sector businesses are small and medium-sized enterprises (SMEs).", source: BPE_UK },
      { stat: "60%", text: "of UK private sector employment is in SMEs: 17 million people, with an estimated turnover of 2.78 trillion pounds, half of the total.", source: BPE_UK },
      { stat: "846,000", text: "SMEs work in construction, the largest sector by number of SMEs (15%), ahead of professional, scientific and technical activities at 778,000.", source: BPE_UK },
      { stat: "89.96%", text: "of searches in the UK went through Google in November 2026. Bing was second at 7.01%.", source: SC("united-kingdom", "United Kingdom") },
      { stat: "29.2%", text: "of retail sales in Great Britain were made online in October 2026.", source: ONS_RETAIL },
    ],
    industries: [
      { slug: "contractor-seo", why: "Construction has more SMEs than any other UK sector. Builders and trades compete for every search that names a town, a postcode area or a job like an extension or a loft conversion." },
      { slug: "accountant-seo", why: "Professional, scientific and technical activities are the second largest SME sector in the UK. Accountancy firms win clients who search for a specialist near them and compare reviews before they enquire." },
      { slug: "law-firm-seo", why: "Solicitors sit in the same professional services sector. Legal searches in the UK use their own words, such as solicitor, conveyancing and no win no fee, so pages need British legal terms, not US ones." },
    ],
    searchNotes: [
      { title: "British words, not American ones", body: "UK buyers search for a solicitor, an estate agent, a builder for an extension or a boiler repair. A site written in US English, with US terms and US spelling, reads as foreign and ranks for the wrong phrases. We write and optimise pages in the words your customers type." },
      { title: "Towns, boroughs and postcode areas", body: "People search by town, borough or postcode area as often as by city. A plumber in south London competes in Croydon and Bromley, not across all of London. We track rankings across the places you serve and build pages for the main ones." },
      { title: "Reviews live on several platforms", body: "Google reviews matter most for the map pack, but UK buyers also check Trustpilot and, for trades, platforms such as Checkatrade. We help you keep reviews coming in where your customers look, without breaking any platform's rules." },
      { title: "Bing is small but not zero", body: "Google handles about nine in ten UK searches. Bing handles about seven in a hundred and also feeds some AI assistants, so we verify your site there too. It takes an hour and keeps every door open." },
    ],
    offer: [
      { title: "Local SEO for UK towns", body: "Map pack tracking across your service area, location pages for the towns and boroughs that matter, and citations in UK directories.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Categories, services, photos, posts and a review routine that works for UK customers.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Speed, mobile, indexing and structured data fixes, plus hreflang if you also run a US or Irish version of your site.", href: "/services/technical-seo" },
      { title: "Links from UK sites", body: "Earned mentions from UK publications, trade bodies and local organisations, never paid link schemes.", href: "/services/link-building" },
    ],
    areas: ["London", "Manchester", "Birmingham", "Leeds", "Glasgow", "Edinburgh", "Bristol", "Liverpool", "Cardiff", "Belfast"],
    areasNote: "We work with businesses anywhere in England, Scotland, Wales and Northern Ireland. These are some of the cities we can target for you:",
    results: ["14", "03"],
    faqs: [
      { q: "Do you work with UK businesses?", a: "Yes. The US is our main market, and we take on UK businesses too. Audits, strategy calls and monthly reports all happen online." },
      { q: "Do you have an office in the UK?", a: "No. We work remotely and do not claim a UK address or a UK team. We research your market from live Google UK results and write your pages in British English." },
      { q: "How much does SEO cost for a UK business?", a: "Our published plans are priced in US dollars: Starter from $1,500 a month and Growth from $3,500 a month, with custom pricing for larger programmes. After a 90-day start, every plan is month to month." },
      { q: "Can you help me rank in several UK towns?", a: "Yes. Rankings change from one town and borough to the next, so we track your position in each area you serve and build a location page with real local detail for the main ones." },
      { q: "How long does SEO take in the UK?", a: "Profile, review and technical fixes can show movement within weeks. New service and location pages usually take three to six months to rank steadily, and London takes longer than smaller cities." },
    ],
    updated: "2026-12-08",
  },
  {
    slug: "london",
    parent: "uk",
    kind: "city",
    name: "London",
    short: "London",
    country: "United Kingdom",
    keyword: "seo company london",
    title: "SEO Company London | Best SEO Company",
    metaDescription: "SEO company for London businesses: borough-level local SEO, technical SEO, content and links. Published plans from $1,500 a month. Free SEO audit.",
    h1: "SEO Company in London",
    answer:
      "Best SEO Company helps London firms, trades and online businesses rank in some of the most crowded search results in Europe. We work borough by borough for local services and market-wide for professional and digital firms, with technical fixes, strong service pages, your Google Business Profile and links from real UK sites. Published plans start at $1,500 a month, month to month after a 90-day start.",
    marketIntro:
      "London has more private sector businesses than any other part of the UK, and more of them start every year. For a buyer that means choice. For you it means page one is full of competitors who have been working on their SEO for years.",
    facts: [
      { stat: "1.01 million", text: "private sector businesses operated in London at the start of 2026, the most of any UK region or country.", source: BPE_UK },
      { stat: "12.7%", text: "was London's business birth rate in 2025, the highest of any UK region, with about 77,000 business births.", source: ONS_DEMOG },
      { stat: "3,370", text: "London businesses showed high growth in 2025, more than in any other region, a high-growth rate of 6.1%.", source: ONS_DEMOG },
      { stat: "110,470", text: "VAT or PAYE registered London businesses work in professional, scientific and technical activities, the largest group, with construction (62,995) and information and communication (62,915) close together behind.", source: ONS_UKBUS_XLS },
      { stat: "553,000", text: "London businesses were registered for VAT or PAYE in 2026, 19.8% of the UK total, after the largest increase of any region (2.6%).", source: ONS_UKBUS },
      { stat: "9,122,909", text: "people lived in London in the mid-2025 estimate.", source: ONS_POP_TABLE },
    ],
    industries: [
      { slug: "law-firm-seo", why: "Professional, scientific and technical firms are the largest group of London businesses. Law firms compete on specialist pages, clear fee guidance and reviews, often for searches that name a practice area and a borough." },
      { slug: "contractor-seo", why: "Construction is joint second by number of London businesses. Builders and trades win work through searches for a job plus a borough, and through the map pack on mobile." },
      { slug: "saas-seo", why: "Information and communication businesses are as numerous as construction firms in London. Software and digital companies need content that ranks for problems their buyers search for, not only their product name." },
    ],
    searchNotes: [
      { title: "Borough by borough", body: "A London map pack changes from one borough to the next. A business in Islington rarely shows for searches made in Wimbledon. We pick the boroughs and areas you can serve well and build pages and profile signals for those, instead of chasing all of London at once." },
      { title: "New competitors every year", body: "With the highest business birth rate in the UK, London sees tens of thousands of new businesses a year. Rankings that held last year need fresh content, reviews and links to hold this year." },
      { title: "Professional buyers compare carefully", body: "People hiring a solicitor, an accountant or an agency in London read several sites before they get in touch. Specific service pages, named people, clear process and real examples of work turn that research into enquiries." },
      { title: "AI answers and the City", body: "London buyers increasingly start with AI Overviews or ChatGPT for business questions. Clear answers near the top of your pages and consistent details across the web help those tools describe you correctly." },
    ],
    offer: [
      { title: "Borough-level local SEO", body: "Map pack tracking on a grid across the boroughs you serve, plus pages for the areas that bring the most work.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Fast, crawlable pages with clean structured data, so every page you publish can compete.", href: "/services/technical-seo" },
      { title: "Authority and links", body: "Earned links from UK publications and industry sites, which crowded London results reward most.", href: "/services/link-building" },
      { title: "AI search visibility", body: "Answer-first content and consistent business details for AI Overviews and assistant answers.", href: "/services/answer-engine-optimization" },
    ],
    areas: ["Westminster", "Camden", "Islington", "Hackney", "Southwark", "Canary Wharf", "Croydon", "Richmond", "Wimbledon", "Stratford"],
    areasNote: "We work with businesses across Greater London. These are some of the areas we can target for you:",
    results: ["09", "08"],
    faqs: [
      { q: "Do you have a London office?", a: "No. We serve London businesses remotely and say so openly. Audits, calls and reports all happen online, and we never list a fake address on your profile or ours." },
      { q: "How much does SEO cost in London?", a: "Our plans start at $1,500 a month (Starter) and $3,500 a month (Growth), priced in US dollars, with custom pricing for larger programmes. London's crowded results often need the Growth plan's extra content and link building." },
      { q: "Can a small business rank in London?", a: "Yes, if it picks its ground. A small firm rarely ranks across all of London, but it can lead the map pack in the boroughs it serves and rank for specific services that large competitors ignore." },
      { q: "How long does SEO take in London?", a: "Profile and technical fixes can show movement within weeks. New pages in competitive London niches usually take four to six months or more, depending on how established the competitors are." },
    ],
    updated: "2026-12-08",
  },

  {
    slug: "manchester",
    parent: "uk",
    kind: "city",
    name: "Manchester",
    short: "Manchester",
    country: "United Kingdom",
    keyword: "seo company manchester",
    title: "SEO Company Manchester | Best SEO Company",
    metaDescription: "SEO company for Manchester businesses: local SEO by district, technical SEO, content and links. Published plans from $1,500 a month. Free SEO audit.",
    h1: "SEO Company in Manchester",
    answer:
      "Manchester firms, venues and trades use Best SEO Company to turn Google and AI search into steady enquiries. Our work covers district service pages, technical repairs, a well kept Google Business Profile and links earned from British websites. Three quarters of Manchester businesses employ fewer than five people, so every pound of budget goes to searches with buying intent first. Pricing is published: Starter is $1,500 a month after a 90-day start.",
    marketIntro:
      "Manchester is the business centre of the North West, and Greater Manchester holds more than a hundred thousand registered businesses. Most of them are small firms chasing identical local searches, which makes a clear, well built website one of the cheapest ways to stand out.",
    facts: [
      { stat: "24,550", text: "VAT or PAYE based enterprises traded in the Manchester city council area in 2026.", source: ONS_UKBUS_XLS },
      { stat: "108,685", text: "VAT or PAYE based enterprises traded across Greater Manchester as a whole in 2026.", source: ONS_UKBUS_XLS },
      { stat: "4,455", text: "Manchester enterprises sit in professional, scientific and technical activities, more than any other group. Retail (2,915) and accommodation and food services (2,035) come next.", source: ONS_UKBUS_XLS },
      { stat: "76%", text: "of Manchester enterprises (18,690) have between zero and four employees.", source: ONS_UKBUS_T10 },
      { stat: "588,256", text: "residents made up the Manchester council area population at mid-2025.", source: ONS_POP_TABLE },
    ],
    industries: [
      { slug: "accountant-seo", why: "More Manchester enterprises do professional, scientific and technical work than anything else. For an accountancy practice that means dozens of rivals within a mile, so pages for each specialism, visible qualifications and recent client reviews decide who is shortlisted." },
      { slug: "restaurant-seo", why: "Over two thousand Manchester enterprises run kitchens, bars or rooms. Diners pick from Google Maps on a phone, so current opening times, readable menus, plenty of photos and fresh reviews do most of the selling." },
      { slug: "contractor-seo", why: "Construction accounts for nearly 1,900 firms inside the city and over 13,000 across Greater Manchester. A roofer or builder gets most calls from the map pack for jobs like loft conversion Stockport or extension Sale." },
    ],
    industriesNote: "matched to the largest business groups in Manchester and Greater Manchester",
    searchNotes: [
      { title: "City centre versus the boroughs", body: "Searches made in the Northern Quarter, Salford or Stockport return different map results. Anyone serving the whole conurbation needs separate landing pages and listing signals for each area covered, not one page that says Greater Manchester." },
      { title: "Small firms, big competitors", body: "Most Manchester companies are micro businesses up against national chains and comparison sites on page one. They win by owning narrow searches with clear intent, such as a service plus a district, rather than broad terms." },
      { title: "Reviews decide close calls", body: "When several Manchester firms offer an identical service at similar prices, searchers choose whoever has recent, detailed reviews and a straight answer to their question. A simple review routine tips that choice your way." },
      { title: "AI answers for local questions", body: "People now ask AI assistants which accountant, builder or restaurant to try in Manchester. Consistent business details everywhere online, answer first service pages and genuine reviews raise the chance that you are named." },
    ],
    offer: [
      { title: "District level local SEO", body: "Grid based map pack tracking across Ancoats, Salford, Didsbury or wherever you trade, and a landing page for each district worth winning.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Categories, services, photos and posts set up properly, with a simple review habit your team can keep up.", href: "/services/google-business-profile-seo" },
      { title: "Technical clean up", body: "Broken redirects, slow templates and missing schema fixed first, because content cannot rank on a site Google struggles to read.", href: "/services/technical-seo" },
      { title: "Small business SEO", body: "A focused plan for firms with a small team: the handful of pages most likely to bring Manchester enquiries, done first.", href: "/services/small-business-seo" },
    ],
    areas: ["City Centre", "Northern Quarter", "Ancoats", "Spinningfields", "Salford", "Trafford", "Stockport", "Didsbury", "Chorlton", "Oldham"],
    areasNote: "Our Manchester work reaches the ten boroughs of Greater Manchester. Typical target areas include:",
    results: ["07"],
    faqs: [
      { q: "Is your team in Manchester?", a: "Our strategists work remotely, not from a Manchester office, and we are upfront about it. Strategy calls run on video, reports arrive by email, and no invented local address ever goes on your listing." },
      { q: "Which plan suits a Manchester firm?", a: "Most single site firms in the city begin on Starter at $1,500 a month. Growth at $3,500 a month adds more content and link building for crowded sectors. Both are billed in US dollars." },
      { q: "Can you help us rank in Salford, Trafford or Stockport too?", a: "Yes. We plan pages and profile work for each borough you serve, so you can compete around the city as well as in the centre." },
      { q: "What moves first for a Manchester business?", a: "Profile changes and technical repairs tend to show up in weeks. Fresh service pages often need three to six months, longer where rivals have years of links behind them." },
      { q: "Do you write for British English searches?", a: "Yes. Pages use British spelling and the words Manchester customers type, such as solicitor, joiner or postcode, so they match how people actually search." },
    ],
    updated: "2026-12-15",
  },
  {
    slug: "birmingham",
    parent: "uk",
    kind: "city",
    name: "Birmingham",
    short: "Birmingham",
    country: "United Kingdom",
    keyword: "seo company birmingham",
    title: "SEO Company Birmingham UK | Best SEO Company",
    metaDescription: "SEO company for Birmingham, UK businesses: local SEO, technical SEO, content and links. Published plans from $1,500 a month. Free 40-point SEO audit.",
    h1: "SEO Company in Birmingham, UK",
    answer:
      "For Birmingham, UK firms, Best SEO Company turns search demand into calls and bookings. Trades, clinics and shops get district level work; professional firms get city wide pages; everyone gets technical fixes, a sharper Google Business Profile and earned British links. No UK local authority has more residents than Birmingham, so there is plenty of demand to capture. Starter costs $1,500 a month and every plan is published.",
    marketIntro:
      "Birmingham is the biggest local authority in the UK by population and home to almost forty thousand registered businesses. Demand is large, yet most rivals are small local firms that rarely invest in SEO properly, which leaves room for a business that does.",
    facts: [
      { stat: "1,176,960", text: "residents lived in Birmingham at mid-2025, the biggest population of any UK local authority.", source: ONS_POP_TABLE },
      { stat: "38,605", text: "VAT or PAYE based enterprises traded in Birmingham during 2026.", source: ONS_UKBUS_XLS },
      { stat: "5,245", text: "Birmingham enterprises carry out professional, scientific and technical work, the biggest single group. Retail (4,695) and construction (3,795) are second and third.", source: ONS_UKBUS_XLS },
      { stat: "78%", text: "of Birmingham enterprises (30,070) have no more than four employees.", source: ONS_UKBUS_T10 },
      { stat: "2,900", text: "Birmingham enterprises operate in health.", source: ONS_UKBUS_XLS },
    ],
    industries: [
      { slug: "contractor-seo", why: "Close to 3,800 Birmingham businesses build, repair or fit out. Homeowners in Harborne or Sutton Coldfield call the first credible firm in the map pack, which rewards complete profiles and job photos." },
      { slug: "medical-seo", why: "Around 2,900 Birmingham businesses provide health services. Private clinics, physios and dentists fill diaries with a page per treatment, clear prices where possible and reviews that mention the treatment by name." },
      { slug: "law-firm-seo", why: "Professional and technical services lead Birmingham's business count. Solicitors there compete hardest on conveyancing, family and employment work, so one strong page per practice area, real fee information and named lawyers make the difference." },
    ],
    industriesNote: "matched to large business groups in Birmingham",
    searchNotes: [
      { title: "Birmingham, UK or Birmingham, Alabama", body: "Google usually shows UK results to UK searchers, but some national and AI answers mix the two cities. UK phone numbers, postcodes, local landmarks and British links all tell search engines which Birmingham you serve." },
      { title: "A big city made of districts", body: "Searches from Edgbaston, Erdington or Solihull return different map packs. Start with the districts where your team can reach customers quickly, rank there, then spread outwards." },
      { title: "Retail and services on the high street", body: "With nearly 4,700 retail businesses, shoppers compare opening hours, stock and reviews on Google before visiting. An accurate profile and quick product or service pages turn those searches into footfall." },
      { title: "Small teams need focus", body: "Most Birmingham firms have fewer than five staff. Budget goes on the few pages and searches most likely to bring enquiries, and reports show calls and leads, not vanity numbers." },
    ],
    offer: [
      { title: "Local SEO by district", body: "Map rankings checked street by street across your Birmingham patch, with district pages for Digbeth, Moseley or wherever enquiries come from.", href: "/services/local-seo" },
      { title: "Site health", body: "Crawl errors, duplicate pages and slow mobile templates fixed, so Google can index everything you publish.", href: "/services/technical-seo" },
      { title: "Authority and links", body: "Coverage from Midlands publications, local organisations and trade bodies, earned rather than bought.", href: "/services/link-building" },
      { title: "Profile management", body: "Every location listed accurately, with services, photos and a review request sent after every visit or project.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["City Centre", "Jewellery Quarter", "Digbeth", "Edgbaston", "Harborne", "Moseley", "Erdington", "Selly Oak", "Sutton Coldfield", "Solihull"],
    areasNote: "Our Birmingham work reaches across the West Midlands. Districts we often target include:",
    results: ["01"],
    faqs: [
      { q: "Where is your team based?", a: "Our strategists work remotely rather than from a Birmingham office, and we tell every client so. Calls happen on video, reports come by email, and no invented address is ever added to your listing." },
      { q: "What will SEO cost a Birmingham business?", a: "Starter is $1,500 a month and Growth is $3,500 a month, billed in US dollars, while Scale is quoted per project. After the first 90 days every plan runs month to month." },
      { q: "Will Birmingham, Alabama results get mixed up with ours?", a: "UK searchers mostly see UK results. We still add clear UK signals to your site and profile, such as postcodes, local areas and British links, so Google and AI tools match you to the right city." },
      { q: "When do Birmingham clients see movement?", a: "Listing and technical changes can lift map rankings within weeks. Brand new pages in busy Birmingham sectors usually need a full quarter or two before they hold a top spot." },
      { q: "Can you handle several West Midlands locations?", a: "Yes. Each branch gets its own profile, its own page and its own map tracking, so Solihull and Wolverhampton sites do not compete with each other." },
    ],
    updated: "2026-12-15",
  },

  // ───────────────────────────── Australia
  {
    slug: "australia",
    kind: "country",
    name: "Australia",
    short: "Australia",
    country: "Australia",
    keyword: "seo company australia",
    title: "SEO Company Australia | Best SEO Company",
    metaDescription: "SEO company for Australian businesses: local SEO, Google Business Profile, technical fixes and content. Plans from $1,500 USD a month. Free SEO audit.",
    h1: "SEO Company for Australian Businesses",
    answer:
      "Best SEO Company helps Australian tradies, property businesses, professional firms and online stores rank on Google and in the map pack across the suburbs and regions they serve. You get technical fixes, service and suburb pages in Australian English, Google Business Profile work, reviews and links from Australian sites. Published plans start at $1,500 a month in US dollars, month to month after a 90-day start.",
    marketIntro:
      "Australia had 2.8 million actively trading businesses in mid-2026, and the count is still growing. Nearly all are small, and most of their customers find them through Google.",
    facts: [
      { stat: "2,814,778", text: "actively trading businesses operated in Australia at 30 June 2026, 996,203 of them employing staff.", source: ABS_COUNTS },
      { stat: "97%", text: "of actively trading businesses have fewer than 20 employees. There were 2,741,087 small businesses at 30 June 2026.", source: ASBFEO },
      { stat: "460,461", text: "new businesses entered the market in 2025-26, and the total grew by 3.1% (85,130).", source: ABS_COUNTS },
      { stat: "478,651", text: "businesses work in construction, the largest industry by count, ahead of professional, scientific and technical services (366,289) and rental, hiring and real estate (319,717).", source: ABS_COUNTS_XLS },
      { stat: "87.59%", text: "of searches in Australia went through Google in November 2026. Bing was second at 9.42%.", source: SC("australia", "Australia") },
      { stat: "27,921,150", text: "people lived in Australia at 31 March 2026, after growth of 1.4% over the year.", source: ABS_POP },
    ],
    industries: [
      { slug: "contractor-seo", why: "Construction is the largest Australian industry by number of businesses. Builders and tradies compete for searches that name a suburb and a job, and most of those calls go to the map pack." },
      { slug: "accountant-seo", why: "Professional, scientific and technical services are the second largest industry. Accountants and advisers win clients through trust signals such as reviews, qualifications and clear answers to tax questions." },
      { slug: "real-estate-seo", why: "Rental, hiring and real estate services rank third by business count. Agencies compete on suburb pages, appraisal searches and reviews, not only on the big property portals." },
    ],
    searchNotes: [
      { title: "Suburbs decide the map pack", body: "Australians search by suburb, and the map pack changes from one suburb to the next. We track your rankings across the suburbs you service and build pages for the ones that bring work, with real local detail rather than a swapped name." },
      { title: "Australian words and spelling", body: "Buyers search for a tradie, a sparky, a conveyancer or an accountant for a tax return. Pages written in Australian English, with local terms and prices in Australian context, match those searches and read as local." },
      { title: "Bing matters more than in many markets", body: "Bing handled almost one in ten Australian searches in November 2026, more than in the UK or Germany. We verify and track your site in Bing Webmaster Tools as well as Google Search Console." },
      { title: "Platforms are not the whole picture", body: "Disputes with digital platforms were the most common issue small businesses brought to the federal Small Business Ombudsman in 2025-26. Your own website and Google Business Profile are the channels you control, so they should carry your best pages and reviews." },
    ],
    offer: [
      { title: "Local SEO by suburb", body: "Map pack tracking across your service area, suburb pages for the areas that matter and citations in Australian directories.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "The right primary category for your trade, service areas drawn around real suburbs, job photos and a habit of asking every happy customer for a review.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Core Web Vitals on mobile networks, clean indexing and hreflang if the same brand also sells into New Zealand or the US.", href: "/services/technical-seo" },
      { title: "Content that answers buyers", body: "Quote, cost and how-long questions answered in plain Australian English, so tradies and firms win the research stage too.", href: "/services/small-business-seo" },
    ],
    areas: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast", "Canberra", "Newcastle", "Hobart", "Darwin"],
    areasNote: "We work with businesses in every Australian state and territory. These are some of the cities we can target for you:",
    results: ["02", "13"],
    faqs: [
      { q: "Do you take on clients in Australia?", a: "Yes. Most of our clients are American, and Australian businesses are welcome too. You get the same free audit, a written plan and a monthly report, delivered over video calls and email." },
      { q: "Is there an Australian team or address?", a: "There is not, and we will not pretend otherwise on your profile or ours. Keyword and competitor research is done on google.com.au results for the suburbs you service." },
      { q: "What does SEO cost in Australian terms?", a: "Plans are billed in US dollars, so the Australian dollar amount moves with the exchange rate. Starter is $1,500 USD a month and Growth is $3,500 USD a month. After the first 90 days you can stop at any month end." },
      { q: "Can you help me rank in several suburbs?", a: "Yes. We track your map pack position in each suburb you service and build pages with real local detail for the main ones. The Growth plan is built for businesses covering several areas." },
      { q: "How long does SEO take in Australia?", a: "Profile and review improvements can lift map pack visibility within a few weeks. New service and suburb pages usually take three to six months to rank steadily, and the biggest cities take longer." },
    ],
    updated: "2026-12-08",
  },
  {
    slug: "sydney",
    parent: "australia",
    kind: "city",
    name: "Sydney",
    short: "Sydney",
    country: "Australia",
    keyword: "seo company sydney",
    title: "SEO Company Sydney | Best SEO Company",
    metaDescription: "SEO company for Sydney businesses: suburb-level local SEO, technical SEO, content and links. Published plans from $1,500 USD a month. Free audit.",
    h1: "SEO Company in Sydney",
    answer:
      "Best SEO Company helps Sydney professional firms, property businesses and trades rank in Google across the suburbs and regions of the city, from the CBD to Western Sydney. A plan covers technical fixes, service and suburb pages, Google Business Profile work, reviews and links from Australian sites. Published plans start at $1,500 a month in US dollars, month to month after a 90-day start.",
    marketIntro:
      "Greater Sydney is home to 5.6 million people and keeps growing. New South Wales added more businesses in 2025-26 than any other state, so the competition for local searches grows every year too.",
    facts: [
      { stat: "5,638,830", text: "people lived in Greater Sydney at 30 June 2025, after growth of 75,230 (1.4%) in 2024-25.", source: ABS_REGPOP },
      { stat: "78,400", text: "people arrived through net overseas migration to Greater Sydney in 2024-25, the main driver of its growth.", source: ABS_REGPOP },
      { stat: "942,658", text: "businesses were actively trading in New South Wales at 30 June 2026, after a rise of 26,057, the largest increase of any state or territory.", source: ABS_COUNTS_XLS },
      { stat: "85,193", text: "businesses were registered in the City of Sydney council area at June 2025.", source: ABS_LGA_XLS },
      { stat: "18,661", text: "City of Sydney businesses work in professional, scientific and technical services, the largest group, ahead of financial and insurance services (14,993) and rental, hiring and real estate (14,809).", source: ABS_LGA_XLS },
    ],
    industriesNote: "Matched to the industries with the most businesses in the City of Sydney council area.",
    industries: [
      { slug: "law-firm-seo", why: "Professional, scientific and technical services are the largest group of businesses in the City of Sydney. Law firms compete on practice-area pages, clear fee guidance and reviews." },
      { slug: "financial-services-seo", why: "Financial and insurance services are the second largest group in the City of Sydney. Advisers and brokers need pages that answer specific money questions and show credentials clearly." },
      { slug: "real-estate-seo", why: "Rental, hiring and real estate services are a close third. Agencies win listings through suburb pages and appraisal searches, alongside the big property portals." },
    ],
    searchNotes: [
      { title: "A city of many centres", body: "Sydney is not one market. The CBD, Parramatta, the North Shore, the Eastern Suburbs and Western Sydney each have their own competitors and map pack results. We focus your pages and profile on the centres you actually serve." },
      { title: "Growth from overseas", body: "Net overseas migration drives most of Greater Sydney's growth, so every year brings customers who are new to the city and search for providers from scratch. If you serve them in another language, pages in that language can win searches that English-only competitors never see." },
      { title: "Professional and finance buyers research first", body: "With so many professional and financial firms in the city, buyers compare several sites before they call. Named people, specific services and clear next steps decide who gets the enquiry." },
      { title: "Property searches start local", body: "People search for an agent, a strata manager or a property manager by suburb. Suburb pages with real market detail and recent reviews compete where the portals do not." },
    ],
    offer: [
      { title: "Local SEO by area", body: "Map pack tracking on a grid across the Sydney areas you serve, and suburb pages for the ones that bring work.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Fast, crawlable pages with clean structured data, so search engines and AI tools understand every service.", href: "/services/technical-seo" },
      { title: "Authority and links", body: "Earned links from Australian publications and industry sites, which competitive Sydney results reward.", href: "/services/link-building" },
      { title: "Google Business Profile", body: "A profile per office or service area, with Sydney suburbs listed correctly and a review request built into how you finish each job.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Sydney CBD", "Parramatta", "North Sydney", "Chatswood", "Bondi", "Surry Hills", "Penrith", "Liverpool", "Hornsby", "Sutherland Shire"],
    areasNote: "We work with businesses across Greater Sydney. These are some of the areas we can target for you:",
    results: ["04", "15"],
    faqs: [
      { q: "Do you meet Sydney clients in person?", a: "No. We have no Sydney office and work entirely online, which keeps the price the same as everywhere else. Strategy calls run on video at a time that suits you." },
      { q: "Which plan suits a Sydney firm?", a: "A single-site business in one area can start on Starter at $1,500 USD a month. Law, finance and property firms competing across several Sydney centres usually need Growth at $3,500 USD a month for the extra content and links." },
      { q: "Can you help me rank in Western Sydney and the CBD?", a: "Yes. We track your position in each area separately and build pages with real local detail for the ones you serve. Ranking in both usually means a page and profile signals for each." },
      { q: "When will a Sydney business see results?", a: "Map pack gains from profile work often show in the first month. Competitive CBD and North Shore terms can take half a year of steady content and links before they hold a first-page spot." },
    ],
    updated: "2026-12-08",
  },

  {
    slug: "melbourne",
    parent: "australia",
    kind: "city",
    name: "Melbourne",
    short: "Melbourne",
    country: "Australia",
    keyword: "seo company melbourne",
    title: "SEO Company Melbourne | Best SEO Company",
    metaDescription: "SEO company for Melbourne businesses: suburb-level local SEO, technical SEO, content and links. Published plans from $1,500 USD a month. Free audit.",
    h1: "SEO Company in Melbourne",
    answer:
      "Melbourne advisers, hospitality venues and service firms work with Best SEO Company to be found on Google and named in AI answers. We write pages for the suburbs and services that pay, repair technical faults, tidy your Google Business Profile and win coverage on Australian websites. No other Australian capital added as many residents in 2024-25, so new customers are searching all the time. Starter is $1,500 USD monthly.",
    marketIntro:
      "Greater Melbourne added more people than any other Australian capital in the latest year, most of them from overseas. Each newcomer has to find a GP, an accountant, a cafe and a tradie from scratch, and nearly all of that hunting starts on a phone.",
    facts: [
      { stat: "5,435,590", text: "residents made up Greater Melbourne's estimated population on 30 June 2025. The 2024-25 rise of 105,030 (2.0%) was bigger than in any other capital.", source: ABS_REGPOP },
      { stat: "81,168", text: "was Greater Melbourne's net overseas migration in 2024-25, the highest overseas gain among Australia's capitals.", source: ABS_REGPOP },
      { stat: "46,783", text: "businesses were counted inside the City of Melbourne local government area in June 2025.", source: ABS_LGA_XLS },
      { stat: "10,002", text: "of those City of Melbourne businesses provide professional, scientific and technical services. Financial and insurance services (7,356) and rental, hiring and real estate (6,922) rank next.", source: ABS_LGA_XLS },
      { stat: "2,962", text: "City of Melbourne businesses work in accommodation and food services, and 1,203 of them employ five or more people.", source: ABS_LGA_XLS },
    ],
    industries: [
      { slug: "accountant-seo", why: "Ten thousand City of Melbourne firms sell professional expertise. Accounting practices stand out with a page for each client type, such as sole traders, SMSF trustees or property investors, plus reviews that describe the outcome." },
      { slug: "financial-services-seo", why: "Finance and insurance is the next biggest group in the council area. Mortgage brokers and planners earn trust with licence details on show, worked examples and calculators that answer the question being typed." },
      { slug: "restaurant-seo", why: "Close to three thousand City of Melbourne businesses serve food or offer rooms. Laneway cafes and hotels alike win bookings from Maps listings with current hours, readable menus and new photos each season." },
    ],
    industriesNote: "matched to large business groups in the City of Melbourne",
    searchNotes: [
      { title: "Inner city and growth corridors", body: "The CBD, Southbank and Fitzroy behave very differently from the booming outer west and north. Serving both calls for separate pages and listings, since map results shift from one suburb to the next." },
      { title: "Newcomers search from zero", body: "Overseas arrivals account for most of Greater Melbourne's growth. People new to Victoria have no favourite provider yet, so clear pages, accurate listings and content in the languages your customers speak can win them early." },
      { title: "Hospitality lives on Maps", body: "Diners choose from the map pack and reviews on their phone. Up to date hours, a menu Google can parse and a review request after each booking matter more than a homepage slogan." },
      { title: "Advice buyers do their homework", body: "People choosing an accountant or financial adviser compare several websites before calling. Named advisers, specific services, fees where you can share them and an obvious next step turn that comparison into an enquiry." },
    ],
    offer: [
      { title: "Suburb by suburb rankings", body: "A tracking grid laid over Richmond, Box Hill, Footscray or any suburb you serve, with a dedicated page wherever demand justifies one.", href: "/services/local-seo" },
      { title: "Technical foundations", body: "Core Web Vitals, crawl paths and schema sorted, so Google and AI assistants can read every service you offer.", href: "/services/technical-seo" },
      { title: "AI search visibility", body: "Short, direct answers in the opening lines of each page and identical business details across the web, so assistants describe you accurately.", href: "/services/answer-engine-optimization" },
      { title: "Listings per venue", body: "Each venue or office gets a complete Google profile, the right categories and a fresh set of photos and posts.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Melbourne CBD", "Southbank", "Docklands", "Fitzroy", "Richmond", "St Kilda", "South Yarra", "Box Hill", "Footscray", "Werribee"],
    areasNote: "Our Melbourne work spans the inner city and the outer growth suburbs. Places we often target:",
    results: ["16"],
    faqs: [
      { q: "Are you based in Melbourne?", a: "No. Our strategists work remotely and we say so at the start. Everything from the audit to the monthly report is handled online, and we never invent a Victorian street address for anyone." },
      { q: "What do your plans cost in Australian terms?", a: "We publish prices in US dollars only: Starter is $1,500 USD and Growth is $3,500 USD per month, and Scale is quoted per project. Your bank converts at the rate on the day." },
      { q: "Can you help a cafe or restaurant in Melbourne?", a: "Yes. For venues most of the work is the Google listing, reviews, photos, menus and fast mobile pages, with a page per venue when you run more than one." },
      { q: "How quickly can a Melbourne business see results?", a: "Listing improvements often lift map rankings inside a month. Crowded CBD and advice sector searches usually need two quarters of steady publishing and link earning." },
      { q: "Can you target customers who search in other languages?", a: "We can plan pages for languages your customers use, provided your team can supply or check the translated copy. Our own work and reports are in English." },
    ],
    updated: "2026-12-15",
  },
  {
    slug: "brisbane",
    parent: "australia",
    kind: "city",
    name: "Brisbane",
    short: "Brisbane",
    country: "Australia",
    keyword: "seo company brisbane",
    title: "SEO Company Brisbane | Best SEO Company",
    metaDescription: "SEO company for Brisbane businesses: local SEO by suburb, technical SEO, content and links. Published plans from $1,500 USD a month. Free SEO audit.",
    h1: "SEO Company in Brisbane",
    answer:
      "Brisbane tradies, property firms, clinics and practices hire Best SEO Company to win more jobs through Google and AI search. We aim at the suburbs you cover, clear technical problems, build service pages that answer real questions, strengthen your Google listing and earn Australian links. Brisbane's council area counts more registered businesses than the City of Sydney, so standing out takes a plan. Starter is $1,500 USD monthly.",
    marketIntro:
      "Brisbane is growing in two ways at once: people arrive from overseas and from other Australian states. That steady stream of new residents, plus a council area with almost 146,000 registered businesses, makes local search both busy and worth winning.",
    facts: [
      { stat: "2,833,524", text: "people called Greater Brisbane home on 30 June 2025. Its 2024-25 increase of 58,223 (2.1%) was the second fastest rate among capitals, behind only Perth.", source: ABS_REGPOP },
      { stat: "11,077", text: "more people moved to Greater Brisbane from other parts of Australia than left in 2024-25. Only Brisbane and Perth gained residents this way.", source: ABS_REGPOP },
      { stat: "145,916", text: "businesses were counted in the Brisbane City Council area in June 2025, about 1.7 times the City of Sydney figure of 85,193.", source: ABS_LGA_XLS },
      { stat: "26,208", text: "Brisbane City businesses deliver professional, scientific and technical services, the top category. Rental, hiring and real estate (19,638) and construction (18,377) follow.", source: ABS_LGA_XLS },
      { stat: "15,180", text: "Brisbane City businesses provide health care and social assistance.", source: ABS_LGA_XLS },
    ],
    industries: [
      { slug: "real-estate-seo", why: "Almost twenty thousand Brisbane City businesses rent, hire or sell property. Agents win appraisal requests with a page per suburb showing recent sales commentary, not just a listings feed copied from the portals." },
      { slug: "contractor-seo", why: "More than 18,000 Brisbane City businesses build or renovate. Homeowners in Chermside or Carindale ring whoever looks most credible in the map pack, so job photos, licence numbers and fresh reviews pay off." },
      { slug: "law-firm-seo", why: "Brisbane's largest business category is professional services. Firms handling property, family or workplace matters do best with separate pages for each area of law and plain answers about cost and timing." },
    ],
    industriesNote: "matched to the largest business groups in the Brisbane City Council area",
    searchNotes: [
      { title: "North side, south side", body: "Brisbane searchers often look for providers on their side of the river. Covering both means separate pages and listings, because results for Chermside and Carindale rarely match." },
      { title: "Interstate movers", body: "Brisbane gains residents from other states as well as from overseas. Arrivals compare providers online with no word of mouth to go on, so clear service pages and recent reviews carry extra weight." },
      { title: "Tradies and the map pack", body: "With construction among the biggest business groups, the map pack for electrician, plumber or builder is crowded. A complete listing, real job photos and a review after each job decide who gets rung." },
      { title: "Property searches are suburb first", body: "Buyers and landlords type the suburb before the word agent. Pages built around each suburb, with genuine local detail and recent results, beat generic agency pages for those searches." },
    ],
    offer: [
      { title: "Suburb targeting", body: "Map positions measured across Newstead, Sunnybank, Indooroopilly or any suburb you work in, with landing pages where the work is.", href: "/services/local-seo" },
      { title: "Listing optimisation", body: "Categories, service areas, photos and Q and A completed, and a simple way to ask every happy customer for a review.", href: "/services/google-business-profile-seo" },
      { title: "Technical repairs", body: "Speed, indexing and structured data fixed first, so new pages are not held back by old problems.", href: "/services/technical-seo" },
      { title: "Multi location SEO", body: "A clean setup for businesses with several Brisbane or South East Queensland sites, so each branch ranks for its own area.", href: "/services/multi-location-seo" },
    ],
    areas: ["Brisbane CBD", "Fortitude Valley", "South Brisbane", "West End", "Newstead", "Chermside", "Carindale", "Indooroopilly", "Sunnybank", "Wynnum"],
    areasNote: "Our Brisbane work covers both sides of the river and the wider south east. Suburbs we often target:",
    results: ["10"],
    faqs: [
      { q: "Is there a Brisbane office?", a: "There isn't, and we tell clients that up front. Our strategists work remotely, meetings happen on video and no Queensland address is ever made up for your listing or ours." },
      { q: "What will SEO cost a Brisbane business?", a: "Starter is $1,500 USD a month and Growth is $3,500 USD a month; Scale is quoted per project. After an initial 90 days, plans roll on monthly." },
      { q: "Can you help a Brisbane tradie get more calls?", a: "Yes. For trades the biggest wins usually come from the Google listing, reviews, job photos and a page for each main service and suburb you cover." },
      { q: "When will rankings improve in Brisbane?", a: "Listing work can move map positions within weeks. Competitive Brisbane service terms tend to need one to two quarters of consistent pages and links." },
      { q: "Do you cover the Gold Coast and Sunshine Coast too?", a: "Yes, remotely. Each coast gets its own pages and listing work, because Brisbane results rarely show businesses from either coast." },
    ],
    updated: "2026-12-15",
  },

  // ───────────────────────────── Germany
  {
    slug: "germany",
    kind: "country",
    name: "Germany",
    short: "Germany",
    country: "Germany",
    keyword: "seo company germany",
    title: "SEO Company Germany | Best SEO Company",
    metaDescription: "SEO company for businesses in Germany: technical SEO, content, local SEO and links for Google.de. Published plans from $1,500 USD a month. Free audit.",
    h1: "SEO Company for Businesses in Germany",
    answer:
      "Best SEO Company helps businesses in Germany rank on Google.de, from international firms and English-speaking companies to German SMEs selling abroad. A plan covers technical SEO, content planned around how German buyers search, local SEO and your Google Business Profile, and links from relevant sites. Published plans start at $1,500 a month in US dollars, month to month after a 90-day start. We work remotely and say so openly.",
    marketIntro:
      "Germany has 3.2 million small and medium-sized enterprises, and they employ more than half of the workforce. Nearly everyone in Germany is online, and most searches go through Google.",
    facts: [
      { stat: "3.2 million", text: "small and medium-sized enterprises operated in Germany in 2024, 99.3% of all enterprises.", source: DESTATIS_KMU },
      { stat: "54%", text: "of the 39.3 million people working in German enterprises worked in SMEs in 2024.", source: DESTATIS_KMU },
      { stat: "71% and 78%", text: "of turnover in construction and in hospitality came from SMEs in 2024, the sectors where SMEs matter most.", source: DESTATIS_UMSATZ },
      { stat: "73%", text: "of people aged 16 to 74 bought goods or services online in the three months before the 2026 survey, up from 70% in 2025.", source: DESTATIS_IKT },
      { stat: "87.87%", text: "of searches in Germany went through Google in November 2026. Bing was second at 6.55%.", source: SC("germany", "Germany") },
      { stat: "83.3 million", text: "people lived in Germany on 30 June 2026.", source: DESTATIS_POP },
    ],
    industriesNote: "Matched to the sectors where SMEs carry the largest share of turnover and jobs in Germany.",
    industries: [
      { slug: "contractor-seo", why: "SMEs earn 71% of construction turnover in Germany and employ 85% of its workforce. Contractors compete for regional searches where the map pack decides most calls." },
      { slug: "restaurant-seo", why: "Hospitality is the German sector where SMEs carry the most turnover, 78%. Restaurants win guests through Google Maps, reviews and up-to-date menus and opening hours." },
      { slug: "hotel-seo", why: "Hotels sit in the same hospitality sector. Direct bookings depend on ranking for the town and the type of stay, not only on booking platforms." },
    ],
    searchNotes: [
      { title: "Most searches are in German", body: "German buyers search in German, with German compound words and German spelling. An English site can reach international firms and English speakers in Germany, but winning local German searches needs German pages written by a native speaker. We plan which audience each page serves before writing it." },
      { title: "Trust signals carry weight", body: "German buyers look closely at who is behind a website: company details, clear contact information and transparent terms. Sites that make this easy to find tend to convert better, and the same signals help search engines and AI tools trust the business." },
      { title: "Regional markets, not one country", body: "Germany is federal and regional. A business in Munich competes with a different set of firms than one in Hamburg or Cologne. We plan keywords and location pages for the regions and cities you actually serve." },
      { title: "Online buying is mainstream", body: "Almost three in four people aged 16 to 74 bought something online in the months before the 2026 survey. For online shops and service firms, ranking for product and comparison searches matters as much as local visibility." },
    ],
    offer: [
      { title: "Technical SEO", body: "Speed, indexing, structured data and hreflang for German, Austrian, Swiss or English versions of your site.", href: "/services/technical-seo" },
      { title: "Local SEO and Google Business Profile", body: "Map pack tracking for the cities you serve, complete profiles and a review routine for each location.", href: "/services/local-seo" },
      { title: "Content planned per audience", body: "Keyword research in the language your buyers use, and pages built around their questions.", href: "/services/small-business-seo" },
      { title: "Links and mentions", body: "Earned links from relevant German and international sites, never bought link packages.", href: "/services/link-building" },
    ],
    areas: ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Duesseldorf", "Leipzig", "Dresden", "Nuremberg"],
    areasNote: "We work with businesses across all 16 German states. These are some of the cities we can target for you:",
    results: ["05", "16"],
    faqs: [
      { q: "Do you work with businesses in Germany?", a: "Yes. The US is our main market, and we take on businesses in Germany too. Audits, strategy calls and reports all happen online, in English." },
      { q: "Do you have an office in Germany?", a: "No. We work remotely and do not claim a German address or team. We research your market from live Google.de results." },
      { q: "How much does SEO cost for a business in Germany?", a: "Our published plans are priced in US dollars: Starter from $1,500 a month and Growth from $3,500 a month, with custom pricing for larger programs. Every plan is month to month after a 90-day start." },
      { q: "Can you help us rank in Germany and in English-speaking markets?", a: "Yes. A site with German and English versions needs a clear URL structure and correct hreflang so Google shows each audience the right version. We set this up as part of technical SEO." },
      { q: "How long does SEO take in Germany?", a: "Technical and profile fixes can show movement within weeks. New pages usually take three to six months to rank steadily, longer in crowded niches in the largest cities." },
    ],
    updated: "2026-12-08",
  },
  {
    slug: "berlin",
    parent: "germany",
    kind: "city",
    name: "Berlin",
    short: "Berlin",
    country: "Germany",
    keyword: "seo company berlin",
    title: "SEO Company Berlin | Best SEO Company",
    metaDescription: "SEO company for Berlin businesses and start-ups: technical SEO, content, local SEO and links. Published plans from $1,500 USD a month. Free SEO audit.",
    h1: "SEO Company in Berlin",
    answer:
      "Best SEO Company helps Berlin start-ups, software companies, shops and service businesses rank on Google.de and in international search. A plan covers technical SEO, content for German and English-speaking buyers, local SEO by district and links from relevant sites. Published plans start at $1,500 a month in US dollars, month to month after a 90-day start. We work remotely and say so openly.",
    marketIntro:
      "Berlin has nearly 190,000 businesses and more than 11,000 new business registrations in a single quarter. A city with that many new firms is also a city where search results change fast.",
    facts: [
      { stat: "3,917,196", text: "people lived in Berlin on 30 June 2026, according to the population register, 3,552 more than at the end of 2025.", source: AFS_POP },
      { stat: "188,834", text: "businesses with employees or turnover were registered in Berlin in 2024, up from 175,180 in 2015.", source: AFS_UNT },
      { stat: "43,200", text: "business registrations were recorded by Berlin's business offices in 2025, up from 42,071 in 2024.", source: AFS_GEW },
      { stat: "11,276", text: "business registrations were made in Berlin in the third quarter of 2026, and 93.2% of them were brand-new businesses.", source: AFS_GEW_Q3 },
      { stat: "1,541", text: "of those third-quarter registrations were in information and communication, with 1,968 in trade and motor vehicle repair and 1,502 in other business services.", source: AFS_GEW_Q3 },
    ],
    industriesNote: "Matched to the sectors with the most new business registrations in Berlin, and to the sector where German SMEs carry most jobs.",
    industries: [
      { slug: "saas-seo", why: "Information and communication had 1,541 new registrations in Berlin in one quarter. Software and digital companies need content that ranks for the problems buyers search for, in German and in English." },
      { slug: "auto-repair-seo", why: "Trade and motor vehicle repair had the most new registrations of any sector in the third quarter of 2026. Workshops and dealers win customers through Maps, reviews and district searches." },
      { slug: "contractor-seo", why: "Across Germany, SMEs employ 85% of the construction workforce. Berlin contractors compete for district-level searches where the map pack decides most calls." },
    ],
    searchNotes: [
      { title: "Two languages, two audiences", body: "Berlin has a large English-speaking business community, but most local customers still search in German. We decide for each page whether it serves German searchers, English searchers or both, and set up the site so each sees the right version." },
      { title: "District by district", body: "Map pack results change between Mitte, Kreuzberg, Charlottenburg and Spandau. For local services we focus on the districts you serve, with pages and profile signals for each." },
      { title: "Start-ups need search early", body: "Most of Berlin's new registrations are brand-new businesses. Start-ups that build a clean site structure and publish useful content from the start avoid expensive fixes later and rank sooner." },
      { title: "Clear company details build trust", body: "German buyers expect to see who runs a business and how to reach it. Complete company information on your site and a consistent profile across directories help both customers and search engines trust you." },
    ],
    offer: [
      { title: "SEO for start-ups and SaaS", body: "Site structure, technical setup and content plans built for products that sell online.", href: "/industries/saas-seo" },
      { title: "Technical SEO", body: "Speed, indexing, structured data and hreflang for German and English versions of your site.", href: "/services/technical-seo" },
      { title: "Local SEO by district", body: "Map pack tracking and Google Business Profile work for the Berlin districts you serve.", href: "/services/local-seo" },
      { title: "Links and mentions", body: "Earned links from relevant German and international sites, never bought link packages.", href: "/services/link-building" },
    ],
    areas: ["Mitte", "Kreuzberg", "Friedrichshain", "Prenzlauer Berg", "Charlottenburg", "Neukoelln", "Schoeneberg", "Spandau", "Steglitz", "Koepenick"],
    areasNote: "We work with businesses across Berlin. These are some of the districts and neighbourhoods we can target for you:",
    results: ["10", "12"],
    faqs: [
      { q: "Do you have a Berlin office?", a: "No. We serve Berlin businesses remotely and say so openly. Audits, strategy calls and reports all happen online, in English." },
      { q: "How much does SEO cost for a Berlin start-up?", a: "Our plans start at $1,500 a month (Starter) and $3,500 a month (Growth), priced in US dollars, with custom pricing for larger programs. After a 90-day start, every plan is month to month." },
      { q: "Should a Berlin start-up build its site in German or English?", a: "It depends on who buys. If customers are in Germany, German pages usually win more searches. If you sell internationally, English pages matter too. Many companies need both, with hreflang so Google shows the right version." },
      { q: "How long does SEO take in Berlin?", a: "Technical fixes can show movement within weeks. New pages usually take three to six months to rank steadily, and crowded start-up niches can take longer." },
    ],
    updated: "2026-12-08",
  },

  // ───────────────────────────── Canada
  {
    slug: "canada",
    kind: "country",
    name: "Canada",
    short: "Canada",
    country: "Canada",
    keyword: "seo company canada",
    title: "SEO Company Canada | Best SEO Company",
    metaDescription: "SEO company for Canadian businesses: local SEO, Google Business Profile, technical fixes and content. Plans from $1,500 USD a month. Free SEO audit.",
    h1: "SEO Company for Canadian Businesses",
    answer:
      "Best SEO Company helps Canadian contractors, clinics, professional firms and online stores rank on Google and in the map pack across the cities and provinces they serve. A plan covers technical fixes, service and city pages, Google Business Profile work, reviews and links from Canadian sites, with French pages planned where your customers search in French. Published plans start at $1,500 a month in US dollars, month to month after a 90-day start.",
    marketIntro:
      "Canada has about 1.1 million employer businesses, and 98.2% of them are small. Search share is more spread out than in most countries, with Bing above 10%, so a complete plan covers more than one engine.",
    facts: [
      { stat: "1.10 million", text: "employer businesses operated in Canada in December 2024, and 98.2% of them (1.08 million) were small businesses with 1 to 99 employees.", source: ISED },
      { stat: "46.6%", text: "of Canada's private labour force worked for a small business in 2024, 5.8 million people.", source: ISED },
      { stat: "154,179", text: "small businesses work in construction, the most of any sector, ahead of professional, scientific and technical services (150,105) and health care and social assistance (119,783).", source: ISED },
      { stat: "84.93%", text: "of searches in Canada went through Google in November 2026. Bing was second at 10.61%.", source: SC("canada", "Canada") },
      { stat: "79%", text: "of Canadian internet users bought goods or services online in 2022, and 94% of Canadians went online for personal use.", source: STATCAN_NET },
      { stat: "41,798,407", text: "people lived in Canada on July 1, 2026, an increase of 0.5% over the year.", source: STATCAN_POP },
    ],
    industries: [
      { slug: "contractor-seo", why: "Construction has more small businesses than any other sector in Canada. Contractors and trades compete for city and neighbourhood searches where the map pack takes most calls." },
      { slug: "accountant-seo", why: "Professional, scientific and technical services are a close second. Accountants and advisers win clients through reviews, credentials and clear answers to tax questions." },
      { slug: "medical-seo", why: "Health care and social assistance ranks third by number of small businesses. Clinics and practices win patients through Google Maps, reviews and clear service pages." },
    ],
    searchNotes: [
      { title: "English and French", body: "In Quebec and parts of other provinces, many customers search in French. A business that serves them needs French pages written for French searches, set up with hreflang so Google shows the right version. We plan which pages need a French version before anything is translated." },
      { title: "Bing has a real share", body: "Bing handled more than one in ten Canadian searches in November 2026, more than in the UK, Australia or Germany. We set up and track your site in Bing Webmaster Tools as well as Google Search Console." },
      { title: "Provinces and cities", body: "A business in Calgary competes with a different set of firms than one in Toronto or Halifax. We track your rankings in the cities and neighbourhoods you serve and build pages for the ones that bring work." },
      { title: "Canadian terms and spelling", body: "Canadian buyers use Canadian spelling and some local terms, and they notice US-only details such as US prices or US phone formats. Pages that read as Canadian convert better and match Canadian searches." },
    ],
    offer: [
      { title: "Local SEO by city", body: "Map pack tracking across your service area, city pages for the places that matter and citations in Canadian directories.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Bilingual business details where needed, correct provincial addresses for each location and a review routine customers will actually follow.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Indexing, speed and structured data, plus hreflang that separates en-CA, fr-CA and any US pages so Google never mixes them up.", href: "/services/technical-seo" },
      { title: "Content that answers buyers", body: "Pages that answer provincial questions such as rules, rebates and seasons, not copies of a US article.", href: "/services/small-business-seo" },
    ],
    areas: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa", "Edmonton", "Winnipeg", "Quebec City", "Hamilton", "Halifax"],
    areasNote: "We work with businesses in every Canadian province and territory. These are some of the cities we can target for you:",
    results: ["06"],
    faqs: [
      { q: "Can a Canadian company hire you?", a: "Yes. Most of our clients are in the US, and Canadian companies get the same process: a free audit first, then a plan with monthly reporting, all online." },
      { q: "Do you have staff in Canada?", a: "No, and we never invent a Canadian address. We check google.ca results for your cities and compare you against the competitors Canadian buyers actually see." },
      { q: "Are your prices in Canadian dollars?", a: "No, they are in US dollars, so the Canadian amount depends on the exchange rate. Starter is $1,500 USD a month, Growth is $3,500 USD a month, and larger programs are quoted. No lock-in after the first 90 days." },
      { q: "Can you help a Canadian business rank in the US too?", a: "Yes. Selling on both sides of the border usually needs separate Canadian and US pages or sections, with hreflang so Google shows each buyer the right prices and details." },
      { q: "How long does SEO take in Canada?", a: "Profile and review improvements can lift map pack visibility within a few weeks. New service and city pages usually take three to six months to rank steadily, longer in Toronto and Vancouver." },
    ],
    updated: "2026-12-08",
  },
  {
    slug: "toronto",
    parent: "canada",
    kind: "city",
    name: "Toronto",
    short: "Toronto",
    country: "Canada",
    keyword: "seo company toronto",
    title: "SEO Company Toronto | Best SEO Company",
    metaDescription: "SEO company for Toronto businesses: neighbourhood-level local SEO, technical SEO, content and links. Plans from $1,500 USD a month. Free SEO audit.",
    h1: "SEO Company in Toronto",
    answer:
      "Best SEO Company helps Toronto clinics, financial and professional firms, shops and trades rank in Google across the city's neighbourhoods and the wider region. A plan covers technical fixes, service and area pages, Google Business Profile work, reviews and links from Canadian sites. Published plans start at $1,500 a month in US dollars, month to month after a 90-day start. We work remotely and say so openly.",
    marketIntro:
      "Toronto counted 74,560 business establishments and a record 1.6 million jobs in 2025. Ontario has more small employer businesses than any other province, so local search results here are among the most crowded in Canada.",
    facts: [
      { stat: "74,560", text: "business establishments were counted in the City of Toronto in 2025, a net increase of 1,380 (1.9%).", source: TES },
      { stat: "1,623,710", text: "jobs were counted in Toronto in 2025, a record high, with 23,410 net new jobs.", source: TES_SUM },
      { stat: "50.1%", text: "of Toronto's jobs were office jobs in 2025, 813,120 in total.", source: TES_BUL },
      { stat: "233,010", text: "Toronto jobs were in health care and social assistance in 2025 (14.4%), the largest sector. Finance and insurance, professional services and wholesale and retail trade complete the top four.", source: TES_BUL },
      { stat: "410,154", text: "small employer businesses operated in Ontario in December 2024, the most of any province.", source: ISED },
      { stat: "2,794,356", text: "people lived in the City of Toronto at the 2021 Census, 7.6% of Canada's population.", source: TORONTO_CENSUS },
    ],
    industriesNote: "Matched to the sectors with the most jobs in Toronto.",
    industries: [
      { slug: "medical-seo", why: "Health care and social assistance is Toronto's largest sector by jobs. Clinics and practices win patients through Google Maps, reviews and service pages for each location." },
      { slug: "financial-services-seo", why: "Finance and insurance is one of the city's four largest sectors. Advisers, brokers and firms need pages that answer specific money questions and show credentials clearly." },
      { slug: "law-firm-seo", why: "Professional, scientific and technical services complete Toronto's top sectors with finance. Law firms compete on practice-area pages, clear fee guidance and reviews." },
    ],
    searchNotes: [
      { title: "Neighbourhoods and the 905", body: "A clinic downtown competes with a different set of businesses than one in Scarborough, Etobicoke or the suburbs beyond the city. We track your map pack position across the areas you serve and build pages for the ones that bring work." },
      { title: "An office city", body: "Half of Toronto's jobs are office jobs. Business buyers search during the working day, often on desktop, and compare several firms. Specific service pages, named people and clear next steps decide who gets the enquiry." },
      { title: "Customers in more than one language", body: "Many Toronto customers speak a language other than English or French at home. If you serve them in that language, pages written for their searches can win enquiries that English-only competitors never see." },
      { title: "Bing and AI answers", body: "Bing has a larger share of searches in Canada than in most markets, and it also feeds some AI assistants. We verify your site there as well as in Google, and write answer-first pages that AI tools can quote." },
    ],
    offer: [
      { title: "Local SEO by neighbourhood", body: "Map pack tracking on a grid across the Toronto areas you serve, and area pages for the ones that bring work.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Fast, crawlable pages with clean structured data, so every page you publish can compete.", href: "/services/technical-seo" },
      { title: "Authority and links", body: "Earned links from Canadian publications and industry sites, which crowded Toronto results reward.", href: "/services/link-building" },
      { title: "Google Business Profile", body: "One accurate profile per Toronto location, with the right neighbourhood, hours, services and a review ask after every visit.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Downtown Toronto", "North York", "Scarborough", "Etobicoke", "Yorkville", "Liberty Village", "The Annex", "Leslieville", "Mississauga", "Markham"],
    areasNote: "We work with businesses across Toronto and the surrounding region. These are some of the areas we can target for you:",
    results: ["11"],
    faqs: [
      { q: "Is your team based in Toronto?", a: "No. We are a remote team with no Toronto premises, and we keep your Google profile tied to your real address only. Everything from kickoff to reporting runs online." },
      { q: "What budget does a Toronto business need?", a: "One clinic or shop in one neighbourhood can begin on Starter, $1,500 USD a month. Firms chasing downtown professional or finance searches usually need Growth, $3,500 USD a month, for steady content and links." },
      { q: "Can you help me rank across the Greater Toronto Area?", a: "Yes. We track your position in each city and neighbourhood you serve and build pages with real local detail for the main ones." },
      { q: "How fast can we rank in Toronto?", a: "Neighbourhood map pack results can improve within a month of fixing your profile and reviews. City-wide terms in law, finance or health take longer, often six months or more." },
    ],
    updated: "2026-12-08",
  },

  // ───────────────────────────── United Arab Emirates
  {
    slug: "uae",
    kind: "country",
    name: "United Arab Emirates",
    short: "the UAE",
    country: "United Arab Emirates",
    keyword: "seo company uae",
    title: "SEO Company UAE | Best SEO Company",
    metaDescription: "SEO company for UAE businesses in Dubai, Abu Dhabi and every emirate: local SEO, technical SEO and content. Plans from $1,500 USD a month. Free audit.",
    h1: "SEO Company for UAE Businesses",
    answer:
      "Best SEO Company helps businesses in Dubai, Abu Dhabi and the other emirates rank on Google, where almost all UAE searches happen. A plan covers technical SEO, service and area pages, your Google Business Profile, reviews, content planned for English and Arabic searchers, and links from relevant sites. Published plans start at $1,500 a month in US dollars, month to month after a 90-day start. We work remotely and say so openly.",
    marketIntro:
      "The UAE is one of the most connected countries in the world: the World Bank reports that 100% of its population uses the internet. Google handles almost every search, so ranking there is close to the whole game.",
    facts: [
      { stat: "96.26%", text: "of searches in the UAE went through Google in November 2026. Bing was second at 2.35%.", source: SC("united-arab-emirates", "United Arab Emirates") },
      { stat: "100%", text: "of the UAE population used the internet in 2024, according to World Bank data.", source: WB("AE", "IT.NET.USER.ZS", "Individuals using the Internet (% of population)") },
      { stat: "11,513,149", text: "people lived in the UAE in 2025, up from 10,483,751 in 2023.", source: WB("AE", "SP.POP.TOTL", "Population, total") },
    ],
    industriesNote: "Industries where buyers in the UAE research online before they call.",
    industries: [
      { slug: "real-estate-seo", why: "Property buyers and tenants research areas, developers and agents online before they enquire. Area pages and reviews help agencies compete alongside the big listing portals." },
      { slug: "hotel-seo", why: "Hotels and holiday homes win direct bookings by ranking for the area and the type of stay, instead of paying commission on every booking platform reservation." },
      { slug: "medical-seo", why: "Clinics and practices win new patients through Google Maps, reviews and clear service pages, in English and in Arabic." },
    ],
    searchNotes: [
      { title: "Google is almost everything", body: "With Google handling more than 96 in every 100 searches, Bing and other engines matter far less in the UAE than in the UK, Australia or Canada. Nearly all SEO effort here goes into Google Search, Google Maps and AI Overviews." },
      { title: "English and Arabic searches", body: "Many UAE searches are in English, and many are in Arabic. A business that serves both audiences needs pages in both languages, set up with hreflang so Google shows each searcher the right version." },
      { title: "Each emirate and area is its own market", body: "Map pack results for Dubai Marina differ from Downtown, Deira or Abu Dhabi. We track rankings in the areas you serve and build pages for the ones that bring business." },
      { title: "Mobile first, Maps first", body: "With the whole population online, most local searches happen on phones and lead straight to Google Maps. A complete, accurate profile with recent reviews and photos often decides who gets the call." },
    ],
    offer: [
      { title: "Local SEO by area", body: "Map pack tracking across the areas and emirates you serve, plus area pages with real local detail.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Profiles that show the right area, landmark-based directions customers recognise, photos of the premises and a steady flow of new reviews.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Speed, mobile, indexing and hreflang for English and Arabic versions of your site.", href: "/services/technical-seo" },
      { title: "AI search visibility", body: "Answer-first content and consistent business details for AI Overviews and assistant answers.", href: "/services/answer-engine-optimization" },
    ],
    areas: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Al Ain"],
    areasNote: "We work with businesses in all seven emirates. These are some of the cities we can target for you:",
    results: ["17"],
    faqs: [
      { q: "Do you take clients in Dubai and Abu Dhabi?", a: "Yes. Our main market is the US, and we accept businesses from every emirate. Calls, audits and monthly reports are handled online in English." },
      { q: "Is there a Dubai office I can visit?", a: "No. We have no premises in the UAE and list none. Research is done on Google results as UAE searchers see them, for the areas you serve." },
      { q: "What are your prices for UAE businesses?", a: "The same as everywhere: Starter at $1,500 USD a month, Growth at $3,500 USD a month and quoted programs for larger brands. Since the dirham is pegged to the dollar, the cost in AED stays steady. Month to month after 90 days." },
      { q: "Do I need an Arabic version of my website?", a: "If a large share of your customers search in Arabic, yes. An Arabic version set up with hreflang can win searches that English-only competitors miss. If most of your buyers search in English, start there." },
      { q: "How long does SEO take in the UAE?", a: "Profile and technical fixes can show movement within weeks. New pages usually take three to six months to rank steadily, and crowded Dubai niches can take longer." },
    ],
    updated: "2026-12-08",
  },
];

export const getIntl = (slug: string, parent?: string) => intlPages.find((p) => p.slug === slug && (parent ? p.parent === parent : !p.parent));
export const countryPages = () => intlPages.filter((p) => p.kind === "country");
export const intlCities = (country: string) => intlPages.filter((p) => p.parent === country);
