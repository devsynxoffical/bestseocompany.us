/**
 * German city pages added 18 Dec 2026 (owner request: more city pages in Europe).
 * Sources, all downloaded and checked on 18 Dec 2026:
 * - Destatis GV-ISys "Staedte nach Flaeche, Bevoelkerung und Bevoelkerungsdichte am 31.12.2024" (Census 2022 basis).
 * - Eurostat urb_cpop1 (population 1 Jan 2024 and 1 Jan 2025; 2024 is a series break, so no older comparisons).
 * - Eurostat urb_clma 2024 (jobs and unemployment, published as estimates).
 * - Eurostat tour_occ_nin3 (nights in tourist accommodation, NUTS 3 city districts, 2024 and 2025).
 * - Eurostat sbs_r_nuts2021 2024 (local units; city level only for Hamburg, regional for the others and labelled so).
 */
import type { Source } from "./locations";
import type { IntlPage } from "./international-types";

const STAEDTE: Source = { label: "Destatis, Staedte nach Flaeche und Bevoelkerung, 31.12.2024", url: "https://www.destatis.de/DE/Themen/Laender-Regionen/Regionales/Gemeindeverzeichnis/Administrativ/05-staedte.xlsx?__blob=publicationFile&v=13" };
const EU_POP: Source = { label: "Eurostat urb_cpop1", url: "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/urb_cpop1?format=JSON&lang=EN&indic_ur=DE1001V&cities=DE002C&cities=DE003C&cities=DE004C&cities=DE005C" };
const EU_JOBS: Source = { label: "Eurostat urb_clma, 2024", url: "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/urb_clma?format=JSON&lang=EN&cities=DE002C&cities=DE003C&cities=DE004C&cities=DE005C" };
const EU_TOUR: Source = { label: "Eurostat tour_occ_nin3", url: "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tour_occ_nin3?format=JSON&lang=EN&geo=DE600&geo=DE212&geo=DEA23&geo=DE712" };
const EU_SBS: Source = { label: "Eurostat sbs_r_nuts2021", url: "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_r_nuts2021?format=JSON&lang=EN&geo=DE60&geo=DE21&geo=DEA2&geo=DE71" };
const UPDATED = "2026-12-18";

export const deCityPages: IntlPage[] = [
  // ───────────────────────────── Hamburg
  {
    slug: "hamburg",
    parent: "germany",
    kind: "city",
    name: "Hamburg",
    short: "Hamburg",
    country: "Germany",
    keyword: "seo company hamburg",
    title: "SEO Company Hamburg | Best SEO Company",
    metaDescription: "SEO company for Hamburg businesses: German and English pages, local SEO by district, technical SEO and links. Plans from $1,500 USD a month. Free audit.",
    h1: "SEO Company in Hamburg",
    answer:
      "Hamburg is Germany's second largest city and a city-state, with more than 24,000 business locations in professional and technical services alone. Best SEO Company helps Hamburg firms, shops, hotels and restaurants rank on Google for the searches their customers make, in German first and in English where buyers are international. The work covers technical SEO, district and service pages, your Google Business Profile, reviews and links. Plans start at $1,500 USD a month.",
    marketIntro:
      "Hamburg's economy is built on trade. More jobs sit in trade, transport, hotels and restaurants than in any other sector group, and the city also counts over seven thousand business locations in information and communication.",
    facts: [
      { stat: "1,862,565", text: "people lived in Hamburg on 31 December 2024, across 755 square kilometres (2,467 per square kilometre).", source: STAEDTE },
      { stat: "+10,969", text: "people more in Hamburg at the start of 2025 than at the start of 2024, growth of 0.59%.", source: EU_POP },
      { stat: "24,079", text: "business locations in Hamburg worked in professional, scientific and technical activities in 2024, ahead of 15,396 in wholesale and retail trade and 7,511 in information and communication.", source: EU_SBS },
      { stat: "About 1,275,000", text: "jobs were based in Hamburg in 2024 on Eurostat's estimate. Of those, 296,000 were in trade, transport, hotels and restaurants.", source: EU_JOBS },
      { stat: "16,389,473", text: "hotel and holiday nights were booked in Hamburg in 2025, two percent above 2024. International guests stayed 3,604,180 of them.", source: EU_TOUR },
    ],
    industriesNote: "matched to Hamburg's largest groups of business locations",
    industries: [
      { slug: "accountant-seo", why: "Professional and technical services have more business locations in Hamburg than any other sector. Tax advisers and accountants (Steuerberater) win clients with a page per service and reviews that show who they help." },
      { slug: "restaurant-seo", why: "Hamburg had 6,231 accommodation and food locations in 2024 and more than 16 million overnight stays in 2025. Restaurants and cafes in St. Pauli or Ottensen are chosen on Maps, so hours, menus and photos must be current." },
      { slug: "saas-seo", why: "With over 7,500 information and communication locations, Hamburg has a large digital sector. Software firms grow through content that ranks for buyer problems in German and in English." },
    ],
    searchNotes: [
      { title: "German first, English second", body: "Most Hamburg customers search in German, using words such as Steuerberater, Handwerker or Zahnarzt plus a district. English pages help where buyers are international, for example in shipping, trade or tech." },
      { title: "Districts are real markets", body: "Map results in Altona differ from Wandsbek or Harburg. We track rankings in the districts you serve and add pages only where demand justifies them." },
      { title: "A trading city searches B2B", body: "Many Hamburg businesses sell to other businesses across Germany and abroad. Their SEO targets product, service and industry searches nationally, not only local map results." },
      { title: "Visitors book from their phones", body: "With more than 16 million nights a year in hotels and other accommodation, visitors search for food, sights and services on mobile. A complete Business Profile catches that demand." },
      { title: "Logistics and shipping buyers", body: "Freight forwarders, ship brokers and logistics firms sell to purchasing teams who compare providers online. Pages per route, cargo type and service level answer those buyers and rank for the specific searches they run." },
    ],
    offer: [
      { title: "Bilingual SEO strategy", body: "German and English versions with hreflang, so each searcher sees the right page.", href: "/services/seo-consultant" },
      { title: "Local SEO by district", body: "Map pack tracking across Hamburg districts, with pages where they bring enquiries.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Speed, indexing and structured data fixed so Google can read every page.", href: "/services/technical-seo" },
      { title: "Google Business Profile", body: "Categories, services, photos and posts set up properly, with a review routine.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Altstadt", "HafenCity", "St. Pauli", "Altona", "Ottensen", "Eimsbüttel", "Winterhude", "Eppendorf", "Wandsbek", "Harburg"],
    areasNote: "We target Hamburg districts where your customers live and work, for example:",
    results: ["07"],
    faqs: [
      { q: "Do you write pages in German?", a: "Our team works in English. We research the German phrases Hamburg customers type, outline each page and write the English brief; a native German writer, yours or one you hire, should produce or proofread the final copy." },
      { q: "Do you have an office in Hamburg?", a: "There is no Hamburg office and we will not pretend otherwise on your listing. Strategy calls run over video and the monthly report arrives by email." },
      { q: "What does SEO cost for a Hamburg company?", a: "Our plans are published in US dollars: Starter at $1,500 a month and Growth at $3,500 a month. You pay the euro equivalent at the day's exchange rate." },
      { q: "Can you help a Hamburg company rank abroad?", a: "Yes. For exporters and B2B firms we set up country or language versions and target the markets you sell to." },
      { q: "How long does it take?", a: "Technical and profile changes can show within weeks. New pages usually need three to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Munich
  {
    slug: "munich",
    parent: "germany",
    kind: "city",
    name: "Munich",
    short: "Munich",
    country: "Germany",
    keyword: "seo company munich",
    title: "SEO Company Munich | Best SEO Company",
    metaDescription: "SEO company for Munich businesses: technical SEO, content for tech and B2B firms, local SEO and links. Published plans from $1,500 USD a month. Free audit.",
    h1: "SEO Company in Munich",
    answer:
      "Munich is the most densely populated big city in Germany and one of its fastest growing, with more than sixteen thousand extra residents in a single year. Best SEO Company helps Munich tech firms, practices, hotels and specialist trades rank on Google in German and English. The work covers technical SEO, content that answers buyers' questions, district pages, your Business Profile and earned links. Plans are published from $1,500 USD a month.",
    marketIntro:
      "Munich stands out for technology and visitors. More than one job in ten is in information and communication, and the city recorded nearly 20 million overnight stays in 2025, almost half of them by guests from abroad.",
    facts: [
      { stat: "1,505,005", text: "people lived in Munich on 31 December 2024, on 310.7 square kilometres: 4,844 per square kilometre.", source: STAEDTE },
      { stat: "+16,286", text: "new Munich residents in twelve months: 1,488,719 at the start of 2024, 1,505,005 at the start of 2025 (1.09% growth).", source: EU_POP },
      { stat: "122,000", text: "Munich jobs in 2024 were in information and communication, roughly one in ten of the city's 1,166,000 jobs, as Eurostat estimates them.", source: EU_JOBS },
      { stat: "19,650,130", text: "nights were spent in Munich's tourist accommodation in 2025; 8,758,328 of them by guests from abroad.", source: EU_TOUR },
      { stat: "54,779", text: "professional, scientific and technical business locations were counted in Oberbayern in 2024. That region surrounds and includes Munich, so treat it as a regional count, not a city one.", source: EU_SBS },
    ],
    industriesNote: "matched to Munich's job mix and visitor numbers",
    industries: [
      { slug: "saas-seo", why: "Information and communication provides about 122,000 Munich jobs. Software and tech firms win pipeline with content that ranks for the problems buyers research, often in English for international customers." },
      { slug: "hotel-seo", why: "Munich hosted nearly 20 million overnight stays in 2025. Hotels and serviced apartments can win more direct bookings by ranking for district and stay type searches instead of paying commission on every booking." },
      { slug: "architect-seo", why: "Professional and technical services are the largest group of business locations in Upper Bavaria. Architects and engineers win projects with portfolio pages organised by building type and location." },
    ],
    searchNotes: [
      { title: "B2B searches in two languages", body: "Munich's tech and engineering firms sell across Germany and abroad. Their buyers search in German and English, so key pages often need both, linked with hreflang." },
      { title: "Visitors are almost half the overnight demand", body: "With close to 45% of overnight stays by foreign guests, hotels, restaurants and tours need English pages and profiles that answer visitor questions." },
      { title: "District names decide local results", body: "People search for services in Schwabing, Maxvorstadt or Haidhausen. We track your map rankings there and build district pages where they bring work." },
      { title: "A competitive, high cost market", body: "Munich firms often compete with national players for the same searches. Depth wins: better answers, proof of expertise and links from respected sites." },
      { title: "Engineering talent searches too", body: "Munich tech employers compete for staff as hard as for clients. Career and team pages that rank for role plus city searches support hiring, and they also add trust signals buyers notice." },
    ],
    offer: [
      { title: "Technical SEO", body: "Rendering, speed, indexing and structured data for modern tech websites.", href: "/services/technical-seo" },
      { title: "Enterprise SEO", body: "Topic research, content and site architecture for larger Munich tech and B2B websites.", href: "/services/enterprise-seo" },
      { title: "Bilingual SEO strategy", body: "German and English versions set up so each audience finds the right page.", href: "/services/seo-consultant" },
      { title: "Local SEO", body: "Map tracking across Munich districts and nearby towns, with pages where they pay off.", href: "/services/local-seo" },
    ],
    areas: ["Altstadt", "Maxvorstadt", "Schwabing", "Haidhausen", "Bogenhausen", "Neuhausen", "Sendling", "Pasing", "Garching", "Unterföhring"],
    areasNote: "We target Munich districts and nearby towns in the region, such as:",
    results: ["03"],
    faqs: [
      { q: "Can you help a Munich tech company?", a: "Yes. For software and engineering firms we focus on technical SEO and content that ranks for buyer problems in Germany and abroad." },
      { q: "Is there a Munich office?", a: "No Bavarian address exists and none is listed. Kick-off, monthly reviews and ad hoc questions all happen online." },
      { q: "What are your prices?", a: "Starter is $1,500 USD a month and Growth $3,500 USD a month. After the first 90 days you can cancel any month." },
      { q: "Do you write German content?", a: "For Munich clients we usually lead with English pages for international buyers and plan the German set alongside. German wording is best finalised by a native speaker on your side." },
      { q: "When will we see results?", a: "Technical fixes can show within weeks. Content usually takes three to six months to rank, longer in crowded tech niches." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Cologne
  {
    slug: "cologne",
    parent: "germany",
    kind: "city",
    name: "Cologne",
    short: "Cologne",
    country: "Germany",
    keyword: "seo company cologne",
    title: "SEO Company Cologne | Best SEO Company",
    metaDescription: "SEO company for Cologne (Köln) businesses: local SEO, German pages, technical SEO and Google Business Profile work. Plans from $1,500 USD a month. Free audit.",
    h1: "SEO Company in Cologne",
    answer:
      "Cologne is Germany's fourth largest city, with just over a million residents and about 691,000 jobs. Best SEO Company helps businesses in Köln rank on Google for searches like Restaurant Ehrenfeld or Anwalt Köln, and in AI answers. A plan covers technical SEO, a page for each service and district, a complete Google Business Profile, reviews and links from relevant German sites. Published prices start at $1,500 USD a month.",
    marketIntro:
      "Cologne's population held steady in the latest figures, so growth comes from winning customers rather than a rising market. Trade, transport and hospitality employ more people than any other sector group, and the city drew over seven million overnight stays in 2025.",
    facts: [
      { stat: "1,024,621", text: "people lived in Cologne on 31 December 2024, on 405 square kilometres.", source: STAEDTE },
      { stat: "About 691,000", text: "jobs existed in Cologne in 2024 according to Eurostat's estimate. Shops, logistics, hotels and restaurants together provided 147,000.", source: EU_JOBS },
      { stat: "7,142,912", text: "guest nights in Cologne during 2025, a 2% rise. Visitors from outside Germany stayed 2,697,271 of those nights.", source: EU_TOUR },
      { stat: "35,398", text: "business locations in the Köln government region worked in professional, scientific and technical activities in 2024, with 34,743 in trade. These are regional figures that include the surrounding districts.", source: EU_SBS },
      { stat: "+213", text: "extra residents over 2024, so Cologne's population barely moved (1,024,408 to 1,024,621).", source: EU_POP },
    ],
    industriesNote: "matched to Cologne's job mix and regional business counts",
    industries: [
      { slug: "law-firm-seo", why: "Professional services are the largest group of business locations in the Köln region. Law firms (Kanzleien) compete for searches that combine a legal area with the city, so one strong page per area and named lawyers matter." },
      { slug: "restaurant-seo", why: "Trade, transport and hospitality employ about 147,000 people in Cologne. Restaurants and bars in Ehrenfeld or the Belgian Quarter are found on Maps, so current hours and menus decide many visits." },
      { slug: "car-dealer-seo", why: "Trade is almost as big as professional services in the Köln region. Car dealers win buyers who research models and stock online, with indexable inventory pages and a strong profile per showroom." },
    ],
    searchNotes: [
      { title: "Köln, not Cologne", body: "Local searchers type Köln. English speakers type Cologne. We target both spellings where it matters, with German pages for local customers." },
      { title: "Veedel level searches", body: "Cologne residents identify with their Veedel, such as Ehrenfeld, Nippes or Sülz. Map results shift between them, and pages that name them match how people search." },
      { title: "Events shift demand", body: "Carnival and large trade fairs bring waves of visitors. Hotels and restaurants gain by updating profiles and pages before those dates." },
      { title: "The Rhineland as one market", body: "Customers in Bonn, Leverkusen and the surrounding districts often search for Cologne firms. We plan pages for the towns your enquiries come from." },
      { title: "Media and creative studios", body: "Cologne has a strong media and creative scene. Agencies, studios and production companies win briefs with case study pages that name the type of project, client sector and result, written so Google can match them to searches." },
    ],
    offer: [
      { title: "Local SEO", body: "Map pack tracking across Cologne districts and Rhineland towns, with pages where they win work.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Complete categories, services, photos and posts, and a simple review routine.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Speed, indexing and structured data repaired first.", href: "/services/technical-seo" },
      { title: "Small business SEO", body: "A focused plan of high intent pages for small teams.", href: "/services/small-business-seo" },
    ],
    areas: ["Innenstadt", "Belgisches Viertel", "Ehrenfeld", "Deutz", "Nippes", "Lindenthal", "Sülz", "Kalk", "Bonn", "Leverkusen"],
    areasNote: "We target Cologne districts and nearby Rhineland towns, including:",
    results: ["08"],
    faqs: [
      { q: "Do you work with businesses in Köln?", a: "Yes. Our main market is the US and we accept German businesses. Work is done remotely and in English." },
      { q: "Do you have a Cologne address?", a: "We operate remotely, so your Business Profile keeps your own address and nothing of ours is added to it." },
      { q: "What does it cost?", a: "Starter is $1,500 USD a month and Growth $3,500 USD a month. You pay the euro equivalent. After 90 days the plan runs month to month." },
      { q: "Will my pages be in German?", a: "Yes, local Cologne pages should be German because that is how Köln residents search. We supply keyword research, structure and briefs; a fluent German writer should polish the wording." },
      { q: "How long until results?", a: "Profile and technical fixes can show in weeks. New pages usually take three to six months." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Frankfurt
  {
    slug: "frankfurt",
    parent: "germany",
    kind: "city",
    name: "Frankfurt",
    short: "Frankfurt",
    country: "Germany",
    keyword: "seo company frankfurt",
    title: "SEO Company Frankfurt | Best SEO Company",
    metaDescription: "SEO company for Frankfurt businesses: SEO for finance, legal and hospitality firms, German and English pages, technical SEO. From $1,500 USD a month.",
    h1: "SEO Company in Frankfurt",
    answer:
      "Frankfurt is Germany's finance capital: about 84,000 of its 704,000 jobs are in finance and insurance, more than in Munich or Hamburg. Best SEO Company helps Frankfurt advisers, law firms, hotels and B2B companies rank on Google in German and English. We fix technical issues, build service and district pages, keep your Business Profile complete and earn links from respected sites. Published plans start at $1,500 USD a month.",
    marketIntro:
      "Frankfurt has fewer residents than Cologne but more jobs, because so many people commute in. It also recorded more than eleven million overnight stays in 2025, many of them business trips.",
    facts: [
      { stat: "756,021", text: "residents were registered in Frankfurt am Main at the end of 2024, living on 248 square kilometres.", source: STAEDTE },
      { stat: "84,000", text: "people worked in banking, finance and insurance in Frankfurt in 2024, close to 12% of roughly 704,000 jobs (Eurostat estimate).", source: EU_JOBS },
      { stat: "+6,425", text: "more people lived in Frankfurt at the start of 2025 than a year before: 756,021 against 749,596.", source: EU_POP },
      { stat: "11,008,224", text: "overnight stays were logged in Frankfurt hotels and other accommodation during 2025, slightly fewer than in 2024. Foreign visitors accounted for 4,174,917.", source: EU_TOUR },
      { stat: "34,316", text: "professional and technical service locations sat in Regierungsbezirk Darmstadt in 2024, a region that takes in Frankfurt, Offenbach, Darmstadt and Wiesbaden.", source: EU_SBS },
    ],
    industriesNote: "matched to Frankfurt's job mix",
    industries: [
      { slug: "financial-services-seo", why: "Finance and insurance employs about 84,000 people in Frankfurt. Advisers and firms need pages that answer specific money questions and show credentials clearly, in German and English." },
      { slug: "law-firm-seo", why: "Professional and administrative services employ about 120,000 people in the city. Law firms compete on practice area pages, named lawyers and clear next steps for clients." },
      { slug: "hotel-seo", why: "Frankfurt hosted over eleven million overnight stays in 2025. Hotels can win direct bookings by ranking for district and trip type searches, such as near the trade fair or the airport." },
    ],
    searchNotes: [
      { title: "International buyers search in English", body: "Frankfurt's finance, legal and consulting firms serve many international clients. English pages, set up with hreflang next to German ones, reach both audiences." },
      { title: "Commuter city, two kinds of local search", body: "Hundreds of thousands of people work in Frankfurt but live elsewhere. Services near offices are searched on weekdays; services near homes in Offenbach or Bad Homburg on evenings and weekends." },
      { title: "Trust signals matter in finance", body: "For financial and legal searches, Google and clients look for named experts, credentials and clear information. We publish only what your firm already states." },
      { title: "Trade fair weeks", body: "Large trade fairs bring waves of visitors. Hotels and restaurants should update their pages and profiles well before those weeks." },
      { title: "Airport and business travel", body: "Many searches around Frankfurt start at the airport: hotels nearby, transfers, meeting rooms and quick meals. Businesses serving travellers gain from pages that mention terminals, travel times and opening hours clearly." },
    ],
    offer: [
      { title: "Bilingual SEO strategy", body: "German and English versions with hreflang for firms with international clients.", href: "/services/seo-consultant" },
      { title: "Technical SEO", body: "Speed, indexing and structured data fixed so expert content can rank.", href: "/services/technical-seo" },
      { title: "Local SEO", body: "Map tracking across Frankfurt districts and the Rhine-Main towns around it.", href: "/services/local-seo" },
      { title: "AI search visibility", body: "Answer first pages and consistent details so AI Overviews and assistants can cite you.", href: "/services/answer-engine-optimization" },
    ],
    areas: ["Innenstadt", "Bankenviertel", "Westend", "Sachsenhausen", "Nordend", "Bornheim", "Bockenheim", "Ostend", "Offenbach", "Eschborn"],
    areasNote: "We target Frankfurt districts and nearby Rhine-Main towns, for example:",
    results: ["14"],
    faqs: [
      { q: "Do you work with Frankfurt financial firms?", a: "Yes. We make no compliance or regulatory claims, and we publish only what your firm already states in writing. Our job is to make your expertise visible to Google and to clients." },
      { q: "Is your team in Frankfurt?", a: "We are a remote team without a Frankfurt desk. For finance and law firms that usually works well, since most coordination happens by video and shared documents anyway." },
      { q: "What are your prices?", a: "Starter is $1,500 USD a month and Growth $3,500 USD a month. Larger programs are quoted. After the first 90 days the plan runs month to month." },
      { q: "Do we need German and English pages?", a: "If you serve both local and international clients, usually yes. We set them up with hreflang so Google shows the right version to each searcher." },
      { q: "How long does SEO take?", a: "Technical and profile fixes can show within weeks. New pages usually need three to six months, longer for competitive finance searches." },
    ],
    updated: UPDATED,
  },
];
