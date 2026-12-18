/**
 * City pages added 18 Dec 2026 from OpenSEO keyword research (docs/keyword-research-2026-12-18.md):
 * Perth, Adelaide and Canberra (Australia), Edmonton (Canada) and Brighton (UK).
 * Every figure comes from an official statistics office and was checked on 18 Dec 2026:
 * - ABS Counts of Australian Businesses, Data cube 10 (local government areas), June 2025 and June 2024.
 * - ABS Regional population 2024-25 (SA2 data cube summed to Greater Capital City areas, and LGA data cube).
 * - Statistics Canada tables 17-10-0148-01 (population by CMA, July 1) and 33-10-1176-01 (business counts, June 2026).
 * - ONS UK business: activity, size and location 2026 (Tables 1 and 10) and ONS mid-2025 population estimates.
 */
import type { Source } from "./locations";
import type { IntlPage } from "./international-types";

const UPDATED = "2026-12-18";

const ABS_LGA_XLS: Source = { label: "Australian Bureau of Statistics, Counts of Australian Businesses, June 2021 to June 2025, Data cube 10 (local government areas)", url: "https://www.abs.gov.au/statistics/economy/business-indicators/counts-australian-businesses-including-entries-and-exits/jul2021-jun2025/8165DC10.xlsx" };
const ABS_REGPOP: Source = { label: "Australian Bureau of Statistics, Regional population, 2024-25", url: "https://www.abs.gov.au/statistics/people/population/regional-population/latest-release" };
const SC_POP: Source = { label: "Statistics Canada, Population estimates, July 1, by census metropolitan area and census agglomeration (Table 17-10-0148-01)", url: "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1710014801" };
const SC_CBC: Source = { label: "Statistics Canada, Canadian Business Counts, with employees, census metropolitan areas and census subdivisions, June 2026 (Table 33-10-1176-01)", url: "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=3310117601" };
const ONS_UKBUS_XLS: Source = { label: "Office for National Statistics, UK business: activity, size and location 2026 workbook, Table 1", url: "https://www.ons.gov.uk/file?uri=/businessindustryandtrade/business/activitysizeandlocation/datasets/ukbusinessactivitysizeandlocation/2026/ukbusinessworkbook2026.xlsx" };
const ONS_UKBUS_T10: Source = { label: "Office for National Statistics, UK business: activity, size and location 2026 workbook, Table 10", url: "https://www.ons.gov.uk/file?uri=/businessindustryandtrade/business/activitysizeandlocation/datasets/ukbusinessactivitysizeandlocation/2026/ukbusinessworkbook2026.xlsx" };
const ONS_POP_TABLE: Source = { label: "Office for National Statistics, Population estimates for the UK, mid-2025 (MYE2 table)", url: "https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/populationandmigration/populationestimates/datasets/populationestimatesforukenglandandwalesscotlandandnorthernireland/mid2025/mye25tablesuk.xlsx" };

export const auCityPagesMore: IntlPage[] = [
  // ───────────────────────────── Perth
  {
    slug: "perth",
    parent: "australia",
    kind: "city",
    name: "Perth",
    short: "Perth",
    country: "Australia",
    keyword: "seo company perth",
    title: "SEO Company Perth | Best SEO Company",
    metaDescription: "SEO company for Perth businesses: local SEO across the metro, technical fixes, content and earned links. Published plans from $1,500 USD a month.",
    h1: "SEO Company in Perth",
    answer:
      "Best SEO Company helps Perth consultancies, mining services firms, property businesses and clinics win more enquiries from Google and AI search. We repair technical faults, write a page for each service and the suburbs you cover, complete your Google Business Profile and earn links from Australian sites. Greater Perth grew by 58,088 people in 2024-25, so new customers are looking for providers every week. Plans start at $1,500 USD a month.",
    marketIntro:
      "Greater Perth grew by 2.4% in 2024-25, a faster rate than Sydney, Melbourne or Brisbane, and it gained residents from other states as well as from overseas. In the City of Perth council area, more than one in five businesses sells professional, scientific or technical services, and the council area holds 1,257 mining businesses, more than the Sydney, Melbourne and Brisbane city councils combined.",
    facts: [
      { stat: "2,452,765", text: "people lived in Greater Perth on 30 June 2025, after growth of 58,088 (2.4%) during 2024-25.", source: ABS_REGPOP },
      { stat: "37,289", text: "of that growth came from net overseas migration, while a further 8,211 people arrived from other parts of Australia than left for them.", source: ABS_REGPOP },
      { stat: "13,552", text: "businesses were counted in the City of Perth council area in June 2025, up from 13,196 a year earlier.", source: ABS_LGA_XLS },
      { stat: "2,961", text: "City of Perth businesses provide professional, scientific and technical services, the largest group, ahead of rental, hiring and real estate (2,206) and financial and insurance services (1,563).", source: ABS_LGA_XLS },
      { stat: "1,257", text: "businesses in the City of Perth council area are classed as mining, and 63 of them employ 20 or more people.", source: ABS_LGA_XLS },
    ],
    industriesNote: "matched to the largest business groups in the City of Perth",
    industries: [
      { slug: "accountant-seo", why: "Professional services is the City of Perth's biggest business group. Accounting and advisory practices win clients with a page per service, such as tax for FIFO workers, company structures or property investors, and reviews that describe the result." },
      { slug: "real-estate-seo", why: "Rental, hiring and real estate is the second largest group in the council area. Agencies and property managers compete on suburb guides, appraisal pages and an accurate Maps listing for every office." },
      { slug: "financial-services-seo", why: "More than 1,500 finance and insurance businesses operate in the City of Perth. Brokers and advisers earn trust with licence details, plain answers to specific money questions and named advisers." },
    ],
    searchNotes: [
      { title: "A metro that stretches a long way", body: "Greater Perth runs from Joondalup in the north to Mandurah in the south and out to Midland and Armadale. A business in Osborne Park will not appear in map results in Rockingham, so we track rankings across the suburbs you actually serve and build pages where the demand justifies one." },
      { title: "Mining services buyers search like engineers", body: "Procurement teams and site managers look for specific capabilities, certifications and equipment, not slogans. Capability pages, project examples and clear contact routes for each division win those searches." },
      { title: "A different time zone from the east coast", body: "Perth is two or three hours behind Sydney and Melbourne depending on the season. Business buyers search during WA working hours, and a website that answers questions before they call matters more than a phone line that opens on eastern time." },
      { title: "New arrivals need everything at once", body: "Thousands of people move to Perth each year from overseas and interstate. They have no doctor, dentist, mechanic or agent yet, and they choose from the map pack and reviews. Complete listings and steady review requests catch them early." },
    ],
    offer: [
      { title: "Local SEO across the metro", body: "Map rankings tracked on a grid over Perth CBD, Joondalup, Fremantle, Midland or any suburb you serve, with suburb pages where people really search.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Speed, crawl and structured data fixes so every service and capability page can rank.", href: "/services/technical-seo" },
      { title: "Earned links", body: "Mentions from Australian industry bodies, publications and partners. We never buy links.", href: "/services/link-building" },
      { title: "AI search visibility", body: "Direct answers at the top of key pages and consistent business details across the web, so AI assistants describe you correctly.", href: "/services/answer-engine-optimization" },
    ],
    areas: ["Perth CBD", "West Perth", "Subiaco", "Osborne Park", "Fremantle", "Joondalup", "Midland", "Cannington", "Rockingham", "Mandurah"],
    areasNote: "We can target suburbs across Greater Perth and the Peel region, including:",
    results: [],
    faqs: [
      { q: "Do you have an office in Perth?", a: "No. We are a remote team and we say so from the first call. We never list a WA address that we do not have, and all strategy calls, reporting and approvals happen online." },
      { q: "Can you work around WA business hours?", a: "Yes. We book calls at times that suit Perth, and most of our work, such as page writing, technical fixes and link outreach, does not need you online at the same moment." },
      { q: "What will SEO cost a Perth business?", a: "Our published plans are in US dollars. Starter is $1,500 USD a month and Growth is $3,500 USD a month. Your bank converts the payment to Australian dollars on the day." },
      { q: "Can you help a mining services or engineering firm?", a: "Yes. We write capability and service pages for the searches procurement teams make, add project examples you approve, and fix the technical problems that often hold back older industrial websites." },
      { q: "How soon could a Perth business see results?", a: "Profile and review work can lift map rankings within a few weeks. Crowded professional services and property terms tend to need two quarters of new pages and earned links before they settle." },
    ],
    choose: [
      { title: "Ask which Perth suburbs they would target", body: "A good proposal names the areas where your customers live or work, not just the word Perth. If an agency cannot say which suburbs matter for your business, the plan is generic." },
      { title: "Check they understand B2B buyers", body: "Selling to mining companies, government or other businesses needs capability pages and proof, not just reviews. Ask how the plan would change for your type of buyer." },
      { title: "Get a written list of monthly work", body: "Pages, fixes, profile updates and links should all be listed in each report. If a plan only shows rankings, ask what was actually done." },
      { title: "Be wary of guaranteed positions", body: "Nobody controls Google. Promises of a number one spot often come with shortcuts that can damage your site." },
      { title: "Keep ownership of everything", body: "With us, every page, listing and report stays yours, and after the first 90 days you can stop in any month." },
    ],
    firstNinety: [
      { when: "Weeks 1 to 4", body: "Technical audit and fixes, Google Business Profile clean-up, a review of every page that should bring enquiries, and an agreed list of Perth searches with the page that targets each one." },
      { when: "Weeks 5 to 12", body: "New and rewritten service pages, suburb pages where demand is real, answer-first FAQs, better internal links and the first earned links from Australian sites." },
      { when: "Every month", body: "A plain English report covering rankings, traffic, calls and form enquiries, plus next month's work list." },
      { when: "Week 13", body: "We review results with you against the plan and agree whether to continue, change focus or stop." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Adelaide
  {
    slug: "adelaide",
    parent: "australia",
    kind: "city",
    name: "Adelaide",
    short: "Adelaide",
    country: "Australia",
    keyword: "seo company adelaide",
    title: "SEO Company Adelaide | Best SEO Company",
    metaDescription: "SEO company for Adelaide businesses: suburb-level local SEO, technical SEO, service pages and earned links. Published plans from $1,500 USD a month.",
    h1: "SEO Company in Adelaide",
    answer:
      "Adelaide property agencies, clinics, hospitality venues and professional firms use Best SEO Company to rank on Google and be named in AI answers. We fix the technical problems that hold a site back, write pages for your services and the suburbs that pay, keep your Google Business Profile complete and earn links from Australian websites. The City of Adelaide alone had 12,975 businesses in June 2025. Starter is $1,500 USD a month.",
    marketIntro:
      "Greater Adelaide reached 1,491,015 residents in June 2025, and almost all of its growth came from overseas. Inside the City of Adelaide council area, rental, hiring and real estate is the largest business group, narrowly ahead of professional services, with finance, construction and health the next three.",
    facts: [
      { stat: "1,491,015", text: "people lived in Greater Adelaide on 30 June 2025, an increase of 18,647 over the year.", source: ABS_REGPOP },
      { stat: "17,824", text: "people were added to Greater Adelaide through net overseas migration in 2024-25, while 2,425 more people left for other parts of Australia than arrived from them.", source: ABS_REGPOP },
      { stat: "12,975", text: "businesses were counted in the City of Adelaide council area in June 2025, compared with 12,718 in June 2024.", source: ABS_LGA_XLS },
      { stat: "2,482", text: "City of Adelaide businesses are in rental, hiring and real estate, the largest group. Professional, scientific and technical services (2,450) and financial and insurance services (1,211) follow.", source: ABS_LGA_XLS },
      { stat: "951", text: "City of Adelaide businesses work in accommodation and food services, and 306 of them employ between 5 and 19 people.", source: ABS_LGA_XLS },
    ],
    industriesNote: "matched to large business groups in the City of Adelaide",
    industries: [
      { slug: "real-estate-seo", why: "Rental, hiring and real estate is the biggest business group in the City of Adelaide. Agencies and property managers stand out with suburb market pages, appraisal requests and a complete listing for each office." },
      { slug: "medical-seo", why: "More than 1,100 health care and social assistance businesses operate in the council area. Clinics win patients through practitioner pages, accurate opening hours and reviews that mention the treatment." },
      { slug: "restaurant-seo", why: "Close to a thousand food and accommodation businesses trade in the City of Adelaide. Venues win bookings from Maps listings with current menus, fresh photos and a review request after each visit." },
    ],
    searchNotes: [
      { title: "City, Parklands and suburbs", body: "Customers in Glenelg, Norwood or Mawson Lakes see different map results from someone in the CBD. We track rankings across the suburbs you serve and add a page only where people actually search for your service there." },
      { title: "Growth comes from overseas", body: "Most of Greater Adelaide's new residents arrive from abroad. They do not yet have a favourite clinic, agent or accountant, so clear pages and a strong Maps presence can win them before a competitor does." },
      { title: "Festival season changes search", body: "Visitor searches for food, stays and things to do rise sharply around Adelaide's summer festival season. Venues that update hours, menus and events before the season starts collect that demand." },
      { title: "Property buyers read before they call", body: "Sellers compare agents online, often for weeks. Recent sales by suburb, clear fee information where you can share it and named agents turn that research into appraisal requests." },
    ],
    offer: [
      { title: "Suburb-level local SEO", body: "Map rankings tracked across Adelaide CBD, North Adelaide, Norwood, Glenelg or any area you cover, with suburb pages where demand is proven.", href: "/services/local-seo" },
      { title: "Google Business Profile", body: "A complete profile for each office or venue, with the right categories, services, photos and a steady flow of reviews.", href: "/services/google-business-profile-seo" },
      { title: "Technical SEO", body: "Fast pages, clean crawl paths and structured data so every page you publish can compete.", href: "/services/technical-seo" },
      { title: "Earned links", body: "Mentions from South Australian and national sites in your industry, earned through outreach and useful content.", href: "/services/link-building" },
    ],
    areas: ["Adelaide CBD", "North Adelaide", "Norwood", "Unley", "Glenelg", "Prospect", "Mawson Lakes", "Marion", "Salisbury", "Mount Barker"],
    areasNote: "Our Adelaide work covers the city and the wider metropolitan area. Areas we often target:",
    results: [],
    faqs: [
      { q: "Is your team in Adelaide?", a: "No. We work remotely and never claim a South Australian address. Audits, calls and monthly reports all happen online." },
      { q: "Are your prices in Australian dollars?", a: "No. We publish US dollar prices: $1,500 a month for Starter and $3,500 a month for Growth. Scale is quoted per project. Your bank handles the conversion." },
      { q: "Can you help a real estate agency in Adelaide?", a: "Yes. We build suburb pages, appraisal and property management pages, and tidy each office's Google listing so sellers and landlords can find you." },
      { q: "Do you work with restaurants and venues?", a: "Yes. For venues the main work is the Google listing, menus Google can read, photos, reviews and fast mobile pages, with one page per venue if you run several." },
      { q: "How long does SEO take in Adelaide?", a: "Map rankings can move within a month of profile and review fixes. Competitive city-wide searches usually need two quarters of steady publishing and link earning." },
    ],
    choose: [
      { title: "Ask what they would change first", body: "A serious agency can point to the technical and content gaps on your site before you sign. If the proposal is only a fee and a keyword list, ask for specifics." },
      { title: "Look for local detail, not filler", body: "Suburb pages should have real information, such as the services you offer there and how customers reach you. Pages that only swap the suburb name rarely rank." },
      { title: "Check reporting is about enquiries", body: "Rankings matter, but calls, forms and bookings pay the bills. Make sure the report shows those too." },
      { title: "Avoid promises of first place", body: "No agency controls Google's results, and guarantees usually signal risky tactics." },
      { title: "Know the exit terms", body: "Our plans run month to month after the first 90 days, and you keep every page, listing and report." },
    ],
    firstNinety: [
      { when: "First month", body: "Technical fixes, a Google Business Profile review, an audit of your money pages and a list of Adelaide searches matched to the page that should rank for each." },
      { when: "Second and third months", body: "Service and suburb pages written or rewritten, FAQs that answer real questions, internal links tightened and outreach for the first earned links." },
      { when: "Monthly", body: "One clear report covering rankings, visits, calls and enquiries, and the work planned for the month ahead." },
      { when: "After three months", body: "A results review with you. Continue, shift the focus or stop: the choice is yours." },
    ],
    updated: UPDATED,
  },
  // ───────────────────────────── Canberra
  {
    slug: "canberra",
    parent: "australia",
    kind: "city",
    name: "Canberra",
    short: "Canberra",
    country: "Australia",
    keyword: "seo company canberra",
    title: "SEO Company Canberra | Best SEO Company",
    metaDescription: "SEO company for Canberra businesses: local SEO by town centre, technical fixes, consulting and trade service pages. Plans from $1,500 USD a month.",
    h1: "SEO Company in Canberra",
    answer:
      "Canberra consultancies, builders, health practices and service businesses work with Best SEO Company to be found on Google and in AI answers. We repair technical issues, build pages for each service and the districts you cover, complete your Google Business Profile and earn links from Australian sites. Canberra had 36,927 businesses in June 2025, and construction is almost as large as professional services. Plans start at $1,500 USD a month.",
    marketIntro:
      "Canberra had 36,927 businesses in June 2025, counted by the ABS as one area for the whole territory. Professional services lead, as you would expect in the national capital, but construction is close behind with 6,787 businesses, so both consultants and trades face crowded search results.",
    facts: [
      { stat: "36,927", text: "businesses were counted in Canberra in June 2025, up from 36,248 a year earlier. The ABS reports the whole territory as one area, Unincorporated ACT.", source: ABS_LGA_XLS },
      { stat: "7,347", text: "Canberra businesses provide professional, scientific and technical services, the largest group, and 3,188 of them employ one to four people.", source: ABS_LGA_XLS },
      { stat: "6,787", text: "Canberra businesses work in construction, the second largest group, ahead of rental, hiring and real estate (3,636).", source: ABS_LGA_XLS },
      { stat: "3,423", text: "health care and social assistance businesses operate in Canberra, and 536 of them employ five or more people.", source: ABS_LGA_XLS },
      { stat: "484,630", text: "people lived in the Australian Capital Territory on 30 June 2025, after growth of 6,200 during 2024-25.", source: ABS_REGPOP },
    ],
    industriesNote: "matched to Canberra's largest business groups",
    industries: [
      { slug: "contractor-seo", why: "Construction is Canberra's second largest business group with 6,787 businesses. Builders and trades win work from service pages for each job type, district pages where demand exists and reviews that mention the suburb." },
      { slug: "accountant-seo", why: "Professional services lead Canberra's business count. Accounting and advisory firms stand out with pages for each client type, from contractors to small agencies, and named advisers clients can check." },
      { slug: "medical-seo", why: "More than 3,400 health businesses trade in Canberra. Practices win patients with practitioner pages, accurate hours for each clinic and reviews that describe the treatment." },
    ],
    searchNotes: [
      { title: "Town centres shape map results", body: "Canberra is organised around town centres such as Belconnen, Woden, Tuggeranong and Gungahlin. A practice in Woden can be invisible to someone searching in Gungahlin, so we track rankings across each district you serve." },
      { title: "Consulting buyers want proof", body: "Organisations that hire consultants compare capability statements, case examples and team profiles before they make contact. Specific service pages and named experts make that comparison easier." },
      { title: "Trades compete on reviews and speed", body: "People looking for a builder, plumber or electrician often call the first business with good reviews and a fast mobile page. A complete listing and steady review requests matter a great deal here." },
      { title: "Queanbeyan and the region", body: "Many customers live across the border in Queanbeyan or the surrounding NSW region. If you serve them, we can target those searches too, with the right service area settings on your profile." },
    ],
    offer: [
      { title: "Local SEO by district", body: "Map rankings tracked across Civic, Belconnen, Woden, Tuggeranong, Gungahlin and Queanbeyan, with district pages where people search.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Speed, indexing and structured data fixes so search engines and AI tools can read every service you offer.", href: "/services/technical-seo" },
      { title: "AI search visibility", body: "Answer-first pages and consistent business details, so assistants name and describe your business accurately.", href: "/services/answer-engine-optimization" },
      { title: "Google Business Profile", body: "Complete profiles with correct categories, service areas, photos and a review request after every job.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Civic", "Braddon", "Kingston", "Barton", "Belconnen", "Woden", "Tuggeranong", "Gungahlin", "Fyshwick", "Queanbeyan"],
    areasNote: "We can target districts across Canberra and the nearby region, such as:",
    results: [],
    faqs: [
      { q: "Do you have staff in Canberra?", a: "No. We are a remote team with no ACT premises, and we tie your Google profile only to your own real address. Kickoff, reporting and calls all happen online." },
      { q: "Can you help a builder or tradie in Canberra?", a: "Yes. Most of the work is a page for each job type, accurate service areas on your Google profile, photos of real jobs and a simple way for happy customers to leave reviews." },
      { q: "Do you write pages for consultancies?", a: "Yes. We write capability and service pages, team profiles and case pages you approve, aimed at the searches organisations make when they look for outside expertise." },
      { q: "What does a Canberra plan cost?", a: "Starter is $1,500 USD a month and Growth is $3,500 USD a month. We publish prices only in US dollars, and the first term is 90 days." },
      { q: "When will we see results?", a: "District map rankings often improve within four to six weeks. Broader Canberra searches in consulting or construction usually need a full quarter or two of steady publishing." },
    ],
    choose: [
      { title: "Check the plan covers your districts", body: "Canberra searches are local to each town centre. Ask which districts the agency would track and why." },
      { title: "Ask for examples of the pages they write", body: "Thin pages that repeat a suburb name do not rank. Ask to see the structure of a service page before you start." },
      { title: "Make sure you see the work", body: "Each month should list the pages written, fixes made and links earned, not only a ranking chart." },
      { title: "Skip anyone who guarantees rankings", body: "Google decides rankings. A guarantee usually means shortcuts that can hurt your site later." },
      { title: "Keep control of your accounts", body: "Your website, Google profile and analytics should stay in your name. With us they always do." },
    ],
    firstNinety: [
      { when: "Month one", body: "Audit and technical fixes, profile clean-up, and a search plan that matches each Canberra service and district to one page." },
      { when: "Months two and three", body: "New and improved service pages, district pages where demand is real, FAQs that answer customer questions and the first earned links." },
      { when: "Each month", body: "A short report on rankings, visits, calls and enquiries, with what comes next." },
      { when: "End of month three", body: "We look at the numbers together and decide the next step: continue, adjust or stop." },
    ],
    updated: UPDATED,
  },
];

export const caCityPagesMore: IntlPage[] = [
  // ───────────────────────────── Edmonton
  {
    slug: "edmonton",
    parent: "canada",
    kind: "city",
    name: "Edmonton",
    short: "Edmonton",
    country: "Canada",
    keyword: "seo company edmonton",
    title: "SEO Company Edmonton | Best SEO Company",
    metaDescription: "SEO company for Edmonton businesses: local SEO across the region, technical SEO, service pages and earned links. Plans from $1,500 USD a month.",
    h1: "SEO Company in Edmonton",
    answer:
      "Best SEO Company helps Edmonton clinics, contractors, professional firms and retailers rank in Google and appear in AI answers. We fix technical problems, write pages for every service and the neighbourhoods you serve, complete your Google Business Profile and earn links from Canadian sites. The Edmonton region added 50,717 residents in the year to July 2025, so new customers are searching every day. Published plans start at $1,500 USD a month.",
    marketIntro:
      "The Edmonton census metropolitan area grew by 3.1% in the year to July 1, 2025, faster than Calgary, Toronto, Vancouver or Montreal. It had 55,747 businesses with employees in June 2026, and health care, construction and professional services each account for more than 6,600 of them.",
    facts: [
      { stat: "1,692,385", text: "people lived in the Edmonton census metropolitan area on July 1, 2025, up 50,717 (3.1%) on a year earlier.", source: SC_POP },
      { stat: "219,983", text: "residents were added to the Edmonton region between July 2021 and July 2025, growth of 14.9%.", source: SC_POP },
      { stat: "55,747", text: "businesses with employees operated in the Edmonton census metropolitan area in June 2026.", source: SC_CBC },
      { stat: "7,034", text: "of those employers belonged to the health and social assistance sector, narrowly ahead of construction (6,867) and professional, scientific and technical services (6,650).", source: SC_CBC },
      { stat: "86.5%", text: "of Edmonton employer businesses had fewer than 20 employees in June 2026, and 31,423 had one to four.", source: SC_CBC },
    ],
    industriesNote: "matched to the sectors with the most employer businesses in the Edmonton region",
    industries: [
      { slug: "medical-seo", why: "Health care and social assistance is the biggest sector by employer count in the Edmonton region. Clinics and practices win patients with a page per service, accurate hours for each location and reviews that name the treatment." },
      { slug: "contractor-seo", why: "Construction is a close second, with 6,867 employer businesses. Contractors win jobs from service pages for each trade, neighbourhood pages where demand is proven and photos of real projects." },
      { slug: "law-firm-seo", why: "Professional, scientific and technical services is the third largest sector. Law firms compete on practice area pages, clear first steps for new clients and reviews that build trust." },
    ],
    searchNotes: [
      { title: "A region, not just a city", body: "Customers in Sherwood Park, St. Albert, Spruce Grove or Leduc see different map results from someone downtown. We track your position across the communities you serve and build pages only where people search for your service there." },
      { title: "Winter changes what people search", body: "Furnace repair, snow removal, auto service and indoor activities spike in the cold months. Pages and offers published before the first freeze catch that demand before competitors do." },
      { title: "Newcomers start from zero", body: "Fast population growth means many residents have no family doctor, dentist, mechanic or lawyer yet. They choose from the map pack and reviews, so a complete profile matters as much as the website." },
      { title: "Oil, gas and industrial suppliers", body: "Many Edmonton firms sell to energy, pipeline and industrial clients rather than to the public. Those buyers search by capability, certification and equipment, so detailed service pages and project examples bring better leads than a general homepage." },
    ],
    offer: [
      { title: "Local SEO across the region", body: "Map rankings tracked over Downtown, Whyte Avenue, South Edmonton, Sherwood Park, St. Albert or any area you serve.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Fast, crawlable pages with clean structured data so every service page can rank.", href: "/services/technical-seo" },
      { title: "Authority and links", body: "Earned mentions from Canadian and Alberta industry sites, publications and partners.", href: "/services/link-building" },
      { title: "Maps listings that convert", body: "Each Edmonton location gets a complete listing with its services, winter hours, real photos and a simple review request after every visit or job.", href: "/services/google-business-profile-seo" },
    ],
    areas: ["Downtown Edmonton", "Old Strathcona", "Whyte Avenue", "West Edmonton", "South Edmonton Common", "Windermere", "Sherwood Park", "St. Albert", "Spruce Grove", "Leduc"],
    areasNote: "We work with businesses across Edmonton and the surrounding region. Areas we can target include:",
    results: [],
    faqs: [
      { q: "Are you based in Edmonton?", a: "No. We are a remote team, and we never claim an Alberta address. Every call, approval and report happens online." },
      { q: "Is the price in Canadian dollars?", a: "No. Our published plans are in US dollars: Starter is $1,500 a month and Growth is $3,500 a month. Your bank converts the payment." },
      { q: "Can you help an Edmonton contractor get more calls?", a: "Yes. We build a page for each service, set accurate service areas on your Google profile, add photos of real jobs and make it easy for customers to leave reviews." },
      { q: "Can you rank us in Sherwood Park and St. Albert too?", a: "Yes. We measure your position in every community you cover and write a page for each one where there is real demand." },
      { q: "How quickly do Edmonton businesses see results?", a: "Listings and reviews often move map positions in the first few weeks. Searches across the whole city for legal, health or building services normally need four to six months of work." },
    ],
    choose: [
      { title: "Ask which communities they will track", body: "Edmonton's customers spread across the city and nearby towns. A good plan names the areas that matter for your business." },
      { title: "Check they plan for the seasons", body: "Many Edmonton services peak in winter or summer. Ask when pages and offers would go live." },
      { title: "Insist on a list of work done", body: "Each month should show the pages, fixes and links delivered, not just a traffic chart." },
      { title: "Avoid guaranteed rankings", body: "No one controls Google. Guarantees usually mean shortcuts that can harm your site." },
      { title: "Keep what you pay for", body: "Every page, profile and report we create stays yours, and after 90 days our plans are month to month." },
    ],
    firstNinety: [
      { when: "Days 1 to 30", body: "Technical audit and fixes, Google Business Profile review and an agreed list of Edmonton region searches matched to the page that should rank for each." },
      { when: "Days 31 to 90", body: "New and improved service pages, community pages where demand is real, seasonal content where it pays, FAQs and the first earned links." },
      { when: "Monthly", body: "A plain report on rankings, traffic, calls and enquiries, with next month's tasks." },
      { when: "Day 90", body: "A review with you against the plan. Continue month to month, refocus or stop." },
    ],
    updated: UPDATED,
  },
];

export const ukCityPagesMore: IntlPage[] = [
  // ───────────────────────────── Brighton
  {
    slug: "brighton",
    parent: "uk",
    kind: "city",
    name: "Brighton",
    short: "Brighton",
    country: "United Kingdom",
    keyword: "seo company brighton",
    title: "SEO Company Brighton | Best SEO Company",
    metaDescription: "SEO company for Brighton and Hove businesses: local SEO, technical SEO, content for digital and creative firms and earned links. From $1,500 USD a month.",
    h1: "SEO Company in Brighton",
    answer:
      "Brighton and Hove digital studios, consultancies, venues, shops and trades use Best SEO Company to rank on Google and be named in AI answers. We fix technical problems, write pages for each service and the areas you cover, keep your Maps listing complete and earn links from UK sites. One in eight Brighton and Hove businesses works in information and communication, so even agencies compete hard for search. Plans start at $1,500 USD a month.",
    marketIntro:
      "Brighton and Hove had 14,035 VAT or PAYE registered businesses in 2026. Professional services lead, and information and communication makes up 12.8% of businesses, a far higher share than in Leeds, Glasgow, Liverpool or Sheffield. Almost four in five businesses have fewer than five employees.",
    facts: [
      { stat: "14,035", text: "VAT or PAYE registered enterprises were based in Brighton and Hove in 2026.", source: ONS_UKBUS_XLS },
      { stat: "2,750", text: "are professional, scientific or technical firms, 19.6% of the total and the biggest single group.", source: ONS_UKBUS_T10 },
      { stat: "1,800", text: "Brighton and Hove businesses are in information and communication, 12.8% of the total, ahead of construction (1,530).", source: ONS_UKBUS_T10 },
      { stat: "79.8%", text: "of Brighton and Hove enterprises had zero to four employees in 2026, 11,195 businesses in total.", source: ONS_UKBUS_T10 },
      { stat: "284,170", text: "people lived in Brighton and Hove at mid-2025, about 3,431 per square kilometre.", source: ONS_POP_TABLE },
    ],
    industriesNote: "matched to large business groups in Brighton and Hove",
    industries: [
      { slug: "saas-seo", why: "One in eight Brighton and Hove businesses is in information and communication. Software and digital product companies win customers with content built around buyer problems, comparison pages and documentation that ranks." },
      { slug: "restaurant-seo", why: "More than 1,200 accommodation and food businesses trade in the city. Cafes, restaurants and bars win bookings from Maps listings with current menus, photos and a steady flow of reviews." },
      { slug: "contractor-seo", why: "The third largest group, with 1,530 businesses, is construction. Building firms and tradespeople pick up local jobs from service pages for each type of work, accurate service areas and reviews that mention the neighbourhood." },
    ],
    searchNotes: [
      { title: "A city of small firms", body: "Most Brighton and Hove businesses employ fewer than five people. A clear plan, a few strong pages and a complete Google profile can lift a small firm above larger competitors that neglect search." },
      { title: "Visitors search on their phones", body: "Day trippers and weekend visitors look for food, stays and things to do while walking the seafront or the Lanes. Venues with accurate hours, menus and photos on Maps catch those searches." },
      { title: "Agencies marketing agencies", body: "With so many digital and creative firms in the city, searches for design, development and marketing services are crowded. Specialist pages for a niche and case pages with real results stand out from general claims." },
      { title: "Brighton, Hove and the commuter belt", body: "Customers search in Hove, Shoreham, Lewes and London as well as Brighton. We match each page to the areas your customers really come from." },
    ],
    offer: [
      { title: "Local SEO by neighbourhood", body: "Map rankings tracked across the city centre, Hove, Kemptown, Preston Park and nearby towns, with area pages where demand is real.", href: "/services/local-seo" },
      { title: "Technical SEO", body: "Speed, crawl and structured data fixes for small business sites and larger content sites alike.", href: "/services/technical-seo" },
      { title: "Earned links", body: "Mentions from UK publications, industry sites and partners, never bought links.", href: "/services/link-building" },
      { title: "AI search visibility", body: "Answer-first pages and consistent business details so AI assistants describe your business correctly.", href: "/services/answer-engine-optimization" },
    ],
    areas: ["Brighton city centre", "The Lanes", "North Laine", "Hove", "Kemptown", "Preston Park", "Hanover", "Portslade", "Shoreham-by-Sea", "Lewes"],
    areasNote: "We can target areas across Brighton and Hove and nearby towns, including:",
    results: [],
    faqs: [
      { q: "Is your team in Brighton?", a: "No. We are a remote team with no Sussex office, and we never list an address we do not have. Calls, approvals and reports all happen online." },
      { q: "What does SEO cost for a Brighton business?", a: "Our published plans are in US dollars: Starter is $1,500 a month and Growth is $3,500 a month. Your bank converts the payment to pounds." },
      { q: "Can you help a cafe, bar or restaurant in Brighton?", a: "Yes. Most of the work is the Google listing, menus Google can read, photos, reviews and a fast mobile site, with a page for each venue if you run more than one." },
      { q: "Do you work with digital agencies and software firms?", a: "Yes. We plan content around the problems your buyers search for, build comparison and service pages, and earn links from relevant UK and international sites." },
      { q: "How long before a Brighton business sees results?", a: "Map rankings can improve within weeks of profile and review work. Crowded digital and professional services searches tend to need two quarters of steady work." },
    ],
    choose: [
      { title: "Ask how they would beat local agencies", body: "Brighton has many marketing firms. An SEO company should explain what it will do differently for you, in writing." },
      { title: "Check the plan fits a small business", body: "Most firms here are small. A good plan focuses on the few pages and listings that bring work, not a long list of tasks." },
      { title: "Make sure reports show enquiries", body: "Rankings are a means to an end. Ask for calls, forms and bookings in every report." },
      { title: "Steer clear of guarantees", body: "Nobody can promise a top position on Google. Guarantees usually hide risky tactics." },
      { title: "Keep ownership of your work", body: "Every page, profile and report we create stays yours, and you can stop any month after the first 90 days." },
    ],
    firstNinety: [
      { when: "First four weeks", body: "Technical audit and fixes, Google Business Profile review and a list of Brighton and Hove searches matched to the page that should win each one." },
      { when: "Weeks five to twelve", body: "Service and area pages written or improved, FAQs that answer real questions, internal links tidied and the first earned links." },
      { when: "Every month", body: "A plain English report on rankings, visits, calls and enquiries, with next month's plan." },
      { when: "Three month review", body: "We go through the results with you and agree whether to continue, change focus or stop." },
    ],
    updated: UPDATED,
  },
];
