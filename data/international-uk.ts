/**
 * UK city pages added 18 Dec 2026 (owner request: more city pages in Europe).
 * Every figure comes from two ONS files, checked on 18 Dec 2026:
 * - UK business: activity, size and location 2026 workbook, Table 1 (industry) and Table 10 (size bands).
 *   Counts are published rounded to the nearest 5.
 * - Population estimates for the UK, mid-2025: MYE2 (mid-2025), MYE4 (mid-2024), MYE5 (density).
 * Shares and changes are simple arithmetic on those published figures.
 */
import type { Source } from "./locations";
import type { IntlPage } from "./international-types";

const BUS: Source = { label: "Office for National Statistics, UK business: activity, size and location 2026 workbook, Table 1", url: "https://www.ons.gov.uk/file?uri=/businessindustryandtrade/business/activitysizeandlocation/datasets/ukbusinessactivitysizeandlocation/2026/ukbusinessworkbook2026.xlsx" };
const SIZE: Source = { label: "Office for National Statistics, UK business: activity, size and location 2026 workbook, Table 10", url: BUS.url };
const POP: Source = { label: "Office for National Statistics, Population estimates for the UK, mid-2025 (MYE2 and MYE4 tables)", url: "https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/populationandmigration/populationestimates/datasets/populationestimatesforukenglandandwalesscotlandandnorthernireland/mid2025/mye25tablesuk.xlsx" };
const DENS: Source = { label: "Office for National Statistics, Population estimates for the UK, mid-2025 (MYE5 table)", url: POP.url };
const UPDATED = "2026-12-18";

export const ukCityPages: IntlPage[] = [
  // ───────────────────────────── Leeds
  {
    slug: "leeds",
    parent: "uk",
    kind: "city",
    name: "Leeds",
    short: "Leeds",
    country: "United Kingdom",
    keyword: "seo company leeds",
    title: "SEO Company Leeds | Best SEO Company",
    metaDescription: "SEO company for Leeds and West Yorkshire businesses: local SEO by area, technical fixes, content and links. Published plans from $1,500 a month. Free audit.",
    h1: "SEO Company in Leeds",
    answer:
      "Leeds has close to thirty thousand registered businesses, and on any search for a local service most of them are fighting over the same three map pack places. Best SEO Company gives Leeds firms a plan for that fight: an area page for each part of the city you cover, a properly kept Google Business Profile, technical repairs, and links earned from Yorkshire and national sites. We publish our prices, starting at $1,500 a month after an initial 90 days.",
    marketIntro:
      "Leeds is the largest council area in West Yorkshire by population and holds more registered enterprises than Manchester's council area. Professional firms lead the count, with builders and trades close behind, so search competition is heavy in both office services and home improvement.",
    facts: [
      { stat: "29,830", text: "VAT or PAYE registered enterprises were based in the Leeds council area in 2026.", source: BUS },
      { stat: "4,865", text: "Leeds enterprises work in professional, scientific and technical activities, the largest group. Construction follows with 3,850 and business administration and support with 2,600.", source: BUS },
      { stat: "75.5%", text: "of Leeds enterprises (22,515) employ fewer than five people.", source: SIZE },
      { stat: "840,550", text: "people lived in the Leeds council area at mid-2025, against 842,884 a year earlier.", source: POP },
      { stat: "80,980", text: "enterprises were registered across West Yorkshire as a whole, where construction (10,890) narrowly outnumbers professional services (10,855).", source: BUS },
    ],
    industriesNote: "chosen from the three largest Leeds business groups that buy SEO most often",
    industries: [
      { slug: "accountant-seo", why: "Nearly 4,900 Leeds enterprises sell professional expertise, from accountants to consultants. A practice stands out with one page per service, such as payroll, R&D tax claims or year end accounts, plus reviews that name the work done." },
      { slug: "contractor-seo", why: "Construction is the second largest group in Leeds and the largest across West Yorkshire. Homeowners in Horsforth or Garforth ring whichever builder looks credible first on Maps, so job photos and a district page for each area pay back fast." },
      { slug: "saas-seo", why: "More than 2,100 Leeds businesses work in information and communication. Software and digital firms need pages that rank for the problems their buyers type into Google, not just for a product name few people know yet." },
    ],
    searchNotes: [
      { title: "Leeds is a city of districts", body: "Someone searching in Headingley sees different map results from someone in Morley or Wetherby. Firms covering the whole council area need a page and a set of listing signals for each district they want work from." },
      { title: "West Yorkshire is one market", body: "Many Leeds customers live in Bradford, Wakefield or Kirklees and search across council lines. We map which neighbouring towns are worth a page based on where your enquiries come from now." },
      { title: "Micro firms against national brands", body: "Three in four Leeds enterprises have fewer than five staff, yet page one often holds national chains and comparison sites. Small firms win by owning narrow searches with clear intent rather than broad, expensive terms." },
      { title: "Answers that AI assistants repeat", body: "People increasingly ask AI tools for a recommended accountant or builder in Leeds. Consistent details across directories, service pages that answer questions directly and genuine reviews make you easier to name." },
    ],
    offer: [
      { title: "Local SEO across Leeds", body: "Map pack tracking from the city centre to Otley and Pudsey, and district pages built around the work each area actually sends you.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Correct categories, a full service list, regular photos and a review routine your team will keep up.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Speed, mobile layout, indexing and structured data repaired so Google can read every page you publish.", href: "/services/technical-seo" },
      { title: "Content and link building", body: "Guides and service pages that answer Leeds buyers' questions, promoted to earn links from Yorkshire and UK trade sites.", href: "/services/link-building" },
    ],
    areas: ["City Centre", "Headingley", "Chapel Allerton", "Roundhay", "Horsforth", "Morley", "Pudsey", "Garforth", "Otley", "Wetherby"],
    areasNote: "We target districts across the Leeds council area and the wider West Yorkshire towns your customers come from, such as:",
    results: ["02"],
    faqs: [
      { q: "Do you have an office in Leeds?", a: "No. Our team works remotely and we never put an invented Leeds address on your listing. Calls happen on video and every report comes by email." },
      { q: "Which plan suits a Leeds business?", a: "A firm with one location usually starts on Starter at $1,500 a month. Growth at $3,500 a month adds more content and links, which suits crowded areas such as professional services in the city centre. Prices are in US dollars." },
      { q: "Can one website rank in Leeds and Bradford at once?", a: "Yes, if each place has its own useful page and your profile lists the areas you serve. One page that names every town rarely ranks anywhere." },
      { q: "How soon will a Leeds firm see results?", a: "Profile and technical fixes often move rankings within weeks. New service and district pages usually take three to six months to settle." },
      { q: "Do you use British English?", a: "Always. Pages say solicitor, joiner and postcode, because those are the words people in Leeds type into Google." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Glasgow
  {
    slug: "glasgow",
    parent: "uk",
    kind: "city",
    name: "Glasgow",
    short: "Glasgow",
    country: "United Kingdom",
    keyword: "seo company glasgow",
    title: "SEO Company Glasgow | Best SEO Company",
    metaDescription: "SEO company for Glasgow businesses: map pack rankings, Google Business Profile, technical SEO and content for Scottish searches. From $1,500 a month.",
    h1: "SEO Company in Glasgow",
    answer:
      "Glasgow is Scotland's biggest city and one of the few UK council areas that grew in the latest population estimates. Best SEO Company helps Glasgow shops, restaurants, trades and professional firms appear when nearby people search Google and Google Maps. Monthly work covers your Business Profile, neighbourhood pages from the Merchant City to Shawlands, technical fixes and links from Scottish sites. Plans start at $1,500 a month, month to month after the first 90 days.",
    marketIntro:
      "Glasgow packs more than 3,700 people into every square kilometre of the council area, so most customers live within a short trip of several competitors. Retail and hospitality are unusually large here: together they account for more than one in five Glasgow enterprises.",
    facts: [
      { stat: "20,585", text: "VAT or PAYE registered enterprises traded in Glasgow City in 2026.", source: BUS },
      { stat: "2,370", text: "Glasgow enterprises are retailers and 2,200 run accommodation and food businesses. Only professional, scientific and technical firms (2,980) are more numerous.", source: BUS },
      { stat: "72.2%", text: "of Glasgow enterprises (14,860) have fewer than five employees, a lower share than Leeds, Liverpool or Bristol.", source: SIZE },
      { stat: "654,330", text: "residents lived in Glasgow City at mid-2025, up 4,010 on mid-2024.", source: POP },
      { stat: "3,747", text: "people per square kilometre live in Glasgow City, across 174.6 square kilometres.", source: DENS },
    ],
    industriesNote: "matched to the largest Glasgow business groups by count",
    industries: [
      { slug: "law-firm-seo", why: "Professional, scientific and technical firms are Glasgow's largest group. Scottish law uses its own terms, such as solicitor advocate and executry, so legal pages written for England miss the searches Glasgow clients make." },
      { slug: "restaurant-seo", why: "About 2,200 Glasgow enterprises serve food, drink or rooms. Diners choose from Maps on their phone, which rewards current hours, a menu Google can read and photos taken this season." },
      { slug: "contractor-seo", why: "Some 2,080 Glasgow firms work in construction. Homeowners in the West End or the Southside call whoever looks established in the map pack, so reviews that name the job and area carry real weight." },
    ],
    searchNotes: [
      { title: "Scottish terms change the keywords", body: "Glasgow searchers use words such as flat, close, tenement, factor and solicitor in ways that differ from England. We research the exact phrases local customers type before writing a single page." },
      { title: "A dense city means tight map radiuses", body: "With so many people per square kilometre, the map pack in Finnieston can look very different from the one in Dennistoun a couple of miles away. Tracking rankings street by street shows where you really appear." },
      { title: "Shoppers search before they travel", body: "Retail is Glasgow's second largest business group. Shops win footfall by keeping stock information, opening hours and product photos current on their Business Profile and website." },
      { title: "Beyond the council boundary", body: "Many customers live in Paisley, East Kilbride or Clydebank and search for Glasgow businesses. We decide with you which nearby towns justify their own landing page." },
    ],
    offer: [
      { title: "Neighbourhood local SEO", body: "Grid tracking across the city centre, West End and Southside, plus a page for each neighbourhood worth winning.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Profile categories, products, photos and posts set up properly, with a simple way to ask happy customers for reviews.", href: "/services/google-business-profile-seo" },
      { title: "Small business SEO", body: "A short list of high-intent pages for firms with a small team, built first so enquiries start sooner.", href: "/services/small-business-seo" },
      { title: "Technical SEO", body: "Faster templates, clean redirects and structured data so every Glasgow page can be crawled and understood.", href: "/services/technical-seo" },
    ],
    areas: ["City Centre", "Merchant City", "West End", "Finnieston", "Partick", "Dennistoun", "Southside", "Shawlands", "Paisley", "East Kilbride"],
    areasNote: "We target neighbourhoods inside Glasgow City and nearby towns where your customers live, for example:",
    results: ["12"],
    faqs: [
      { q: "Is there a Glasgow office?", a: "No. We are a remote team and say so openly. We never add a Glasgow address we do not have to your listing or website." },
      { q: "What does SEO cost for a Glasgow business?", a: "Our Starter plan is $1,500 a month and Growth is $3,500 a month, both billed in US dollars. The first 90 days are a fixed start, then it runs month to month." },
      { q: "Do you understand Scottish search terms?", a: "Yes. Keyword research is done on Glasgow results, so pages use the words Scottish customers actually type, not English or American ones." },
      { q: "Can you help a Glasgow shop get more footfall?", a: "Yes. For shops the work centres on the Business Profile: products, opening hours, photos, reviews and directions. Those decide most map clicks." },
      { q: "How long before we see changes?", a: "Profile and technical changes can move rankings in a few weeks. New pages usually need three to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Edinburgh
  {
    slug: "edinburgh",
    parent: "uk",
    kind: "city",
    name: "Edinburgh",
    short: "Edinburgh",
    country: "United Kingdom",
    keyword: "seo company edinburgh",
    title: "SEO Company Edinburgh | Best SEO Company",
    metaDescription: "SEO company for Edinburgh firms, hotels and clinics: local SEO, technical SEO, content and Google Business Profile work. From $1,500 a month. Free audit.",
    h1: "SEO Company in Edinburgh",
    answer:
      "Almost one in five Edinburgh enterprises sells professional or technical services, a higher share than any other city we cover in the UK. Best SEO Company helps those firms, and the city's hotels, restaurants and tech companies, earn steady enquiries from Google and AI search. The work: service pages that answer buyers' questions, a complete Business Profile, technical repairs and links from respected Scottish and UK sites. Published plans begin at $1,500 a month.",
    marketIntro:
      "Edinburgh's business base leans towards expertise and visitors. Professional firms lead by a wide margin, accommodation and food services come second, and information and communication businesses are nearly as numerous as builders.",
    facts: [
      { stat: "18,635", text: "VAT or PAYE registered enterprises were based in the City of Edinburgh council area in 2026.", source: BUS },
      { stat: "3,580", text: "Edinburgh enterprises work in professional, scientific and technical activities, 19.2% of the total.", source: BUS },
      { stat: "1,960", text: "Edinburgh enterprises run accommodation and food services, the second largest group, ahead of construction (1,690) and information and communication (1,630).", source: BUS },
      { stat: "695", text: "Edinburgh enterprises work in finance and insurance, more than in Glasgow City (420).", source: BUS },
      { stat: "531,370", text: "people lived in the City of Edinburgh at mid-2025.", source: POP },
    ],
    industriesNote: "matched to Edinburgh's three largest business groups",
    industries: [
      { slug: "law-firm-seo", why: "Professional services are the biggest group in Edinburgh. Firms win clients with a page per practice area, named solicitors with visible credentials and fee guidance that answers the first question every client asks." },
      { slug: "hotel-seo", why: "Close to two thousand Edinburgh enterprises provide rooms, food or drink. Hotels and guest houses can take more direct bookings by ranking for the area and type of stay, rather than paying commission on every reservation." },
      { slug: "saas-seo", why: "Over 1,600 Edinburgh businesses work in information and communication. Software firms grow faster with content that ranks for the problems their buyers search for, in the UK and abroad." },
    ],
    searchNotes: [
      { title: "Visitors search differently from residents", body: "A tourist types hotel near the Royal Mile; a resident types plumber Morningside. Businesses that serve both need separate pages, because Google matches each searcher to a different intent." },
      { title: "Expertise has to be visible", body: "For law, finance and consulting, Google and buyers look for proof: named people, qualifications, case examples and reviews. Pages without that evidence rarely rank for valuable Edinburgh searches." },
      { title: "Festival season changes demand", body: "Searches for places to stay and eat rise sharply around the August festivals. Hospitality businesses do best when pages and profiles are updated weeks before demand peaks, not during it." },
      { title: "Leith and the New Town are different markets", body: "Map results shift between Leith, Stockbridge, Bruntsfield and Portobello. We track where you appear and add area pages only where enquiries justify them." },
    ],
    offer: [
      { title: "Technical SEO", body: "Speed, crawl and structured data fixes first, so well written Edinburgh pages are not held back by the site under them.", href: "/services/technical-seo" },
      { title: "Local SEO by area", body: "Map tracking across the Old Town, New Town, Leith and the suburbs, with pages for the areas that bring work.", href: "/services/local-seo" },
      { title: "AI search visibility", body: "Answer first content and consistent business details so AI Overviews and assistants can cite you.", href: "/services/answer-engine-optimization" },
      { title: "Link building", body: "Links earned from Scottish publications, industry bodies and partners, never bought in bulk.", href: "/services/link-building" },
    ],
    areas: ["Old Town", "New Town", "Leith", "Stockbridge", "Morningside", "Bruntsfield", "Portobello", "Corstorphine", "Musselburgh", "Livingston"],
    areasNote: "We work with Edinburgh businesses across the council area and the nearby Lothian towns, such as:",
    results: ["04"],
    faqs: [
      { q: "Do you take on Edinburgh law and finance firms?", a: "Yes. We do not claim regulatory expertise, and we write only what a firm already states about its services. Our job is to make that expertise visible and easy for Google to understand." },
      { q: "Can you help a hotel get more direct bookings?", a: "Yes. We build pages for the stay types and areas guests search for, keep the Business Profile current and fix technical issues on the booking path." },
      { q: "Where is your team based?", a: "We work remotely and have no Edinburgh premises. Audits, calls and monthly reports are all handled online." },
      { q: "What do you charge?", a: "Starter is $1,500 a month and Growth is $3,500 a month in US dollars. Larger programs are quoted. After the first 90 days you can cancel any month." },
      { q: "How long does SEO take in Edinburgh?", a: "Expect profile and technical gains in weeks and steady rankings for new pages in three to six months. Competitive professional niches can take longer." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Liverpool
  {
    slug: "liverpool",
    parent: "uk",
    kind: "city",
    name: "Liverpool",
    short: "Liverpool",
    country: "United Kingdom",
    keyword: "seo company liverpool",
    title: "SEO Company Liverpool | Best SEO Company",
    metaDescription: "SEO company for Liverpool and Merseyside businesses: map pack rankings, technical SEO, content and reviews. Published plans from $1,500 a month. Free audit.",
    h1: "SEO Company in Liverpool",
    answer:
      "Liverpool is one of the most densely populated council areas in the UK, with over 4,500 residents per square kilometre, so every trade, venue and practice has rivals a few streets away. Best SEO Company helps Liverpool businesses win those close contests on Google: complete Business Profiles, a page for each service and district, technical fixes and links from Merseyside and national sites. Plans start at $1,500 a month after a 90-day start.",
    marketIntro:
      "Liverpool's business mix is evenly spread. Professional services lead, but construction, retail and hospitality are all within a few hundred firms of each other, and nearly four in five enterprises have fewer than five staff.",
    facts: [
      { stat: "14,975", text: "VAT or PAYE registered enterprises traded in the Liverpool council area in 2026.", source: BUS },
      { stat: "2,360", text: "Liverpool enterprises work in professional, scientific and technical activities. Construction has 1,830, retail 1,555 and accommodation and food services 1,550.", source: BUS },
      { stat: "75.9%", text: "of Liverpool enterprises (11,365) employ fewer than five people.", source: SIZE },
      { stat: "4,541", text: "people per square kilometre live in Liverpool, on 111.8 square kilometres; 507,915 residents in total at mid-2025.", source: DENS },
      { stat: "39,930", text: "enterprises were registered across Merseyside (Liverpool, Knowsley, Sefton, St Helens and Wirral), home to 1,479,007 people.", source: BUS },
    ],
    industriesNote: "matched to Liverpool's largest business groups",
    industries: [
      { slug: "law-firm-seo", why: "Professional firms lead Liverpool's business count. Solicitors compete for searches that combine a practice area with a district, so one strong page per area of law and named, reviewed solicitors matter most." },
      { slug: "contractor-seo", why: "More than 1,800 Liverpool firms work in construction and over 5,800 across Merseyside. A builder in Allerton or Wirral gets most calls from the map pack, which rewards job photos and recent reviews." },
      { slug: "restaurant-seo", why: "About 1,550 Liverpool enterprises run restaurants, bars, cafes or rooms. Visitors heading to the Baltic Triangle or Ropewalks choose on their phones from Maps, so menus, hours and photos must be current." },
    ],
    searchNotes: [
      { title: "Visitors and locals at once", body: "Liverpool draws football fans, concert goers and weekend visitors, alongside residents searching for everyday services. Hospitality pages should target visitor intent while service firms focus on the districts they cover." },
      { title: "Merseyside crosses the river", body: "Customers in Wirral, Sefton and St Helens often search for Liverpool firms. We check where your enquiries come from and give the busiest areas their own page." },
      { title: "Close competition rewards detail", body: "In a dense city, the business that answers more questions on its page and its profile usually wins the click. Prices or price ranges, service areas, photos and FAQs all help." },
      { title: "Reviews that name the work", body: "A review that says rewire in Wavertree helps you rank for that job in that place. We set up a simple routine so customers leave that kind of detail." },
    ],
    offer: [
      { title: "Local SEO for Merseyside", body: "Map pack tracking across Liverpool and the Merseyside boroughs, with area pages where they pay off.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Full categories, services, products, photos and posts, plus a review habit your team can keep.", href: "/services/google-business-profile-seo" },
      { title: "Small business SEO", body: "For teams of one to four people: the few pages most likely to produce calls, built in the first months.", href: "/services/small-business-seo" },
      { title: "Technical SEO", body: "Mobile speed, clean redirects and structured data so Google can trust and read your site.", href: "/services/technical-seo" },
    ],
    areas: ["City Centre", "Baltic Triangle", "Ropewalks", "Allerton", "Woolton", "Wavertree", "West Derby", "Wirral", "Sefton", "St Helens"],
    areasNote: "We target Liverpool districts and the Merseyside boroughs around them, including:",
    results: ["05"],
    faqs: [
      { q: "Do you work with small Liverpool businesses?", a: "Yes. Most Liverpool firms have fewer than five staff, and our Starter plan at $1,500 a month is built for single location businesses. Prices are in US dollars." },
      { q: "Is your team in Liverpool?", a: "No. We work remotely and do not list a Liverpool office. Everything from the audit to monthly reports is handled online." },
      { q: "Can you rank us in Wirral as well as Liverpool?", a: "Yes, with a separate page for Wirral and listing signals that show you serve it. Each area needs its own reason to rank." },
      { q: "What happens in the first month?", a: "We audit your site and profile, fix the technical problems that block rankings, research the searches your customers use and plan the first pages." },
      { q: "When will we see results?", a: "Profile and technical changes can lift rankings within weeks. New pages typically take three to six months." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Bristol
  {
    slug: "bristol",
    parent: "uk",
    kind: "city",
    name: "Bristol",
    short: "Bristol",
    country: "United Kingdom",
    keyword: "seo company bristol",
    title: "SEO Company Bristol | Best SEO Company",
    metaDescription: "SEO company for Bristol businesses: local SEO, technical SEO and content for tech firms, trades and studios. Published plans from $1,500 a month. Free audit.",
    h1: "SEO Company in Bristol",
    answer:
      "Bristol has more information and communication businesses than retailers, which makes it one of the most digital local economies we cover. Best SEO Company helps Bristol tech firms, architects, trades and independents turn Google and AI search into enquiries. We fix technical problems, write service and area pages, look after your Business Profile and earn links from West Country and UK sites. Plans start at $1,500 a month, then run month to month after 90 days.",
    marketIntro:
      "Bristol's population is still growing and its business base leans towards knowledge work. Professional and technical firms make up nearly a fifth of all enterprises, and information and communication is the third largest group.",
    facts: [
      { stat: "18,295", text: "VAT or PAYE registered enterprises were based in the City of Bristol in 2026.", source: BUS },
      { stat: "3,320", text: "Bristol enterprises work in professional, scientific and technical activities, 18.1% of all enterprises.", source: BUS },
      { stat: "1,870", text: "Bristol enterprises work in information and communication, more than in retail (1,310) or hospitality (1,350). Construction has 2,165.", source: BUS },
      { stat: "495,260", text: "people lived in Bristol at mid-2025, 1,035 more than at mid-2024.", source: POP },
      { stat: "4,516", text: "residents per square kilometre live in Bristol, on 109.7 square kilometres.", source: DENS },
    ],
    industriesNote: "matched to Bristol's largest business groups",
    industries: [
      { slug: "saas-seo", why: "With almost 1,900 information and communication businesses, Bristol has a large software and digital sector. These firms grow through content that ranks for the problems buyers research before they ever book a demo." },
      { slug: "architect-seo", why: "Architects and designers sit in Bristol's largest group, professional and technical services. Portfolio pages organised by project type and location help clients shortlist a practice before they call." },
      { slug: "contractor-seo", why: "Some 2,165 Bristol firms work in construction. Homeowners in Clifton or Bedminster pick builders from the map pack, so recent reviews and photos of finished jobs make the difference." },
    ],
    searchNotes: [
      { title: "Tech buyers search nationally", body: "Bristol software and digital firms often sell across the UK and abroad. Their SEO looks more like national content strategy than local SEO, and we plan it that way." },
      { title: "Independents compete on character", body: "Bristol's independent shops, studios and cafes win by showing what makes them different: photos, products and reviews that describe the experience, kept current on Google." },
      { title: "Neighbourhoods have strong identities", body: "Searchers often use names such as Clifton, Southville, Redland or Stokes Croft. Pages that speak to those areas match how people actually look for local services." },
      { title: "Bath and the surrounding towns", body: "Customers in Bath, Keynsham and Portishead search for Bristol firms and the other way round. We decide with you which towns justify a dedicated page." },
    ],
    offer: [
      { title: "SEO consulting and content strategy", body: "Topic research and articles that win national searches for Bristol tech and professional firms.", href: "/services/seo-consultant" },
      { title: "Technical SEO", body: "Site speed, JavaScript rendering, indexing and structured data for modern websites.", href: "/services/technical-seo" },
      { title: "Local SEO", body: "Map pack tracking across Bristol neighbourhoods, with area pages where they win work.", href: "/services/local-seo" },
      { title: "Link building", body: "Links earned from West Country media, industry sites and partners, never bought in bulk.", href: "/services/link-building" },
    ],
    areas: ["City Centre", "Clifton", "Redland", "Harbourside", "Bedminster", "Southville", "Stokes Croft", "Bath", "Keynsham", "Portishead"],
    areasNote: "We target Bristol neighbourhoods and the nearby towns your customers search from, for example:",
    results: ["06"],
    faqs: [
      { q: "Do you work with Bristol tech companies?", a: "Yes. For software and digital firms we focus on technical SEO and content that ranks for buyer problems, often for the whole UK rather than only Bristol." },
      { q: "Do you have a Bristol office?", a: "No. Our team is remote and we are open about it. We will never add a Bristol address we do not have." },
      { q: "How much does SEO cost?", a: "Starter is $1,500 a month and Growth $3,500 a month, billed in US dollars, with quotes for larger programs. After the first 90 days you can cancel any month." },
      { q: "Can you help a small independent shop?", a: "Yes. For shops and cafes most of the gain comes from the Business Profile, a few strong pages and a steady flow of reviews." },
      { q: "How quickly does it work?", a: "Technical and profile fixes can show within weeks. Content and new pages usually take three to six months to rank well." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Sheffield
  {
    slug: "sheffield",
    parent: "uk",
    kind: "city",
    name: "Sheffield",
    short: "Sheffield",
    country: "United Kingdom",
    keyword: "seo company sheffield",
    title: "SEO Company Sheffield | Best SEO Company",
    metaDescription: "SEO company for Sheffield and South Yorkshire businesses: local SEO, technical fixes, content and links. Published plans from $1,500 a month. Free SEO audit.",
    h1: "SEO Company in Sheffield",
    answer:
      "Sheffield still makes things: almost 1,200 of its enterprises are in production, more than in Leeds relative to size. Best SEO Company helps Sheffield manufacturers, trades, practices and cafes rank on Google and in AI answers. A plan covers technical fixes, service and area pages, your Google Business Profile, reviews and links from Yorkshire and industry sites. Prices are published, starting at $1,500 a month after a 90-day start.",
    marketIntro:
      "Sheffield spreads over almost 368 square kilometres, much of it hills and green space, so customers search by suburb and drive time. Professional services and construction are close in size, and manufacturing remains a bigger part of the business base than in most UK cities.",
    facts: [
      { stat: "17,310", text: "VAT or PAYE registered enterprises traded in the Sheffield council area in 2026.", source: BUS },
      { stat: "2,445", text: "Sheffield enterprises work in professional, scientific and technical activities. Construction is close behind with 2,145, then retail with 1,520.", source: BUS },
      { stat: "1,195", text: "Sheffield enterprises are in production, which includes manufacturing, compared with 1,575 in Leeds, a council area with 1.7 times as many enterprises.", source: BUS },
      { stat: "579,517", text: "people lived in Sheffield at mid-2025, on 367.9 square kilometres.", source: POP },
      { stat: "42,140", text: "enterprises were registered across South Yorkshire, where construction (6,575) is the largest group.", source: BUS },
    ],
    industriesNote: "matched to Sheffield's largest business groups",
    industries: [
      { slug: "accountant-seo", why: "Professional firms are Sheffield's largest group. Accountants and advisers compete for searches that name a service and a suburb, so a page per service and reviews from local clients carry weight." },
      { slug: "contractor-seo", why: "Construction is nearly as big as professional services in Sheffield and the biggest group across South Yorkshire. Builders in Crookes or Rotherham get calls from the map pack when profiles show real job photos." },
      { slug: "restaurant-seo", why: "About 1,435 Sheffield enterprises run food, drink or rooms. Students and residents pick cafes on Maps, so hours, menus and fresh photos decide most visits." },
    ],
    searchNotes: [
      { title: "Search by suburb and drive time", body: "Sheffield is large and hilly, so customers rarely cross the whole city for a service. Map rankings differ between Hillsborough, Ecclesall Road and the east end, and we track each area you serve." },
      { title: "Manufacturers sell beyond Sheffield", body: "Production firms usually win business across the UK and abroad. Their SEO focuses on product and capability pages that rank for technical searches, not only local ones." },
      { title: "A big student population", body: "Two universities bring a large student audience each year. Cafes, gyms and services near the campuses benefit from pages and posts timed to the academic calendar." },
      { title: "South Yorkshire as one market", body: "Customers in Rotherham, Barnsley and Doncaster search for Sheffield firms. We decide which towns deserve their own page using your enquiry data." },
    ],
    offer: [
      { title: "Local SEO", body: "Map pack tracking across Sheffield suburbs and South Yorkshire towns, with pages for the areas that send work.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Speed, indexing and structured data fixed so product and service pages can rank.", href: "/services/technical-seo" },
      { title: "Google Business Profile", body: "Complete profiles with services, photos, posts and a steady review routine.", href: "/services/google-business-profile-seo" },
      { title: "Enterprise and manufacturer SEO", body: "Capability and product pages that answer engineers' and buyers' technical questions.", href: "/services/enterprise-seo" },
    ],
    areas: ["City Centre", "Kelham Island", "Ecclesall Road", "Hillsborough", "Crookes", "Meadowhall", "Rotherham", "Barnsley", "Doncaster", "Chesterfield"],
    areasNote: "We target Sheffield suburbs and the South Yorkshire towns around them, such as:",
    results: ["11"],
    faqs: [
      { q: "Do you work with Sheffield manufacturers?", a: "Yes. For manufacturers we build pages around capabilities, materials and sectors served, so buyers searching for a specialist process can find you." },
      { q: "Is there a Sheffield office?", a: "No. We are a remote team and do not claim local premises. All calls and reports are online." },
      { q: "What are your prices?", a: "Starter is $1,500 a month and Growth $3,500 a month in US dollars. The first 90 days are a fixed start, then you can cancel any month." },
      { q: "Can you help us rank in Rotherham and Barnsley too?", a: "Yes. Each town gets its own page and profile signals if your enquiries show demand there." },
      { q: "How long does it take?", a: "Profile and technical fixes often show in weeks. New pages usually take three to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Cardiff
  {
    slug: "cardiff",
    parent: "uk",
    kind: "city",
    name: "Cardiff",
    short: "Cardiff",
    country: "United Kingdom",
    keyword: "seo company cardiff",
    title: "SEO Company Cardiff | Best SEO Company",
    metaDescription: "SEO company for Cardiff businesses: local SEO, Google Business Profile, technical SEO and bilingual page planning. Plans from $1,500 a month. Free audit.",
    h1: "SEO Company in Cardiff",
    answer:
      "Cardiff is the capital of Wales and its largest business centre, with over twelve thousand registered enterprises. Best SEO Company helps Cardiff practices, trades, clinics and venues show up when people nearby search Google and Google Maps. A plan covers a complete Business Profile, a page for each service and district, technical repairs, Welsh language pages where demand exists, and links from Welsh and UK sites. Plans start at $1,500 a month.",
    marketIntro:
      "Cardiff's business base is broad. Professional services lead, construction is second, and retail, hospitality and information and communication each have about a thousand enterprises, so competition is spread across many kinds of search.",
    facts: [
      { stat: "12,120", text: "VAT or PAYE registered enterprises were based in the Cardiff council area in 2026.", source: BUS },
      { stat: "1,975", text: "Cardiff enterprises work in professional, scientific and technical activities, the largest group. Construction has 1,385.", source: BUS },
      { stat: "About 1,000 each", text: "Retail (1,020), accommodation and food services (1,015) and information and communication (1,005) are almost equal in size in Cardiff.", source: BUS },
      { stat: "74.4%", text: "of Cardiff enterprises (9,015) have fewer than five employees.", source: SIZE },
      { stat: "381,516", text: "people lived in Cardiff at mid-2025, on 140.9 square kilometres.", source: POP },
    ],
    industriesNote: "matched to Cardiff's largest business groups",
    industries: [
      { slug: "law-firm-seo", why: "Professional firms are Cardiff's biggest group, and many legal searches name both a practice area and the city. Separate pages for each area of law, with named solicitors and clear next steps, win those searches." },
      { slug: "electrician-seo", why: "Construction is Cardiff's second largest group. Electricians and other trades in Canton, Roath or Penarth get most calls from the map pack, where a complete profile and recent reviews decide the order." },
      { slug: "dental-seo", why: "Health businesses number 770 in Cardiff. Dental practices fill appointments with a page per treatment, clear information on NHS or private options where the practice publishes it, and reviews that mention the treatment." },
    ],
    searchNotes: [
      { title: "English and Welsh searches", body: "Most Cardiff searches are in English, but some customers and public bodies prefer Welsh. A Welsh version of key pages, set up with hreflang, can be worth it for businesses serving those audiences." },
      { title: "The capital and the valleys", body: "Customers in Newport, Penarth, Barry and the valleys often search for Cardiff firms. We plan area pages based on where your enquiries actually come from." },
      { title: "Event days change demand", body: "Big matches and concerts at the stadium bring visitors who search for food, drink and places to stay. Hospitality businesses gain by keeping profiles and pages ready ahead of the fixture calendar." },
      { title: "District names matter", body: "People search using names such as Cardiff Bay, Pontcanna and Llandaff. Pages that use those names match how local customers look for a service." },
    ],
    offer: [
      { title: "Local SEO", body: "Map pack tracking across Cardiff districts and nearby towns, with area pages where they win work.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "Categories, services, photos, posts and a simple review routine for your team.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Speed, indexing, hreflang for Welsh pages and structured data, fixed first.", href: "/services/technical-seo" },
      { title: "Small business SEO", body: "A focused plan for small teams: the pages most likely to bring calls, built early.", href: "/services/small-business-seo" },
    ],
    areas: ["City Centre", "Cardiff Bay", "Canton", "Pontcanna", "Roath", "Llandaff", "Whitchurch", "Penarth", "Barry", "Newport"],
    areasNote: "We target Cardiff districts and the towns nearby where your customers live, including:",
    results: ["16"],
    faqs: [
      { q: "Do you write Welsh language pages?", a: "We plan Welsh pages and set up hreflang where there is real demand. Translation should be done or checked by a fluent Welsh speaker, and we will tell you when that is needed." },
      { q: "Is your team in Cardiff?", a: "No. We work remotely and never list a Cardiff address we do not have. Calls and reports are online." },
      { q: "What does it cost?", a: "Starter is $1,500 a month and Growth $3,500 a month, both in US dollars. After the first 90 days the plan runs month to month." },
      { q: "Can you help a Cardiff dental practice?", a: "Yes. We build treatment pages, keep the profile complete and help you collect reviews. We publish only what the practice already states about prices, NHS places and treatments." },
      { q: "How long until results?", a: "Profile and technical changes can show within weeks. New pages usually take three to six months to rank steadily." },
    ],
    updated: UPDATED,
  },
];
