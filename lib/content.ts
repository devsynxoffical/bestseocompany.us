/**
 * All page copy lives here so the team can edit text without touching layout code.
 * Items marked SAMPLE are placeholders: replace them with real client data before launch.
 */

export const site = {
  name: "Best SEO Company",
  domain: "bestseocompany.us",
  /** Canonical origin. Must match the host Vercel serves (www) and the Search Console property. */
  url: "https://www.bestseocompany.us",
  email: "info@bestseocompany.us",
  /** WhatsApp number in international format, digits only (for example 15551234567). The WhatsApp button stays hidden while this is empty. */
  whatsapp: "13312843670",
  /** US phone for click-to-call (floating Call button, footer, contact page, schema). */
  phone: "+13312843670",
  phoneDisplay: "+1 (331) 284-3670",
  /** Second phone (India office line). WhatsApp now uses the US number above. */
  phoneIntl: "+918287782334",
  phoneIntlDisplay: "+91 82877 82334",
  hours: "Mon to Fri, 9am to 6pm ET",
  tagline: "SEO for US businesses that want more customers from search.",
  /** The one brand sentence. Reuse it word for word on Google Business Profile, Clutch, LinkedIn and every directory. */
  description:
    "Best SEO Company is a US-based SEO agency helping small businesses and national brands rank on Google, Maps and AI search, with plans from $1,500 a month.",
  foundedYear: 2014,
  /** Official social / directory profiles (LinkedIn, Google Business Profile, Clutch...). Added to Organization schema as sameAs. */
  sameAs: [
    "https://www.facebook.com/profile.php?id=61596558002953",
    "https://www.linkedin.com/company/best-seo-companyus",
    "https://www.youtube.com/@bestseocompanyus",
  ] as string[],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Free tools", href: "/tools/free-seo-tools" },
  { label: "Guides", href: "/guides" },
  { label: "Results", href: "/results" },
  { label: "Pricing", href: "/pricing" },
];

export const hero = {
  badge: "Best SEO Company · US-based SEO agency",
  copy: "Best SEO Company is an SEO company in the USA that helps small businesses get found first on Google. We grow your rankings with technical fixes, content people actually read, and links that hold up. You get monthly reports in plain English.",
  formNote: "Free 40-point audit. Results in 48 hours.",
  // Real, published figures only (owner-supplied count and Search Console case studies).
  stickers: [
    { label: "Websites optimized", value: "200+", className: "s1", depth: 30 },
    { label: "Client CTR in 28 days", value: "26.9%", className: "s2", depth: -20 },
    { label: "Search Console case studies", value: "14", className: "s3", depth: 14 },
  ],
};

export const marqueeRows = [
  ["Google Search", "Google Maps", "AI Overviews", "ChatGPT Search", "Bing", "Perplexity", "YouTube"],
  ["Technical SEO", "Local SEO", "Content strategy", "Link building", "Digital PR", "E-commerce SEO"],
];

export const statement = {
  parts: [
    "We don't sell rankings for vanity keywords. We find the searches that bring ",
    { text: "paying customers", chip: "lime" },
    ", fix what stops Google from ",
    { text: "trusting your site", chip: "lav" },
    ", and report on ",
    { text: "leads and revenue", chip: "pink" },
    ".",
  ] as Array<string | { text: string; chip: "lime" | "lav" | "pink" }>,
  // Real figures only: owner-supplied website count, published case studies and the audit offer.
  stats: [
    { value: 200, suffix: "+", label: "websites optimized" },
    { value: 14, suffix: "", label: "published Search Console case studies" },
    { value: 40, suffix: "", label: "checks in our free SEO audit" },
    { value: 48, suffix: "h", label: "audit turnaround" },
  ],
};

export const audiences = {
  rotating: ["plumbers", "dentists", "law firms", "roofers", "online stores", "SaaS teams"],
  industries: [
    { name: "Contractors", href: "/industries/contractor-seo" },
    { name: "Plumbers", href: "/industries/plumber-seo" },
    { name: "Electricians", href: "/industries/electrician-seo" },
    { name: "Chiropractors", href: "/industries/chiropractor-seo" },
    { name: "Home services", href: "/industries/home-services-seo" },
    { name: "Dental & medical", href: "/industries/dental-seo" },
    { name: "Law firms", href: "/industries/law-firm-seo" },
    { name: "Roofing & HVAC", href: "/industries/roofing-seo" },
    { name: "E-commerce", href: "/services/ecommerce-seo" },
    { name: "SaaS", href: "/industries/saas-seo" },
    { name: "Real estate", href: "/industries/real-estate-seo" },
    { name: "Restaurants", href: "/industries/restaurant-seo" },
    { name: "Auto repair", href: "/industries/auto-repair-seo" },
    { name: "Med spas", href: "/industries/med-spa-seo" },
    { name: "Financial advisors", href: "/industries/financial-services-seo" },
    { name: "Multi-location brands", href: "/services/multi-location-seo" },
  ],
};

export type ServiceColor = "lav" | "pink" | "taupe" | "lime";
export type Service = {
  id: string;
  color: ServiceColor;
  title: string;
  copy: string;
  tags: string[];
  stat: string;
  statLabel: string;
  visual: "audit" | "serp" | "map" | "links";
  href: string;
};

export const services: Service[] = [
  {
    id: "technical",
    href: "/services/technical-seo",
    color: "lav",
    title: "Technical SEO & Site Health",
    copy: "We crawl every page, fix speed and Core Web Vitals, clean up indexing errors and add schema, so Google can read your site properly.",
    tags: ["Core Web Vitals", "Crawl & index fixes", "Schema markup", "Site migrations"],
    stat: "2.1s",
    statLabel: "Average load time after our fixes",
    visual: "audit",
  },
  {
    id: "content",
    href: "/guides/seo-keyword-research",
    color: "pink",
    title: "Content That Ranks & Converts",
    copy: "Our writers build pages around what your buyers search for, from service pages to buying guides. Every piece has a target keyword and a job to do.",
    tags: ["Keyword research", "Service pages", "Blog strategy", "AI-search visibility"],
    stat: "3.4×",
    statLabel: "More organic leads in 12 months",
    visual: "serp",
  },
  {
    id: "local",
    href: "/services/local-seo",
    color: "taupe",
    title: "Local SEO & Google Maps",
    copy: "We optimize your Google Business Profile, build citations and set up review flows so you show up in the map pack where nearby customers search.",
    tags: ["Google Business Profile", "Citations", "Review generation", "Multi-location"],
    stat: "+187%",
    statLabel: "More calls from Google Maps",
    visual: "map",
  },
  {
    id: "links",
    href: "/services/link-building",
    color: "lime",
    title: "Link Building & Digital PR",
    copy: "We earn links from real publications through data stories, expert quotes and outreach. No private blog networks, no paid link farms.",
    tags: ["Digital PR", "Expert placements", "Link audits", "Competitor gap analysis"],
    stat: "150%",
    statLabel: "Increase in leads",
    visual: "links",
  },
];

// Real client report: education website, Google Search Console, Apr to Oct 2026 (case study 01).
export const dashboard = {
  kpis: [
    { label: "Organic clicks", value: 42100, separator: true, delta: "6 months, Apr to Oct 2026" },
    { label: "Impressions", value: 240000, separator: true, delta: "Google Search Console" },
    { label: "Click-through rate (%)", value: 17.6, decimals: 1, delta: "About 1 in 6 searchers clicked" },
    { label: "Avg. position", value: 7.5, decimals: 1, delta: "Page one of Google" },
  ],
  bars: [18, 22, 20, 26, 24, 30, 34, 40, 46, 52, 58, 62, 66, 70, 74, 80, 84, 88, 92, 96],
};

export const promises = [
  { tag: "Promise / A", color: "var(--lav)", title: "Senior strategists only.", copy: "Your account is run by someone with at least 7 years of SEO experience. No hand-offs to interns.", art: "check" },
  { tag: "Promise / B", color: "var(--pink)", title: "Reports in plain English.", copy: "One page each month: what moved, what it earned you, and what we're doing next.", art: "report" },
  { tag: "Promise / C", color: "var(--taupe)", title: "White-hat, always.", copy: "No link schemes, no spun content, no tricks that put your site at risk of a Google penalty.", art: "shield" },
  { tag: "Promise / D", color: "var(--lime)", title: "Month to month after 90 days.", copy: "We keep clients by getting results, not by locking them into long contracts.", art: "calendar" },
] as const;

// SAMPLE case studies
export const caseStudies = [
  {
    ribbon: "#DCD6FF",
    ribbonText: "#4433C9",
    words: ["Home Services", "Austin Plumbing"],
    title: "Austin Plumbing: 7 trucks, page one in 14 suburbs",
    copy: "A 9-month local SEO program: rebuilt service pages, suburb landing pages and a fully optimized Google Business Profile.",
    pills: ["Local SEO", "+318% traffic", "9 months"],
    mock: "dashboard",
  },
  {
    ribbon: "#FCE38A",
    ribbonText: "#8A5A00",
    words: ["E-commerce", "Outdoor Gear Store"],
    title: "Outdoor Gear Store: $1.2M in organic revenue",
    copy: "We fixed faceted-navigation indexing on Shopify and wrote 60 category buying guides that now rank for high-intent searches.",
    pills: ["E-commerce SEO", "2.6× conversion", "12 months"],
    mock: "shop",
  },
  {
    ribbon: "#C7F5B4",
    ribbonText: "#11602A",
    words: ["Dental Group", "Map Pack"],
    title: "Bright Dental: top 3 in the map pack in all 5 cities",
    copy: "Map pack optimization, location pages and an automated review program for every office of a multi-location dental group.",
    pills: ["Local SEO", "+187% calls", "6 months"],
    mock: "maps",
  },
] as const;

export const processSteps = [
  { num: "01", title: "Audit", copy: "A full crawl, backlink review and competitor scan. You get a prioritized fix list.", when: "Weeks 1 to 2" },
  { num: "02", title: "Strategy", copy: "We map keywords to pages and set targets for traffic, leads and revenue.", when: "Week 3" },
  { num: "03", title: "Build", copy: "Technical fixes go live, new content ships and outreach starts.", when: "Months 1 to 3" },
  { num: "04", title: "Report", copy: "A monthly call and a one-page report on rankings, leads and next steps.", when: "Every month" },
];

// SAMPLE quotes: replace with real, attributable client reviews
export const testimonials = [
  { quote: "Within six months we went from page three to the top of the map pack.", initials: "JM", name: "Client name", role: "Owner, home services", tone: "q-pink" },
  { quote: "The monthly reports are the first SEO reports I've actually understood.", initials: "AR", name: "Client name", role: "Marketing lead, e-commerce", tone: "q-white" },
  { quote: "They fixed technical problems two other agencies missed.", initials: "KL", name: "Client name", role: "Practice manager, healthcare", tone: "q-lav" },
  { quote: "Organic is now our biggest lead source, ahead of paid ads.", initials: "DS", name: "Client name", role: "Founder, SaaS", tone: "q-lime" },
  { quote: "Clear goals, clear reports, and they hit every target we set.", initials: "TP", name: "Client name", role: "Partner, law firm", tone: "q-taupe" },
];

export const plans = [
  {
    tier: "Local",
    name: "Starter",
    monthly: 1500 as number | null,
    blurb: "For single-location businesses that want to own their area.",
    features: ["Google Business Profile management", "Technical audit and fixes", "2 optimized pages per month", "Monthly report"],
    cta: "Start with Starter",
    featured: false,
  },
  {
    tier: "Growth",
    name: "Growth",
    monthly: 3500 as number | null,
    blurb: "For companies competing in several cities or a busy niche.",
    features: ["Everything in Starter", "6 content pieces per month", "Digital PR and link building", "Bi-weekly strategy calls"],
    cta: "Start with Growth",
    featured: true,
  },
  {
    tier: "National",
    name: "Scale",
    monthly: null as number | null,
    blurb: "For e-commerce, SaaS and multi-location brands with big targets.",
    features: ["Dedicated SEO team", "Unlimited technical work", "AI search visibility tracking", "Quarterly roadmap reviews"],
    cta: "Talk to us",
    featured: false,
  },
];

export const yearlyDiscount = 0.15;

export const posts = [
  { tag: "AI search", read: "6 min read", title: "How do I choose an SEO agency for AEO visibility?", color: "var(--lav)", art: "card", href: "/guides/choose-seo-agency-for-aeo" },
  { tag: "Pricing", read: "7 min read", title: "How much does SEO cost?", color: "var(--lime)", art: "pin", href: "/guides/seo-cost" },
  { tag: "Links", read: "7 min read", title: "What is SEO link building?", color: "var(--pink)", art: "network", href: "/guides/what-is-link-building" },
] as const;

export const faqs = [
  {
    q: "How long does SEO take to work?",
    a: "Most clients see ranking movement in 6 to 10 weeks and steady lead growth by month 4 to 6. Competitive national keywords can take longer, and we'll tell you that up front.",
  },
  {
    q: "Do you guarantee #1 rankings?",
    a: "No honest agency can, because Google controls the results. We commit to clear targets for traffic and leads, and we show you the work every month.",
  },
  {
    q: "Do I have to sign a long contract?",
    a: "There's a 90-day starting term so the work has time to show results. After that every plan is month to month.",
  },
  {
    q: "Do you work with businesses outside the US?",
    a: "Yes. The US is our home market, and we also work with businesses in the UK, Germany, Australia, Canada, the Gulf and India. Each country has its own page with local search data and the same published prices in US dollars.",
  },
  {
    q: "What should I look for in an SEO agency in the USA?",
    a: "Look for published prices, a written plan for your first 90 days, examples of pages they have ranked in your type of market, white-hat link building and plain reporting on leads, not just rankings. Ask who will actually run your account. With us it is a senior strategist, and the US is our home market.",
  },
  {
    q: "What does your SEO agency do for US businesses?",
    a: "Every plan covers technical SEO, on-page and content work, local SEO and Google Business Profile, and link building, weighted to what your market needs. Larger plans add digital PR, AI search visibility and multi-location work. You get one strategist and one monthly report.",
  },
  {
    q: "What is the best SEO company for small businesses in the USA?",
    a: "The best SEO company for a small business publishes its prices, shows real Search Console results, works month to month after a short starting term and reports on calls and leads, not just rankings. Best SEO Company is built around those points: plans from $1,500 a month, a free 40-point audit and plain-English monthly reports.",
  },
  {
    q: "How do you compare the best SEO agencies in the US?",
    a: "Many lists of the best SEO companies in the United States include paid or sponsored placements, so compare agencies on what you can check yourself: published prices, real Search Console reports, a month-by-month plan, who runs your account, the contract length and whether reports show calls and leads. Our prices, contract terms and Search Console results are on our pricing and results pages.",
  },
  {
    q: "How much does SEO cost in the USA?",
    a: "Our plans are published: Starter is $1,500 a month for single-location businesses, Growth is $3,500 a month for companies competing in several cities or a busy niche, and Scale is quoted for e-commerce, SaaS and multi-location brands. Every plan starts with a 90-day term and then runs month to month.",
  },
  {
    q: "Is SEO still worth it in 2026?",
    a: "Yes, when the work is measured in leads, not just rankings. People still search Google before they call or buy, and AI answers often cite pages that already rank well. One client website earned 4.86K clicks from 32.2K Google impressions in 28 days, according to its Google Search Console report, which you can read on our results page.",
  },
  {
    q: "What happens in the free audit?",
    a: "We check 40 points across technical health, content and links, then send a short video walkthrough with your top five fixes. No sales pressure.",
  },
];

/** Search channels we optimize for (no percentages: we do not publish a lead split). */
export const leadSources = [
  { label: "Google Search" },
  { label: "Google Maps" },
  { label: "AI search: ChatGPT, Gemini, Perplexity" },
  { label: "Bing and Copilot" },
];

export const bentoSteps = ["Audit", "Strategy", "Build", "Report", "Grow"];
