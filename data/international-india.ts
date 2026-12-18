/**
 * Indian city pages added 18 Dec 2026 (owner request: city pages in India).
 * Every figure comes from the Open Government Data Platform India (data.gov.in), checked on 18 Dec 2026:
 * - Ministry of MSME, Udyam registrations by district (total, manufacturing, services). These datasets are
 *   live; the figures are as published in December 2026 and the pages say so.
 * - Census 2011 city and district populations (Ministry of Housing and Urban Affairs; Ministry of Health and
 *   Family Welfare tables). No national urban agglomeration table was available, so city corporation and
 *   district figures are used and labelled.
 * - State figures: active companies 2018-19 to 2022-23, companies registered in 2024-25, Annual Survey of
 *   Industries factories, DPIIT recognised startups, foreign tourist visits 2023, Telangana companies by sector.
 * State and district figures are labelled as such on each page.
 */
import type { Source } from "./locations";
import type { IntlPage } from "./international-types";

const OGD = (slug: string, label: string): Source => ({ label: `${label} (data.gov.in)`, url: `https://www.data.gov.in/resource/${slug}` });
const U_T = OGD("district-wise-total-msme-registered-enterprises-under-udyam-registration-till-last-date", "Ministry of MSME, district-wise total MSMEs under Udyam registration");
const U_M = OGD("district-level-manufacturing-msme-registered-enterprises-under-udyam-registration-till", "Ministry of MSME, district-level manufacturing MSMEs under Udyam registration");
const POP_CITY = OGD("details-total-population-slum-population-and-percentage-population-resides-slum-areas", "Census 2011 population of metropolitan cities, Ministry of Housing and Urban Affairs");
const POP_DIST = OGD("district-wise-rural-urban-population-sex-census-2011", "District-wise rural and urban population, Census 2011");
const CO_ACT = OGD("stateut-wise-details-active-companies-2018-19-2022-23", "State/UT-wise active companies, 2018-19 to 2022-23");
const CO_NEW = OGD("stateut-wise-number-companies-registered-under-companies-act-during-2024-25", "State/UT-wise companies registered during 2024-25");
const ASI = OGD("stateut-wise-total-number-factories-published-reports-annual-survey-industries-asi-data", "State/UT-wise factories, Annual Survey of Industries");
const DPIIT = OGD("stateut-wise-number-entities-recognised-startups-india-dpiit-2020-2024", "State/UT-wise startups recognised by DPIIT, 2020 to 2024");
const FTV = OGD("stateut-wise-number-foreign-tourist-visits-ftvs-during-2023", "State/UT-wise foreign tourist visits, 2023");
const TG_SECT = OGD("sector-wise-number-distribution-active-companies-telangana-30-november-2024", "Sector-wise active companies in Telangana, 30 November 2024");
const UPDATED = "2026-12-18";

export const indiaCityPages: IntlPage[] = [
  // ───────────────────────────── Delhi
  {
    slug: "delhi",
    parent: "india",
    kind: "city",
    name: "Delhi",
    short: "Delhi",
    country: "India",
    keyword: "seo company delhi",
    title: "SEO Company Delhi | Best SEO Company",
    metaDescription: "SEO company for Delhi businesses: local SEO by district and locality, technical SEO, ecommerce SEO and link building. Published plans from $1,500 USD a month.",
    h1: "SEO Company in Delhi",
    answer:
      "Delhi had 228,382 active companies in 2022-23, the second highest count of any state or union territory, and more than a million micro, small and medium enterprises registered on the Udyam portal. Best SEO Company helps established Delhi firms, exporters and online stores rank on Google across India and abroad. We repair technical problems, build locality and service pages, keep your Google Business Profile complete and earn links from relevant sites. Plans are published in US dollars from $1,500 a month.",
    marketIntro:
      "The capital is a company town as much as a government one. Its active company count has grown every year since 2019-20, and North West and West Delhi alone hold a third of the territory's registered small businesses.",
    facts: [
      { stat: "11,034,555", text: "people lived in the Delhi Municipal Corporation area at the 2011 census. The whole National Capital Territory counted 16,787,941.", source: POP_CITY },
      { stat: "1,073,507", text: "enterprises were registered on the Udyam portal across Delhi's 11 districts in December 2026, and 1,042,205 of them were micro enterprises. The total is our sum of the official district figures.", source: U_T },
      { stat: "228,382", text: "companies were active in Delhi in 2022-23, up from 204,143 in 2018-19. Only Maharashtra had more.", source: CO_ACT },
      { stat: "12,373", text: "new companies were registered in Delhi during 2024-25, the third highest number after Maharashtra and Uttar Pradesh.", source: CO_NEW },
      { stat: "1,828,116", text: "foreign tourist visits were recorded in Delhi in 2023.", source: FTV },
    ],
    industriesNote: "chosen for the business to business and professional markets of the capital",
    industries: [
      { slug: "financial-services-seo", why: "Lenders, advisers and fintech firms in the capital sell to careful buyers. Clear service pages, author credentials and helpful guides earn the trust that a finance search demands." },
      { slug: "law-firm-seo", why: "As the home of the Supreme Court and the central ministries, Delhi has a large legal market. Practice area pages, lawyer profiles and locality signals help a firm appear when clients search for a specific matter." },
      { slug: "real-estate-seo", why: "Buyers and tenants compare localities such as Dwarka, Rohini and Saket before they call anyone. Agencies and developers win with locality pages, current listings and reviews on Google Maps." },
    ],
    searchNotes: [
      { title: "Eleven districts, hundreds of localities", body: "North West Delhi has almost nine times as many registered small businesses as Shahdara. Searches are local to the colony or market, so we build pages for the areas that actually send you customers." },
      { title: "Delhi or Delhi NCR", body: "Many buyers search for Delhi NCR, Gurugram or Noida as well as Delhi itself. We check which wording your customers use and target the places you can genuinely serve." },
      { title: "Companies buying from companies", body: "With more than 228,000 active companies, a lot of Delhi search is business to business. Capability pages, case examples and comparison content help procurement teams shortlist you." },
      { title: "Hindi typed in English letters", body: "Plenty of Delhi searchers type Hindi words in Latin script. We look at the real queries before deciding whether Hindi pages are worth writing." },
      { title: "Visitors from abroad", body: "Delhi recorded 1.8 million foreign tourist visits in 2023. Hotels, clinics and tour firms that serve visitors need English pages that rank for international searches too." },
    ],
    offer: [
      { title: "Local SEO by locality", body: "Map tracking across Delhi colonies and markets, with locality pages only where demand exists.", href: "/services/local-seo" },
      { title: "Link building", body: "Links from relevant Indian and international publications, earned with useful content, never bought in bulk.", href: "/services/link-building" },
      { title: "Technical SEO", body: "Crawl, speed and indexing repairs for large Indian websites and online stores.", href: "/services/technical-seo" },
      { title: "Ecommerce SEO", body: "Category and product pages that rank across India, with structured data and fast mobile templates.", href: "/services/ecommerce-seo" },
    ],
    areas: ["Connaught Place", "Karol Bagh", "Saket", "Dwarka", "Rohini", "Lajpat Nagar", "Nehru Place", "Okhla", "Janakpuri", "Pitampura"],
    areasNote: "We can target localities across the capital, such as:",
    results: ["11"],
    faqs: [
      { q: "Do you work with businesses in Delhi?", a: "Yes. The US is our main market, and we take on Delhi companies that sell across India or abroad. Everything from the audit to the monthly report happens online." },
      { q: "Do you have a Delhi office?", a: "No. We have no premises in India and never put an address we do not have on your Google Business Profile." },
      { q: "What does SEO cost for a Delhi company?", a: "Our published plans are $1,500 a month for Starter and $3,500 a month for Growth, billed in US dollars. Larger programs are quoted. After the first 90 days you can cancel any month." },
      { q: "Can you help us rank in Gurugram and Noida too?", a: "Yes, if you serve customers there. We build pages for each place you genuinely work in and track map rankings in each one." },
      { q: "How long before we see results in Delhi?", a: "Technical and profile fixes can move rankings within weeks. Competition in the capital is heavy, so new pages often need four to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Mumbai
  {
    slug: "mumbai",
    parent: "india",
    kind: "city",
    name: "Mumbai",
    short: "Mumbai",
    country: "India",
    keyword: "seo company mumbai",
    title: "SEO Company Mumbai | Best SEO Company",
    metaDescription: "SEO company for Mumbai businesses: technical SEO, local SEO by suburb, ecommerce SEO and enterprise SEO. Published plans from $1,500 USD a month.",
    h1: "SEO Company in Mumbai",
    answer:
      "Greater Mumbai counted 12.4 million people in 2011, and its two districts now hold more than 930,000 registered micro, small and medium enterprises. Maharashtra leads every Indian state for active companies. Best SEO Company helps Mumbai brands, online stores and service firms rank on Google for the searches that bring in revenue. We handle technical SEO, suburb and service pages, Google Business Profile work and link building. Published plans start at $1,500 USD a month.",
    marketIntro:
      "Maharashtra leads every Indian state for active companies, new company registrations and foreign tourist visits, and Mumbai is its commercial capital. That also makes it one of the hardest places to rank, because so many well funded rivals compete for the same searches.",
    facts: [
      { stat: "12,442,373", text: "people lived in Greater Mumbai at the 2011 census, the largest city population in that census table.", source: POP_CITY },
      { stat: "932,366", text: "enterprises were registered on the Udyam portal in December 2026 across Mumbai district (412,015) and Mumbai Suburban district (520,351).", source: U_T },
      { stat: "298,832", text: "companies were active in Maharashtra in 2022-23, more than in any other state or union territory and up from 223,259 in 2018-19. State figure.", source: CO_ACT },
      { stat: "3,387,739", text: "foreign tourist visits were recorded in Maharashtra in 2023, the highest of any state. State figure.", source: FTV },
      { stat: "9,356,962", text: "of Greater Mumbai's people lived in Mumbai Suburban district in 2011, three times the island city's 3,085,411.", source: POP_DIST },
    ],
    industriesNote: "matched to Mumbai's largest commercial sectors",
    industries: [
      { slug: "financial-services-seo", why: "Mumbai is home to the Reserve Bank of India and the country's main stock exchanges, so banks, brokers and advisers compete hard here. Expert authored pages, clear product explanations and strong technical foundations help a finance brand earn rankings that last." },
      { slug: "real-estate-seo", why: "Property buyers compare projects suburb by suburb, from Andheri to Thane. Developers and brokers win with project pages, locality guides and a Business Profile for every sales office." },
      { slug: "hotel-seo", why: "Maharashtra had the most foreign tourist visits of any state in 2023. Mumbai hotels that rank for neighbourhood and business trip searches take more bookings directly." },
    ],
    searchNotes: [
      { title: "The suburbs are the market", body: "Three in four Greater Mumbai residents lived in the suburban district in 2011. Searches for Andheri, Bandra, Powai or Borivali return different map packs, so we track the suburbs you serve." },
      { title: "Big brands own the head terms", body: "Large national companies compete for the broadest searches. We find the specific service, product and locality searches where a focused business can still win page one." },
      { title: "Ecommerce and D2C", body: "Many Mumbai brands sell online across India. Category structure, product page quality and crawlable filters matter more for them than map rankings." },
      { title: "Fast pages on busy networks", body: "Most Mumbai searchers are on phones, often on crowded mobile networks during a commute. Light, fast pages keep them from leaving before the page loads." },
    ],
    offer: [
      { title: "Enterprise SEO", body: "Governance, templates and technical standards for large Mumbai websites with many teams and thousands of URLs.", href: "/services/enterprise-seo" },
      { title: "Ecommerce SEO", body: "Category, product and filter strategy for Indian online stores.", href: "/services/ecommerce-seo" },
      { title: "Local SEO by suburb", body: "Map pack tracking and suburb pages where they bring enquiries.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Speed, Core Web Vitals and indexing work for sites that must load fast on mobile networks.", href: "/services/technical-seo" },
    ],
    areas: ["Bandra", "Andheri", "Powai", "Lower Parel", "Bandra Kurla Complex", "Malad", "Borivali", "Colaba", "Thane", "Navi Mumbai"],
    areasNote: "We can target Mumbai suburbs and the wider region, including:",
    results: ["03"],
    faqs: [
      { q: "Do you work with Mumbai companies?", a: "Yes. Our home market is the US and we accept Mumbai brands, online stores and service firms, especially those that sell across India or overseas." },
      { q: "Is there a Mumbai office?", a: "No. We work remotely, do not claim local premises and keep only your own address on your listing." },
      { q: "How are your plans priced?", a: "Starter is $1,500 USD a month and Growth $3,500 USD a month, with quotes for larger programs. You pay in rupees at the day's exchange rate. Plans run month to month after 90 days." },
      { q: "Can a smaller Mumbai business compete with big brands?", a: "Often, yes. Big brands rarely cover every specific service and suburb well. Focused pages and a strong profile can win those searches even when the broad terms stay out of reach." },
      { q: "When will rankings improve?", a: "Fixes to the site and profile can show in weeks. Because Mumbai is so competitive, most new pages need four to six months, sometimes more." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Bengaluru
  {
    slug: "bangalore",
    parent: "india",
    kind: "city",
    name: "Bengaluru",
    short: "Bengaluru",
    country: "India",
    keyword: "seo company bangalore",
    title: "SEO Company Bangalore | Best SEO Company",
    metaDescription: "SEO company for Bangalore (Bengaluru) startups, SaaS firms and local businesses: technical SEO, content and local SEO. Plans from $1,500 USD a month.",
    h1: "SEO Company in Bangalore (Bengaluru)",
    answer:
      "Bengaluru Urban had 664,069 registered micro, small and medium enterprises in December 2026, the third most of any district in India, and Karnataka recognised 3,173 new startups in 2024. Best SEO Company helps Bangalore software companies, startups and service businesses grow organic traffic from India and abroad. We fix technical SEO, plan content around the problems buyers search for, build local pages and earn relevant links. Plans start at $1,500 USD a month.",
    marketIntro:
      "Bengaluru is India's best known startup city, and the official numbers show why: startup recognitions in Karnataka rose by almost 80% between 2020 and 2024, and the number of active companies in the state rose 40% from 2018-19 to 2022-23.",
    facts: [
      { stat: "8,495,492", text: "people lived in the Bruhat Bengaluru Mahanagara Palike area at the 2011 census.", source: POP_CITY },
      { stat: "664,069", text: "enterprises were registered on the Udyam portal in Bengaluru (Urban) district in December 2026, behind only Pune and Thane among India's 788 districts.", source: U_T },
      { stat: "3,173", text: "startups were recognised by DPIIT in Karnataka in 2024, up from 1,776 in 2020. State figure.", source: DPIIT },
      { stat: "105,159", text: "companies were active in Karnataka in 2022-23, up from 75,084 in 2018-19. State figure.", source: CO_ACT },
      { stat: "150,335", text: "of the district's registered small enterprises were in manufacturing, which is easy to forget in a city known for software.", source: U_M },
    ],
    industriesNote: "chosen for Bengaluru's software, health and property markets",
    industries: [
      { slug: "saas-seo", why: "Software firms in Bengaluru sell to buyers worldwide. Content that answers the problems your buyers search for, plus clean technical foundations, builds a pipeline of trials and demos." },
      { slug: "medical-seo", why: "Hospitals, diagnostic labs and specialist clinics compete hard for patients who search by treatment and area. Doctor profiles, treatment pages and real reviews decide where patients book." },
      { slug: "real-estate-seo", why: "A fast growing workforce keeps demand high for homes near tech corridors such as Whitefield and Sarjapur Road. Project and locality pages help developers and brokers reach those buyers." },
    ],
    searchNotes: [
      { title: "Bangalore and Bengaluru", body: "People search with both spellings. We use both naturally on your pages so you appear whichever one the searcher types." },
      { title: "Global buyers, local office", body: "Many Bengaluru firms sell to the US, UK and Europe. That needs content written for those buyers and, where you have country pages, correct hreflang." },
      { title: "Tech corridor localities", body: "Koramangala, Whitefield, HSR Layout and Electronic City each return different local results. We track map rankings in the areas where you want customers." },
      { title: "Hiring pages that rank", body: "Bengaluru companies compete for engineers as much as for customers. Career and team pages that answer what candidates search for help hiring and also add useful pages to your site." },
      { title: "Startups need speed and focus", body: "Young companies cannot wait a year for results. We start with the pages closest to revenue, such as product, pricing and comparison pages, before broader content." },
    ],
    offer: [
      { title: "Technical SEO", body: "JavaScript rendering, site speed and indexing checks for modern web apps and marketing sites.", href: "/services/technical-seo" },
      { title: "SEO consulting", body: "Strategy and audits for in-house teams that want an experienced second opinion.", href: "/services/seo-consultant" },
      { title: "Link building", body: "Links from relevant software, industry and Indian business publications.", href: "/services/link-building" },
      { title: "Local SEO", body: "Map pack tracking and locality pages for Bengaluru service businesses.", href: "/services/local-seo" },
    ],
    areas: ["Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Electronic City", "Jayanagar", "Marathahalli", "Hebbal", "Yelahanka", "Sarjapur Road"],
    areasNote: "We can target Bengaluru localities, including:",
    results: ["07"],
    faqs: [
      { q: "Do you work with Bangalore startups?", a: "Yes, mainly funded startups and established software firms that can commit to a monthly plan. Our main market is the US, which helps if you sell there too." },
      { q: "Do you have an office in Bengaluru?", a: "No. We are fully remote and do not list an Indian address anywhere." },
      { q: "What do your plans cost?", a: "Starter is $1,500 a month and Growth is $3,500 a month, both in US dollars. Bigger programs are quoted. You may cancel in any month once the first 90 days are complete." },
      { q: "Can you help us rank in the US as a Bengaluru company?", a: "Yes. We plan pages for the US buyer, set up country targeting where needed and earn links from sites your US customers read." },
      { q: "How long does SaaS SEO take?", a: "Technical fixes can lift traffic within weeks. Content aimed at competitive software searches usually needs four to six months to rank well." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Hyderabad
  {
    slug: "hyderabad",
    parent: "india",
    kind: "city",
    name: "Hyderabad",
    short: "Hyderabad",
    country: "India",
    keyword: "seo company hyderabad",
    title: "SEO Company Hyderabad | Best SEO Company",
    metaDescription: "SEO company for Hyderabad businesses: technical SEO, local SEO for Hyderabad localities, SaaS and healthcare SEO. Published plans from $1,500 USD a month.",
    h1: "SEO Company in Hyderabad",
    answer:
      "More than a third of Telangana's 105,424 active companies are in business services, and Hyderabad district alone has over 319,000 registered small enterprises. Best SEO Company helps Hyderabad technology firms, hospitals, clinics and service businesses earn more enquiries from Google. A plan includes technical SEO, service and locality pages, a complete Google Business Profile, review growth and links from relevant sites. Our published plans start at $1,500 USD a month and run month to month after 90 days.",
    marketIntro:
      "Hyderabad is the capital of Telangana, whose active company count grew from about 62,000 active companies in 2018-19 to more than 105,000 by late 2024. Business services lead by a wide margin, followed by community and personal services and construction.",
    facts: [
      { stat: "6,993,262", text: "people lived in the Greater Hyderabad Municipal Corporation area, including its outgrowths, at the 2011 census.", source: POP_CITY },
      { stat: "105,424", text: "companies were active in Telangana on 30 November 2024, and 39,007 of them (37%) were in business services. State figures.", source: TG_SECT },
      { stat: "319,552", text: "enterprises were registered on the Udyam portal in Hyderabad district in December 2026. Neighbouring Medchal Malkajgiri district added 180,543.", source: U_T },
      { stat: "9,295", text: "new companies were registered in Telangana during 2024-25. State figure.", source: CO_NEW },
      { stat: "1,809", text: "startups were recognised by DPIIT in Telangana in 2024, up from 819 in 2020. State figure.", source: DPIIT },
    ],
    industriesNote: "matched to Telangana's largest company sectors",
    industries: [
      { slug: "saas-seo", why: "Business services are the biggest company sector in Telangana. Software and IT service firms grow faster when their pages rank for the problems buyers research, not just their brand name." },
      { slug: "medical-seo", why: "Hyderabad hospitals and specialist clinics draw patients from across the region. Treatment pages, doctor profiles and Google Maps reviews shape which provider a patient chooses." },
      { slug: "contractor-seo", why: "Construction is Telangana's third largest company sector. Builders and interior firms win projects with portfolio pages by locality and service, backed by real photos." },
    ],
    searchNotes: [
      { title: "HITEC City versus the old city", body: "Searches around Gachibowli and HITEC City behave very differently from those in Charminar or Secunderabad. We target the localities your customers come from." },
      { title: "English, Telugu and Hindi", body: "Hyderabad searchers use all three languages. We study the real queries before recommending any page in a language other than English." },
      { title: "Two districts, one city", body: "Greater Hyderabad spreads beyond Hyderabad district into Medchal Malkajgiri and Rangareddy. Service area settings and pages should match where you actually work." },
      { title: "Hospitals compete on trust", body: "Healthcare is a major draw. Medical pages need named, qualified authors and accurate content, and we never add claims your hospital does not already make in writing." },
    ],
    offer: [
      { title: "Technical SEO", body: "Speed, rendering and indexing work for software and services websites.", href: "/services/technical-seo" },
      { title: "Local SEO by locality", body: "Map tracking across Hyderabad localities, with pages where they bring enquiries.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Complete profiles with services, photos, posts and a steady review routine.", href: "/services/google-business-profile-seo" },
      { title: "Multi-location SEO", body: "For hospital groups, clinics and chains with branches across the city and state.", href: "/services/multi-location-seo" },
    ],
    areas: ["HITEC City", "Gachibowli", "Madhapur", "Kondapur", "Banjara Hills", "Jubilee Hills", "Secunderabad", "Kukatpally", "Begumpet", "Ameerpet"],
    areasNote: "We can target Hyderabad localities such as:",
    results: ["06"],
    faqs: [
      { q: "Do you take on Hyderabad clients?", a: "Yes. We are a US focused agency that also works with established Indian companies, including Hyderabad software firms, hospitals and service businesses." },
      { q: "Where is your office?", a: "We work remotely and have no office in India. Your Google listing keeps only your own address." },
      { q: "How much will it cost?", a: "Plans are $1,500 a month (Starter) or $3,500 a month (Growth) in US dollars, paid in rupees at the current rate. Larger work is quoted." },
      { q: "Can you help a hospital or clinic?", a: "Yes. We build treatment and doctor pages, keep each branch profile accurate and fix technical problems, without adding any medical claims you have not already made." },
      { q: "How soon can we expect progress?", a: "Site and profile fixes can show within weeks. New pages in competitive sectors usually need four to six months." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Chennai
  {
    slug: "chennai",
    parent: "india",
    kind: "city",
    name: "Chennai",
    short: "Chennai",
    country: "India",
    keyword: "seo company chennai",
    title: "SEO Company Chennai | Best SEO Company",
    metaDescription: "SEO company for Chennai manufacturers, exporters, clinics and service firms: technical SEO, local SEO and link building. Plans from $1,500 USD a month.",
    h1: "SEO Company in Chennai",
    answer:
      "Tamil Nadu has more factories than any other Indian state, and Chennai district alone has more than 451,000 registered micro, small and medium enterprises. Best SEO Company helps Chennai manufacturers, exporters, healthcare providers and service firms reach buyers through Google. We fix technical issues, write product and capability pages, set up a complete Google Business Profile and earn links from relevant industry sites. Published plans begin at $1,500 USD a month.",
    marketIntro:
      "Chennai is the commercial capital of India's leading factory state. Tamil Nadu counted 39,666 factories in 2022-23, about 16% of the national total.",
    facts: [
      { stat: "4,646,732", text: "people lived in Chennai at the 2011 census, the same figure recorded for Chennai district.", source: POP_CITY },
      { stat: "451,575", text: "enterprises were registered on the Udyam portal in Chennai district in December 2026, the eighth most of India's 788 districts.", source: U_T },
      { stat: "39,666", text: "factories operated in Tamil Nadu in 2022-23, more than in any other state. State figure.", source: ASI },
      { stat: "100,229", text: "companies were active in Tamil Nadu in 2022-23, up from 76,433 in 2018-19. State figure.", source: CO_ACT },
      { stat: "1,174,899", text: "foreign tourist visits were recorded in Tamil Nadu in 2023. State figure.", source: FTV },
    ],
    industriesNote: "matched to Chennai's manufacturing, health and service economy",
    industries: [
      { slug: "medical-seo", why: "Patients compare Chennai hospitals and clinics carefully before they book. Treatment pages, specialist profiles and reviews on Google Maps help patients choose with confidence." },
      { slug: "contractor-seo", why: "Factories, warehouses and new housing keep Chennai contractors busy. Project pages by building type and locality help developers and plant managers find you." },
      { slug: "car-dealer-seo", why: "Chennai is a major automotive centre with many dealerships. Indexable stock pages and a strong profile for every showroom bring buyers who research online first." },
    ],
    searchNotes: [
      { title: "Industrial buyers search by specification", body: "Procurement teams search for exact parts, grades and processes. Capability and product pages that use those terms rank better than a single list of services." },
      { title: "English and Tamil", body: "Business searches are mostly in English, while many consumers search in Tamil. We check the demand before suggesting Tamil pages." },
      { title: "Corridors and suburbs", body: "OMR, Guindy, Ambattur and Sriperumbudur each attract different businesses. Local pages and profiles should match the corridors you serve." },
      { title: "Port and airport traffic", body: "Freight forwarders, customs agents and logistics firms around the port and the airport serve buyers who search by route and cargo type. A page for each lane or service tends to outrank a single generic services page." },
      { title: "Exporters need international pages", body: "Many Chennai manufacturers sell abroad. Pages written for overseas buyers, with correct country targeting, open a second market from the same site." },
    ],
    offer: [
      { title: "Technical SEO", body: "Speed, structure and indexing repairs for manufacturing and catalogue websites.", href: "/services/technical-seo" },
      { title: "Link building", body: "Links from industry, trade and Indian business publications that buyers trust.", href: "/services/link-building" },
      { title: "Local SEO", body: "Map tracking across Chennai localities and industrial areas.", href: "/services/local-seo" },
      { title: "Enterprise SEO", body: "For large manufacturers with many product lines and several websites.", href: "/services/enterprise-seo" },
    ],
    areas: ["T. Nagar", "Anna Nagar", "Adyar", "Velachery", "OMR", "Guindy", "Nungambakkam", "Ambattur", "Porur", "Sriperumbudur"],
    areasNote: "We can target Chennai localities and industrial areas, for example:",
    results: ["02"],
    faqs: [
      { q: "Do you work with Chennai manufacturers?", a: "Yes. Manufacturers and exporters are a good fit, because their buyers research online before they request a quote." },
      { q: "Do you have an office in Chennai?", a: "No. We are remote, claim no Indian premises and only use your own address on your listing." },
      { q: "How much do your plans cost?", a: "Starter costs $1,500 and Growth $3,500 each month in US dollars, paid in rupees at the exchange rate on the day. Bigger programs are quoted separately." },
      { q: "Can you help us reach buyers outside India?", a: "Yes. We write pages for overseas buyers, set up country targeting and earn links from sites those buyers read." },
      { q: "How long does it take?", a: "Technical work can help within weeks. Product and capability pages usually rank steadily after three to six months." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Pune
  {
    slug: "pune",
    parent: "india",
    kind: "city",
    name: "Pune",
    short: "Pune",
    country: "India",
    keyword: "seo company pune",
    title: "SEO Company Pune | Best SEO Company",
    metaDescription: "SEO company for Pune businesses: local SEO, technical SEO, SaaS and manufacturing SEO across Pune and Pimpri Chinchwad. Plans from $1,500 USD a month.",
    h1: "SEO Company in Pune",
    answer:
      "Pune district has more registered micro, small and medium enterprises than any other district in India: 1,086,885 in December 2026. Best SEO Company helps Pune manufacturers, software firms, education providers and local service businesses stand out on Google in that crowded market. We fix technical issues, build service and locality pages, keep your Google Business Profile complete and earn relevant links. Plans start at $1,500 USD a month, published openly on our site.",
    marketIntro:
      "Pune district is home to two large cities, Pune and Pimpri Chinchwad, and their surrounding industrial belts. Its small business register is bigger than those of Thane, Mumbai or Bengaluru, with services making up four in five registrations.",
    facts: [
      { stat: "1,086,885", text: "enterprises were registered on the Udyam portal in Pune district in December 2026, the highest of all 788 districts in India.", source: U_T },
      { stat: "9,429,408", text: "people lived in Pune district at the 2011 census, of whom 5,751,182 lived in urban areas.", source: POP_DIST },
      { stat: "3,124,458", text: "people lived in Pune city in 2011, and another 1,727,692 in Pimpri Chinchwad.", source: POP_CITY },
      { stat: "217,304", text: "of Pune district's registered enterprises were in manufacturing, including 599 medium sized firms.", source: U_M },
      { stat: "23,733", text: "new companies were registered in Maharashtra during 2024-25, more than in any other state. State figure.", source: CO_NEW },
    ],
    industriesNote: "matched to Pune's manufacturing, software and education sectors",
    industries: [
      { slug: "saas-seo", why: "Pune has a large software and IT services community around Hinjewadi and Kharadi. Content that ranks for buyer problems builds a pipeline that does not depend on referrals." },
      { slug: "car-dealer-seo", why: "Pune is a major automotive hub with many dealerships across the city. Stock pages and a strong profile per showroom bring buyers who compare online before visiting." },
      { slug: "medical-seo", why: "Hospitals and clinics serve a large and growing population across both cities. Treatment and doctor pages with real reviews help patients choose where to go." },
    ],
    searchNotes: [
      { title: "More competitors than anywhere else", body: "With more registered small businesses than any other district, Pune is crowded. Depth on a few valuable services usually beats thin pages on many." },
      { title: "Pune and Pimpri Chinchwad", body: "Customers in Pimpri Chinchwad, Chakan and Talegaon search differently from those in central Pune. We build pages for each area you actually serve." },
      { title: "Marathi, Hindi and English", body: "Most business searches are in English, with Marathi and Hindi common for local services. We check the data before recommending extra languages." },
      { title: "Students and education", body: "Pune draws students from across India to its colleges and coaching centres. Institutes that publish clear course, fee and admission pages capture searches parents and students make long before they visit." },
      { title: "Industrial suppliers", body: "Manufacturing suppliers in Chakan and Bhosari sell to engineers and buyers who search by part and process. Detailed capability pages win those searches." },
    ],
    offer: [
      { title: "Local SEO", body: "Map tracking across Pune and Pimpri Chinchwad localities.", href: "/services/local-seo" },
      { title: "Small business SEO", body: "A focused plan for the micro and small firms that make up most of the Pune register.", href: "/services/small-business-seo" },
      { title: "Technical SEO", body: "Speed, structure and indexing fixes for business and software websites.", href: "/services/technical-seo" },
      { title: "Google Business Profile", body: "Accurate categories, services, photos and a review routine your staff can keep up.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Hinjewadi", "Kharadi", "Baner", "Kothrud", "Viman Nagar", "Hadapsar", "Wakad", "Pimpri Chinchwad", "Chakan", "Shivajinagar"],
    areasNote: "We can target localities across Pune district, including:",
    results: ["05"],
    faqs: [
      { q: "Do you work with Pune businesses?", a: "Yes. Our main market is the US, and we accept Pune companies that want steady growth from Google, from software firms to manufacturers." },
      { q: "Are you based in Pune?", a: "No. We have no office in India and will not list one. All work is handled online." },
      { q: "What are your prices?", a: "Starter is $1,500 per month and Growth $3,500 per month, priced in US dollars and paid in rupees. Plans are month to month after the first 90 days." },
      { q: "Is SEO worth it for a small Pune firm?", a: "It can be if your average customer is worth enough to cover a monthly plan. Our Starter plan suits established small firms more than very new ones." },
      { q: "How long until results?", a: "Fixes to your site and profile can help in weeks. New service pages usually take three to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Kolkata
  {
    slug: "kolkata",
    parent: "india",
    kind: "city",
    name: "Kolkata",
    short: "Kolkata",
    country: "India",
    keyword: "seo company kolkata",
    title: "SEO Company Kolkata | Best SEO Company",
    metaDescription: "SEO company for Kolkata businesses: local SEO, technical SEO, ecommerce SEO and link building for eastern India. Plans from $1,500 USD a month.",
    h1: "SEO Company in Kolkata",
    answer:
      "West Bengal had 135,452 active companies in 2022-23, the third highest number in India, and Kolkata district has nearly 196,000 registered micro, small and medium enterprises. Best SEO Company helps Kolkata traders, manufacturers, hotels and service firms win more customers from Google. We fix technical SEO, write locality and service pages, complete your Google Business Profile and build relevant links. Published plans start at $1,500 USD a month, with no lock in after 90 days.",
    marketIntro:
      "Kolkata is the capital of West Bengal, which ranks behind only Maharashtra and Delhi for active companies, and the state recorded more than 2.7 million foreign tourist visits in 2023.",
    facts: [
      { stat: "4,496,694", text: "people lived in the Kolkata Municipal Corporation area at the 2011 census. Haora, across the river, had another 1,077,075.", source: POP_CITY },
      { stat: "195,710", text: "enterprises were registered on the Udyam portal in Kolkata district in December 2026, including 8,617 small and 1,053 medium firms.", source: U_T },
      { stat: "135,452", text: "companies were active in West Bengal in 2022-23, the third most of any state or union territory. State figure.", source: CO_ACT },
      { stat: "2,706,942", text: "foreign tourist visits were recorded in West Bengal in 2023. State figure.", source: FTV },
      { stat: "6,428", text: "new companies were registered in West Bengal during 2024-25. State figure.", source: CO_NEW },
    ],
    industriesNote: "matched to Kolkata's trade, hospitality and health sectors",
    industries: [
      { slug: "hotel-seo", why: "West Bengal recorded 2.7 million foreign tourist visits in 2023. Kolkata hotels that rank for area and occasion searches take more direct bookings." },
      { slug: "medical-seo", why: "Kolkata hospitals and specialist clinics compete for patients who compare options online. Treatment pages and specialist profiles help patients compare options before travelling." },
      { slug: "accountant-seo", why: "A large company base needs accountants, auditors and tax advisers. Service pages for each type of client, plus reviews, help firms appear for those searches." },
    ],
    searchNotes: [
      { title: "A trading city", body: "Wholesale traders and distributors who sell beyond the city need product and category pages, so buyers in other states can find them online and not only through contacts." },
      { title: "Bengali and English", body: "Consumers often search in Bengali while business buyers use English. We look at real query data before suggesting Bengali pages." },
      { title: "Salt Lake, New Town and the old centre", body: "Results in Salt Lake Sector V and New Town differ from those around Park Street or Burrabazar. We track rankings in each area you serve." },
      { title: "Festival season peaks", body: "Durga Puja is the biggest festival season in Kolkata. Retailers, caterers and hotels that update their pages, offers and profiles weeks ahead are ready when shoppers and visitors start searching." },
      { title: "Older websites, quick wins", body: "Many established Kolkata firms run sites built years ago. Speed, mobile layout and indexing fixes often bring the fastest gains." },
    ],
    offer: [
      { title: "Technical SEO", body: "Speed, mobile and indexing repairs for older business websites.", href: "/services/technical-seo" },
      { title: "Local SEO", body: "Map pack tracking across Kolkata, Salt Lake, New Town and Howrah.", href: "/services/local-seo" },
      { title: "Ecommerce SEO", body: "Category and product pages for traders selling online across India.", href: "/services/ecommerce-seo" },
      { title: "Link building", body: "Links from relevant Indian business, trade and regional sites.", href: "/services/link-building" },
    ],
    areas: ["Park Street", "Salt Lake", "New Town", "Ballygunge", "Burrabazar", "Esplanade", "Behala", "Garia", "Dum Dum", "Howrah"],
    areasNote: "We can target Kolkata localities and nearby areas, for example:",
    results: ["12"],
    faqs: [
      { q: "Do you work with businesses in Kolkata?", a: "Yes. We are mainly a US agency, and we take on established Kolkata firms that want more customers from Google." },
      { q: "Do you have a Kolkata office?", a: "No. We do not have premises in India, and we keep your own address as the only one on your listing." },
      { q: "What does a plan cost?", a: "Starter is $1,500 USD and Growth $3,500 USD each month, paid in rupees at the exchange rate. You can stop any month after 90 days." },
      { q: "Can you help a trader sell across India?", a: "Yes. We build category and product pages that rank nationally and make sure Google can crawl your full catalogue." },
      { q: "When will we see changes?", a: "Technical and profile fixes can help within weeks. New pages usually need three to six months to settle in the rankings." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Ahmedabad
  {
    slug: "ahmedabad",
    parent: "india",
    kind: "city",
    name: "Ahmedabad",
    short: "Ahmedabad",
    country: "India",
    keyword: "seo company ahmedabad",
    title: "SEO Company Ahmedabad | Best SEO Company",
    metaDescription: "SEO company for Ahmedabad manufacturers, exporters and local businesses: technical SEO, ecommerce SEO and local SEO. Plans from $1,500 USD a month.",
    h1: "SEO Company in Ahmedabad",
    answer:
      "Ahmedabad district had 603,761 registered micro, small and medium enterprises in December 2026, the fourth most in India, and three in ten were manufacturers. Best SEO Company helps Ahmedabad manufacturers, exporters, textile firms and local service businesses get found by buyers on Google. We fix technical issues, write product and service pages, complete your Google Business Profile and earn links from relevant industry sites. Published plans start at $1,500 USD a month.",
    marketIntro:
      "Ahmedabad is the commercial centre of Gujarat, which has the second most factories of any Indian state. The district's small business register leans more towards manufacturing than any other big city district we cover.",
    facts: [
      { stat: "5,633,927", text: "people lived in Ahmedabad at the 2011 census, according to the metropolitan cities table.", source: POP_CITY },
      { stat: "603,761", text: "enterprises were registered on the Udyam portal in Ahmedabad district in December 2026, the fourth most of India's 788 districts.", source: U_T },
      { stat: "181,319", text: "of the district's registered small enterprises were manufacturers, about 30% of the total.", source: U_M },
      { stat: "31,031", text: "factories operated in Gujarat in 2022-23, second only to Tamil Nadu and up from 26,842 in 2018-19. State figure.", source: ASI },
      { stat: "3,444", text: "startups were recognised by DPIIT in Gujarat in 2024, up from 881 in 2020. State figure.", source: DPIIT },
    ],
    industriesNote: "matched to Ahmedabad's manufacturing and trading economy",
    industries: [
      { slug: "contractor-seo", why: "Factory, warehouse and housing projects keep Ahmedabad builders busy. Project pages by type and area help developers and plant owners shortlist you." },
      { slug: "car-dealer-seo", why: "Gujarat's growing industrial base supports a busy vehicle market. Dealers who publish indexable stock and keep every showroom profile current win more online buyers." },
      { slug: "medical-seo", why: "Ahmedabad hospitals and clinics serve patients from across Gujarat. Treatment pages, doctor profiles and real reviews help patients decide." },
    ],
    searchNotes: [
      { title: "Manufacturers sell to engineers", body: "Industrial buyers search by product, grade and process. A page for each product line with real specifications ranks far better than a general catalogue PDF." },
      { title: "Gujarati and English", body: "Business buyers mostly search in English, while local consumers also use Gujarati. We check search data before recommending Gujarati pages." },
      { title: "Industrial estates and the city", body: "Naroda, Vatva and Changodar attract very different searches from Navrangpura or SG Highway. We match pages and profiles to the areas you serve." },
      { title: "Textiles and chemicals", body: "Ahmedabad has long been known for textile mills and chemical plants. Buyers in those trades search for exact fabric counts, finishes or compound names, so detailed product pages matter more than a slogan on the home page." },
      { title: "Exporters and global buyers", body: "Many Ahmedabad firms export. English pages written for overseas buyers, with proper country targeting, can open new markets from the same website." },
    ],
    offer: [
      { title: "Technical SEO", body: "Fixes for speed, crawling and catalogue structure on manufacturing websites.", href: "/services/technical-seo" },
      { title: "Ecommerce SEO", body: "Category and product page strategy for Gujarat brands selling online.", href: "/services/ecommerce-seo" },
      { title: "Local SEO", body: "Map tracking across Ahmedabad localities and industrial estates.", href: "/services/local-seo" },
      { title: "SEO consulting", body: "Audits and strategy for in-house marketing teams at larger firms.", href: "/services/seo-consultant" },
    ],
    areas: ["Navrangpura", "SG Highway", "Prahlad Nagar", "Satellite", "Bodakdev", "Maninagar", "Naroda", "Vatva", "Changodar", "Gandhinagar"],
    areasNote: "We can target Ahmedabad localities and industrial areas such as:",
    results: ["16"],
    faqs: [
      { q: "Do you work with Ahmedabad manufacturers?", a: "Yes. Manufacturers and exporters suit SEO well, because buyers research suppliers online before they ask for a quote." },
      { q: "Do you have an Ahmedabad office?", a: "No. We are a remote agency with no premises in India and never add an address we do not have." },
      { q: "How much does it cost?", a: "Our Starter plan is $1,500 and Growth is $3,500 per month, both in US dollars and paid in rupees. Larger programs get a custom quote." },
      { q: "Can you help us export more?", a: "Yes. We write pages aimed at buyers abroad, set up country targeting and earn links from international trade sites." },
      { q: "How long does SEO take?", a: "Technical fixes can help within weeks. Product pages for competitive industrial terms usually need three to six months." },
    ],
    updated: UPDATED,
  },
];
