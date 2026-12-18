/**
 * Gulf city pages added 18 Dec 2026 (owner request: city pages in the Middle East).
 * Sources, downloaded and checked on 18 Dec 2026:
 * - Statistics Centre Abu Dhabi (SCAD): Establishments Statistics 2022; Hotel Statistics, December 2025 (preliminary).
 * - UAE Government portal u.ae, Abu Dhabi page, citing Abu Dhabi Census 2024.
 * - GASTAT (Saudi General Authority for Statistics): 2010 census city populations (the 2022 census city tables
 *   were not reachable), Register-based Labour Market Statistics Q2 2026, Tourism Establishments Statistics Q2 2026.
 * Many figures cover the whole emirate or administrative region; the text says so each time.
 * Dubai is not built: Dubai Statistics Center does not serve automated requests and no other official source
 * gave enough Dubai figures.
 */
import type { Source } from "./locations";
import type { IntlPage } from "./international-types";

const UAE_AD: Source = { label: "UAE Government portal, Abu Dhabi (citing Abu Dhabi Census 2024)", url: "https://u.ae/en/about-the-uae/the-seven-emirates/abu-dhabi" };
const SCAD_EST: Source = { label: "Statistics Centre Abu Dhabi, Establishments Statistics 2022", url: "https://www.scad.gov.ae/documents/20122/3305372/publication_43183_80_1_1_2022_EN.xlsx/dfa25640-7887-3f84-572a-665ca896b445" };
const SCAD_HOTEL: Source = { label: "Statistics Centre Abu Dhabi, Hotel Statistics, December 2025 (preliminary)", url: "https://www.scad.gov.ae/documents/20122/3308573/publication_63960_58_4_18_2025_EN.xlsx/8ed0a99a-f6fe-f85b-5504-ca94c458c757" };
const GASTAT_2010: Source = { label: "GASTAT, 2010 census, inhabitants of cities over 5,000 people (preliminary)", url: "https://www.stats.gov.sa/documents/20117/2435265/lntyj_lwly_ltdd_2010_nhyy_mntq_wmhfzt_w_lmdn_lty_dd_sknh_yzyd_n_5000_nsm_1_0_0.xlsx_fixed_2496573/2e8f65a2-68c9-612f-5ba6-a7d7f961731a" };
const GASTAT_LAB: Source = { label: "GASTAT, Register-based Labour Market Statistics, Q2 2026", url: "https://www.stats.gov.sa/documents/20117/2435273/Register-based+Labour+Market+Statistics-+Q2+2026+EN.xlsx/fbbb6b2c-5d38-ae17-3cab-a54c3df75356" };
const GASTAT_TOUR: Source = { label: "GASTAT, Tourism Establishments Statistics, Q2 2026", url: "https://www.stats.gov.sa/documents/20117/2435281/Tourism+Establishments+Statistics+Q2+of+2026+EN+%281%29.xlsx/55242e87-417c-29f8-5f27-53c918fc9d5f" };
const UPDATED = "2026-12-18";

export const gulfCityPages: IntlPage[] = [
  // ───────────────────────────── Abu Dhabi
  {
    slug: "abu-dhabi",
    parent: "uae",
    kind: "city",
    name: "Abu Dhabi",
    short: "Abu Dhabi",
    country: "United Arab Emirates",
    keyword: "seo company abu dhabi",
    title: "SEO Company Abu Dhabi | Best SEO Company",
    metaDescription: "SEO company for Abu Dhabi businesses: English and Arabic pages, local SEO, technical SEO and Google Business Profile work. Plans from $1,500 USD a month.",
    h1: "SEO Company in Abu Dhabi",
    answer:
      "Abu Dhabi had almost 78,000 business establishments in 2022, and 98 in every 100 were small or medium sized. Best SEO Company helps those firms, and the emirate's hotels, clinics and contractors, get found on Google in English and Arabic. A plan covers technical SEO, area and service pages, a complete Google Business Profile, reviews and links from relevant sites. Plans start at $1,500 a month in US dollars, which the dirham peg keeps steady.",
    marketIntro:
      "The emirate is growing quickly: the 2024 census counted over four million residents, 7.5% more than a year earlier. Trade is by far the biggest business activity, and hotel occupancy in the capital region ran above 85% in December 2025.",
    facts: [
      { stat: "4,135,985", text: "people lived in Abu Dhabi emirate in 2024 according to the Abu Dhabi Census, up 7.5% on 2023. This covers the whole emirate, including Al Ain and Al Dhafra.", source: UAE_AD },
      { stat: "77,903", text: "establishments operated in Abu Dhabi emirate in 2022, up from 60,483 in 2021 and 54,098 in 2020.", source: SCAD_EST },
      { stat: "98.1%", text: "of those establishments (76,435) were micro, small or medium sized. Together they employed 1,200,571 of the 2,166,479 people working in establishments.", source: SCAD_EST },
      { stat: "26,842", text: "establishments in the emirate were in wholesale and retail trade in 2022, more than a third of the total. Construction followed with 11,969.", source: SCAD_EST },
      { stat: "476,783", text: "hotel guests stayed in the Abu Dhabi region (the capital area) in December 2025, with 85.8% occupancy.", source: SCAD_HOTEL },
    ],
    industriesNote: "matched to the largest activity groups in Abu Dhabi emirate",
    industries: [
      { slug: "contractor-seo", why: "Construction is the second largest activity in the emirate, with almost 12,000 establishments. Contractors and fit-out firms win work when developers and homeowners find project pages, licences and photos for each area they serve." },
      { slug: "hotel-seo", why: "Abu Dhabi hotels filled more than 85% of rooms in December 2025. Hotels and hotel apartments can take more direct bookings by ranking for the island, Yas, Saadiyat or Corniche searches guests actually make." },
      { slug: "medical-seo", why: "Health had around a thousand establishments in 2022, and patients compare clinics carefully. Treatment pages in English and Arabic, doctor profiles and reviews on Google Maps decide who gets the appointment." },
    ],
    searchNotes: [
      { title: "Areas, not just the city", body: "People search for services on Al Reem Island, Khalifa City or Mussafah, not only Abu Dhabi. Map results change between them, so we track rankings in the areas you serve." },
      { title: "English and Arabic searchers", body: "Many residents search in English and many in Arabic. Pages in both, linked with hreflang, let each searcher land on the right version." },
      { title: "Small firms compete with big groups", body: "With 98% of establishments small or medium, most of your rivals are firms like yours. Focused pages and a strong Google Business Profile let a small team beat bigger names on specific searches." },
      { title: "Al Ain and Al Dhafra are separate markets", body: "Customers in Al Ain search differently from those in the capital. If you serve both, each needs its own page and listing signals." },
      { title: "Visitors book from their phones", body: "Strong hotel occupancy means a steady flow of visitors searching for food, transport and activities on mobile. A complete, current Business Profile catches that demand." },
    ],
    offer: [
      { title: "Local SEO by area", body: "Map pack tracking across Abu Dhabi districts and islands, with area pages where they bring work.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Categories, services, photos and posts set up properly, with a review routine your team can keep.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Fast mobile templates, clean right-to-left layouts and language tags that keep Arabic and English pages apart in Google.", href: "/services/technical-seo" },
      { title: "Small business SEO", body: "For the micro and small firms that make up most of the emirate: the few pages most likely to bring enquiries, built first.", href: "/services/small-business-seo" },
    ],
    areas: ["Corniche", "Al Reem Island", "Saadiyat Island", "Yas Island", "Khalifa City", "Al Raha", "Mussafah", "Al Bateen", "Al Ain", "Al Dhafra"],
    areasNote: "We target areas across the capital and the wider emirate, such as:",
    results: ["11"],
    faqs: [
      { q: "Do you work with businesses in Abu Dhabi?", a: "Yes, from the capital to Al Ain. Abu Dhabi clients get the same process as our US clients: a free audit, a written 90-day plan and a monthly report, all handled online." },
      { q: "Do you have an office in Abu Dhabi?", a: "No. We have no premises in the UAE and never add an address we do not have to your listing." },
      { q: "How much does SEO cost?", a: "Our Starter plan is $1,500 and Growth is $3,500, billed monthly in US dollars, which converts at a fixed rate to dirhams. Larger programs are quoted. Cancel any month once the first 90 days are done." },
      { q: "Do I need Arabic pages?", a: "It depends on who buys from you. Some Abu Dhabi businesses get most of their searches in Arabic, others mostly in English. We check the search data before recommending a second language." },
      { q: "How long does SEO take in Abu Dhabi?", a: "Profile and technical changes can show within weeks. New pages usually need three to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Riyadh
  {
    slug: "riyadh",
    parent: "saudi-arabia",
    kind: "city",
    name: "Riyadh",
    short: "Riyadh",
    country: "Saudi Arabia",
    keyword: "seo company riyadh",
    title: "SEO Company Riyadh | Best SEO Company",
    metaDescription: "SEO company for Riyadh businesses: Arabic and English SEO, local SEO by district, technical SEO and content. Published plans from $1,500 USD a month.",
    h1: "SEO Company in Riyadh",
    answer:
      "Riyadh region had more than 7.2 million private sector workers registered with social insurance in mid-2026, and over 300,000 joined in a single quarter. Best SEO Company helps Riyadh contractors, service firms, clinics and hotels win the Arabic and English searches that come with that growth. We fix technical issues, build district and service pages, keep your Google Business Profile complete and earn relevant links. Plans start at $1,500 USD a month.",
    marketIntro:
      "Riyadh is the largest business market in Saudi Arabia. Construction employs more registered private sector workers than any other activity in the region, and the region also holds a quarter of all the tourism establishments in the kingdom.",
    facts: [
      { stat: "7,238,891", text: "private sector workers were registered with GOSI in Riyadh region in the second quarter of 2026, plus 433,288 civil service employees.", source: GASTAT_LAB },
      { stat: "1,403,894", text: "of those registered workers were in construction, the largest activity, followed by administrative and support services with 937,517.", source: GASTAT_LAB },
      { stat: "306,089", text: "people newly joined social insurance in Riyadh region in that single quarter.", source: GASTAT_LAB },
      { stat: "45,546", text: "tourism establishments operated in Riyadh region in Q2 2026, 25.4% of the Saudi total, with 1,281 licensed hospitality facilities and 60,900 rooms.", source: GASTAT_TOUR },
      { stat: "5,188,286", text: "people lived in Riyadh city at the 2010 census, the latest city-level count we could reach from GASTAT.", source: GASTAT_2010 },
    ],
    industriesNote: "matched to the largest activities in Riyadh region",
    industries: [
      { slug: "contractor-seo", why: "Construction employs about 1.4 million registered private sector workers in Riyadh region. Contractors and fit-out firms win projects with portfolio pages by building type and district, in Arabic and English." },
      { slug: "real-estate-seo", why: "People moving to Riyadh for work search for homes and offices by district. Agencies compete with area pages and reviews alongside the large property portals." },
      { slug: "hotel-seo", why: "Riyadh region has 60,900 hospitality rooms, and the city's occupancy was 48.3% in Q2 2026. Hotels and serviced apartments that rank for district and business trip searches can fill more of those rooms directly." },
    ],
    searchNotes: [
      { title: "Arabic first for local services", body: "Most local service searches in Riyadh are in Arabic. Arabic pages with the right dialect terms, plus English pages for expatriate and business buyers, cover both audiences." },
      { title: "Districts drive map results", body: "Searches in Al Olaya, Al Malqa or Al Narjis return different map packs. We track rankings by district and build pages for the ones that send enquiries." },
      { title: "B2B buyers search too", body: "With so many contractors and service firms, many Riyadh searches are business to business. Capability pages, certifications you already hold and project examples help procurement teams shortlist you." },
      { title: "Fast growth means new competitors", body: "Hundreds of thousands of new workers each quarter bring new businesses with them. Early, steady SEO work builds a lead that newcomers find hard to close." },
    ],
    offer: [
      { title: "Arabic and English SEO", body: "Keyword research and page plans in both languages, with hreflang so each searcher sees the right version.", href: "/services/seo-consultant" },
      { title: "Local SEO by district", body: "Map tracking across Riyadh districts, with pages where they bring work.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Speed, mobile and indexing fixes for right-to-left and bilingual sites.", href: "/services/technical-seo" },
      { title: "Google Business Profile", body: "Complete profiles in Arabic and English with photos, services and a review routine.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Al Olaya", "Al Malqa", "Al Narjis", "Al Yasmin", "Hittin", "Al Sahafa", "King Abdullah Financial District", "Al Murabba", "Diriyah", "Al Kharj"],
    areasNote: "We target Riyadh districts and nearby towns, for example:",
    results: ["06"],
    faqs: [
      { q: "Do you work with Riyadh companies?", a: "Yes. Our home market is the US and we take on Saudi businesses that want to grow through Google. Work is remote and in English." },
      { q: "Can you write Arabic content?", a: "We research Arabic search terms and plan Arabic pages. The final Arabic copy should be written or reviewed by a native speaker, ideally someone who knows Saudi usage." },
      { q: "Do you have a Riyadh office?", a: "No. We do not claim any premises in Saudi Arabia, and your listing keeps only your own address." },
      { q: "What do your plans cost?", a: "Starter is $1,500 USD a month and Growth $3,500 USD a month. You pay the riyal equivalent. After the first 90 days you can cancel any month." },
      { q: "How quickly will we see results?", a: "Profile and technical work can move rankings within weeks. New Arabic and English pages usually need three to six months." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Jeddah
  {
    slug: "jeddah",
    parent: "saudi-arabia",
    kind: "city",
    name: "Jeddah",
    short: "Jeddah",
    country: "Saudi Arabia",
    keyword: "seo company jeddah",
    title: "SEO Company Jeddah | Best SEO Company",
    metaDescription: "SEO company for Jeddah businesses: Arabic and English pages, local SEO, hotel and retail SEO, technical fixes. Published plans from $1,500 USD a month.",
    h1: "SEO Company in Jeddah",
    answer:
      "Jeddah is the commercial gateway of the Makkah region, where trade employs almost as many registered workers as construction. Best SEO Company helps Jeddah retailers, hotels, contractors and clinics show up on Google when customers search in Arabic or English. A plan covers district pages, a complete Google Business Profile, technical repairs, reviews and relevant links. Our published plans start at $1,500 USD a month, month to month after 90 days.",
    marketIntro:
      "Jeddah's hotels had higher occupancy than Riyadh's in the second quarter of 2026, and the wider Makkah region holds nearly 394,000 hospitality rooms. Retail and wholesale trade are close to construction as the region's largest employers.",
    facts: [
      { stat: "54.4%", text: "hospitality occupancy in Jeddah governorate in Q2 2026 (57.9% for hotels), with an average daily rate of SAR 365.13 and an average stay of 2.21 nights.", source: GASTAT_TOUR },
      { stat: "462,306", text: "registered private sector workers were in wholesale and retail trade across the Makkah region in Q2 2026, close behind construction at 496,737. Regional figure, not Jeddah alone.", source: GASTAT_LAB },
      { stat: "2,197,187", text: "private sector workers were registered with GOSI in the Makkah region, which includes Jeddah, Makkah and Taif, plus 168,117 civil service employees.", source: GASTAT_LAB },
      { stat: "393,554", text: "rooms were available in 2,365 licensed hospitality facilities across the Makkah region in Q2 2026. The region also had 46,315 tourism establishments.", source: GASTAT_TOUR },
      { stat: "3,430,697", text: "people lived in Jeddah city at the 2010 census, the latest city-level count we could reach from GASTAT.", source: GASTAT_2010 },
    ],
    industriesNote: "matched to the largest activities in Jeddah and the Makkah region",
    industries: [
      { slug: "hotel-seo", why: "Jeddah hotels ran at 57.9% occupancy in Q2 2026. Hotels and serviced apartments that rank for Corniche, airport and district searches can take more bookings directly instead of through commission sites." },
      { slug: "contractor-seo", why: "Construction is the region's largest employer of registered workers. Contractors win projects when developers find clear project pages, licences already held and photos for each district." },
      { slug: "car-dealer-seo", why: "Trade is almost as large as construction in the Makkah region. Car dealers and showrooms win buyers who research models online, with indexable stock pages and a strong profile per showroom." },
    ],
    searchNotes: [
      { title: "A port and gateway city", body: "Jeddah serves residents, business travellers and pilgrims passing through. Each group searches differently, so hotels, transport and food businesses need pages for each audience." },
      { title: "Arabic and English", body: "Local service searches are mostly in Arabic, while travellers and expatriates often search in English. Both versions, linked with hreflang, cover the whole market." },
      { title: "District level competition", body: "Map results differ between Al Rawdah, Al Shati and Obhur. We track where you appear and build pages for the districts that send customers." },
      { title: "Shoppers check Maps first", body: "With trade so large in the region, shoppers compare stores on Google Maps before they drive. Accurate hours, photos, products and fresh reviews decide most visits." },
    ],
    offer: [
      { title: "Local SEO", body: "Map tracking across Jeddah districts, with pages where they bring customers.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Complete Arabic and English profiles with products, photos, posts and a review routine.", href: "/services/google-business-profile-seo" },
      { title: "Ecommerce SEO", body: "Category and product pages that rank for Saudi shoppers, with structured data and fast mobile templates.", href: "/services/ecommerce-seo" },
      { title: "Technical SEO", body: "Speed, indexing and hreflang for bilingual websites.", href: "/services/technical-seo" },
    ],
    areas: ["Al Balad", "Al Rawdah", "Al Andalus", "Al Shati", "Al Zahra", "Al Hamra", "Al Salamah", "Obhur", "North Jeddah", "Makkah"],
    areasNote: "We target Jeddah districts and nearby cities in the region, including:",
    results: ["05"],
    faqs: [
      { q: "Do you work with businesses in Jeddah?", a: "Yes. The US is our main market and we accept Saudi businesses. All work, from audit to monthly report, happens online in English." },
      { q: "Is there a Jeddah office?", a: "No. We are remote and do not list a Saudi address. Your Business Profile keeps your own location only." },
      { q: "Can you help a Jeddah hotel?", a: "Yes. We build pages for the stay types and areas guests search for, keep the profile current and fix technical issues on the booking path." },
      { q: "What are your prices?", a: "Starter is $1,500 USD a month and Growth $3,500 USD a month, paid in the riyal equivalent. After the first 90 days the plan runs month to month." },
      { q: "When will we see results?", a: "Technical and profile fixes can show within weeks. New pages usually take three to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
];
