import type { ServicePage } from "./types";

export const services: ServicePage[] = [
  {
    slug: "seo-packages",
    name: "SEO Packages",
    title: "SEO Packages and Pricing: Monthly SEO Plans From $1,500",
    metaDescription:
      "Compare our SEO packages: Starter at $1,500 a month, Growth at $3,500 and custom Scale plans for ecommerce and enterprise. See what each includes.",
    primaryKeyword: "seo packages",
    secondaryKeywords: [
      "monthly seo packages",
      "seo package deliverables",
      "affordable seo packages",
      "seo plans for small business",
    ],
    h1: "SEO Packages With Clear Deliverables",
    intro:
      "We publish our prices so you can judge fit before a sales call. Every plan starts with a free 40-point audit, runs on a 90-day start term, and then goes month-to-month. You get a plain-English report every month.",
    color: "lav",
    whatItIs: [
      "An SEO package is a set scope of monthly work for a set price. Ours come in three tiers. Starter is $1,500 per month and fits a local business with one location. It covers technical fixes, Google Business Profile work, on-page optimization, and local citations. Growth is $3,500 per month and fits companies that serve several cities. It adds a steady content program and digital PR to earn links. Scale is custom and fits e-commerce stores, SaaS companies, multi-location brands, and enterprise sites.",
      "Yearly billing takes 15% off any plan. After the first 90 days you can stay month-to-month or leave. When you compare packages from any agency, look past the price. Ask what work happens each month, who does it, how results are reported, and what happens if you cancel. A good package names its deliverables in writing.",
    ],
    whoFor: [
      "Owners who want to know the cost of SEO before talking to sales",
      "Local service businesses ready for steady monthly SEO work",
      "Growing companies that need content and links in more than one city",
      "Teams comparing quotes from several agencies side by side",
    ],
    deliverables: [
      {
        title: "Free 40-point audit",
        body: "Before you sign, we review your site's technical health, content, local presence, and links. You keep the findings either way.",
      },
      {
        title: "Written monthly scope",
        body: "Each plan lists the work we do every month, such as fixes, pages, profile updates, and outreach. You can see what you are paying for.",
      },
      {
        title: "Technical and on-page work",
        body: "Every tier includes crawl fixes, title and meta updates, internal links, and schema where it fits your pages.",
      },
      {
        title: "Local and Google Business Profile work",
        body: "Starter and Growth include profile optimization, photos, posts, review response guidance, and citation cleanup.",
      },
      {
        title: "Content and digital PR",
        body: "Growth and Scale include new pages and articles plus outreach to earn links and mentions from relevant sites.",
      },
      {
        title: "Plain-English monthly report",
        body: "You get a short report on traffic, rankings, leads, and the work completed. No jargon and no padded slide decks.",
      },
    ],
    process: [
      {
        title: "Audit and fit check",
        body: "We run the free audit and tell you which plan fits your goals and budget. If none fits, we say so.",
      },
      {
        title: "90-day start term",
        body: "The first three months cover technical fixes, setup, keyword mapping, and the first round of content or local work.",
      },
      {
        title: "Monthly execution",
        body: "We work through a prioritized task list each month and adjust it as data comes in from Search Console and analytics.",
      },
      {
        title: "Review and adjust",
        body: "Each month we report results and talk about next steps. You can change plans or cancel after the start term.",
      },
    ],
    metrics: [
      "Organic sessions and conversions from Google Analytics 4",
      "Clicks and impressions from Google Search Console",
      "Rankings for your priority keywords",
      "Calls, form fills, and direction requests from search",
    ],
    faqs: [
      {
        q: "How much do your SEO packages cost?",
        a: "Starter is $1,500 per month and Growth is $3,500 per month. Scale is priced per project for larger sites. Yearly billing takes 15% off any plan.",
      },
      {
        q: "Is there a long-term contract?",
        a: "Every plan starts with a 90-day term. SEO work needs that time to get set up and show early signals. After that, billing is month-to-month.",
      },
      {
        q: "What are red flags in a cheap SEO package?",
        a: "Watch for ranking guarantees, vague tasks like \"SEO optimization\" with no detail, and large bundles of links for a low fee. Also be wary of packages that hide who does the work or give no access to your own data. These often lead to wasted money or a Google penalty.",
      },
      {
        q: "How do I compare SEO packages from different agencies?",
        a: "Put each quote's monthly deliverables side by side. Check who owns the content and accounts, how results are reported, and the exit terms. A lower price with an unclear scope is often the more expensive choice.",
      },
      {
        q: "Do you offer ecommerce and enterprise SEO packages?",
        a: "Yes. Online stores, SaaS products and multi-location or enterprise sites go on a custom Scale plan, priced to the size of the site. It adds a dedicated SEO team, unlimited technical work, AI search visibility tracking and quarterly roadmap reviews.",
      },
      {
        q: "Can I buy SEO services online?",
        a: "Yes. Request the free 40-point audit online, and we reply with the plan that fits and a written monthly scope. Once you approve it, work starts with a 90-day term, then runs month to month. You can also ask questions on WhatsApp or by email first.",
      },
      {
        q: "Which plan should I choose?",
        a: "A single-location local business usually starts with Starter. Companies serving several cities or needing content and links fit Growth. Stores, SaaS products, and large sites usually need a custom Scale plan.",
      },
    ],
    related: ["small-business-seo", "local-seo", "enterprise-seo", "white-label-seo"],
    extraSections: [
      {
        heading: "What our monthly SEO services include.",
        body: "Monthly SEO services work best as a steady routine. This is what a typical month looks like on every plan, scaled to the plan you choose.",
        steps: [
          "Fix: technical issues found in the audit or in the month's crawl go live first.",
          "Build: new or improved pages ship, 2 a month on Starter and 6 content pieces a month on Growth.",
          "Local: Google Business Profile posts, photos and review follow-up on every plan.",
          "Links: digital PR and link building on Growth and Scale.",
          "Report: one plain-English report on rankings, traffic, calls and leads, with next month's plan.",
        ],
      },
      {
        heading: "How to compare SEO packages.",
        body: "SEO package prices only mean something next to what they include. Ask these questions of any provider, including us.",
        table: {
          head: ["Question", "Weak SEO package", "Strong SEO package"],
          rows: [
            ["What do I get each month?", "\"Ongoing optimization\" with no numbers", "A written list of pages, fixes and links per month"],
            ["How is success measured?", "Rankings for terms nobody searches", "Search Console clicks, calls, forms and sales"],
            ["What is the contract?", "12 months locked in", "A short starting term, then month to month"],
            ["Who does the work?", "Unknown, often outsourced in bulk", "One strategist you can talk to"],
            ["What about links?", "Hundreds of directory links", "A few real links from relevant sites"],
          ],
        },
      },
      {
        heading: "SEO packages by business type.",
        body: "Which SEO package fits depends on how many places you sell to and how big your site is. Enterprise SEO packages are custom Scale plans, and ecommerce SEO packages are Growth or Scale depending on catalog size, because a store with thousands of products needs different work from a single-location service business. Agencies can resell our work through [white label SEO](/services/white-label-seo), and teams with their own writers can hire us as an [SEO consultant](/services/seo-consultant).",
        table: {
          head: ["Business type", "Package", "Price", "What it adds"],
          rows: [
            ["Local business, one location", "Starter", "$1,500 a month", "Google Business Profile management, technical fixes, 2 optimized pages a month"],
            ["Company in several cities or a busy niche", "Growth", "$3,500 a month", "6 content pieces a month, digital PR and link building, bi-weekly calls"],
            ["Ecommerce store", "Growth or Scale", "$3,500 a month or custom", "Product and category page work, unlimited technical work. See [ecommerce SEO services](/services/ecommerce-seo)"],
            ["Enterprise or multi-location brand", "Scale", "Custom", "Dedicated SEO team, AI search visibility tracking. See [enterprise SEO](/services/enterprise-seo)"],
          ],
        },
      },
      {
        heading: "How to buy SEO services.",
        body: "Buying SEO services should take days, not weeks. This is how it works with us.",
        steps: [
          "Request a [free SEO audit](/free-seo-audit) with your website and the area you serve.",
          "Get the audit and a recommended package with a written monthly scope.",
          "Approve the scope and start the 90-day term. We set up tracking first.",
          "Get one plain-English report each month, then stay month to month or leave.",
        ],
      },
      {
        heading: "SEO plans and pricing by business size.",
        body: "Starter at $1,500 a month suits a single-location small business. Growth at $3,500 a month suits companies in several cities or a busy niche. Scale is priced to scope for online stores, SaaS and multi-location brands. Paying yearly takes 15% off. See the full [SEO pricing page](/pricing) or start with a [free SEO audit](/free-seo-audit).",
      },
    ],
  },
  {
    slug: "multi-location-seo",
    name: "Multi-Location SEO",
    title: "Multi-Location SEO Services for US Brands",
    metaDescription:
      "Multi-location SEO for franchises and brands with many sites: location pages, a Google Business Profile for every location, store locators, and clean NAP.",
    primaryKeyword: "multi-location seo",
    secondaryKeywords: [
      "multi location seo services",
      "franchise seo",
      "seo for multiple locations",
      "location page seo",
      "store locator seo",
    ],
    h1: "SEO for Businesses With Many Locations",
    intro:
      "Each of your locations competes in its own local market. We build the pages, profiles, and listings that help every location show up when nearby customers search.",
    color: "pink",
    whatItIs: [
      "Multi-location SEO is local SEO repeated across many places, with a system that keeps it consistent. Each location needs its own landing page, its own Google Business Profile, and listings that match across the web. The pages and profiles must stay accurate when hours, phone numbers, or addresses change.",
      "The hard part is scale. Thin, copy-paste location pages rarely rank well. A store locator that search engines can't crawl hides your pages. One wrong phone number repeated across directories can confuse customers. We set up templates, data feeds, and checks so each location gets useful, unique content and correct business data.",
    ],
    whoFor: [
      "Franchise brands and their local franchisees",
      "Retail chains, restaurants, and clinics with several storefronts",
      "Service companies with branches in different cities",
      "Brands opening new locations that need a repeatable launch plan",
    ],
    deliverables: [
      {
        title: "Location page templates",
        body: "Unique pages for each location with address, hours, services, staff, photos, directions, and local details that are true to that spot.",
      },
      {
        title: "Google Business Profile management",
        body: "Claimed, verified, and optimized profiles for every location, with correct categories, hours, photos, and posts.",
      },
      {
        title: "Crawlable store locator",
        body: "A locator that links to plain HTML location pages so Google can find and index every location.",
      },
      {
        title: "NAP consistency cleanup",
        body: "We audit name, address, and phone data across major directories and data aggregators and fix the mismatches.",
      },
      {
        title: "LocalBusiness schema",
        body: "Structured data on each location page that matches the profile and the address shown on the page.",
      },
      {
        title: "Review workflow",
        body: "A simple process for asking customers for reviews and responding to them across every location.",
      },
    ],
    process: [
      {
        title: "Location inventory",
        body: "We gather every location's data into one source of truth and flag duplicates, closed sites, and mismatches.",
      },
      {
        title: "Site structure and templates",
        body: "We plan the locator, URL pattern, and location page template, then add unique content for each market.",
      },
      {
        title: "Profiles and listings",
        body: "We optimize each Google Business Profile and clean up citations so the data matches everywhere.",
      },
      {
        title: "Ongoing local work",
        body: "Each month we publish posts, track map pack rankings by location, and fix data issues as they appear.",
      },
    ],
    metrics: [
      "Map pack visibility per location",
      "Google Business Profile calls, website clicks, and direction requests",
      "Organic traffic to location pages",
      "Leads or bookings by location",
    ],
    faqs: [
      {
        q: "Does each location need its own page?",
        a: "Yes. A dedicated page gives Google and customers a clear place to learn about that location. It also gives each Google Business Profile a matching page to link to.",
      },
      {
        q: "Can we use the same content on every location page?",
        a: "Shared template elements are fine. The main content should be specific to each location. Add local services, staff, photos, parking notes, and nearby areas served. Near-duplicate pages tend to perform poorly.",
      },
      {
        q: "Who should own the Google Business Profiles?",
        a: "The brand should own every profile at the organization level. Franchisees or managers can be added as users. This keeps control in one place if staff or agencies change.",
      },
      {
        q: "What is NAP consistency?",
        a: "NAP stands for name, address, and phone number. When these match across your site, profiles, and directories, customers get the right information and search engines can trust the data.",
      },
      {
        q: "Which plan covers multi-location SEO?",
        a: "Brands with a handful of locations may fit Growth. Larger networks usually need a custom Scale plan priced by location count and scope.",
      },
    ],
    related: ["local-seo", "google-business-profile-seo", "enterprise-seo"],
  },
  {
    slug: "local-seo",
    name: "Local SEO",
    title: "Local SEO Services for Small Businesses | Best SEO Company",
    metaDescription: "Local SEO services for small businesses: Google Business Profile, reviews, citations and local pages that win the map pack. Plans from $1,500 a month.",
    primaryKeyword: "local seo services",
    secondaryKeywords: [
      "local seo company",
      "local seo for small business",
      "how much does local seo cost",
      "how to improve local seo for small businesses",
      "best local seo services for small business"
    ],
    h1: "Local SEO Services That Bring Small Businesses Calls",
    intro:
      "When someone nearby searches for what you sell, you want to appear in the map pack and the results below it. Our local SEO services focus a small business budget on the signals that drive those results and the calls that follow.",
    color: "taupe",
    whatItIs: [
      "Local SEO helps your business appear when people nearby search for your services, especially in the Google map pack.",
      "It combines your Google Business Profile, reviews, local citations, location pages and website signals that show Google where you work and what you do. It is the core of our [SEO services for small business](/services/small-business-seo)."
    ],
    whoFor: [
      "Home service businesses like plumbers, roofers, and HVAC companies",
      "Medical, dental, and legal practices",
      "Restaurants, retail shops, and other storefronts",
      "Any business that serves customers in a defined area",
    ],
    deliverables: [
      {
        title: "Google Business Profile",
        body: "Profile optimization and weekly posts."
      },
      {
        title: "Reviews",
        body: "Review strategy and reply templates."
      },
      {
        title: "Local citations",
        body: "Listings in trusted directories."
      },
      {
        title: "Location pages",
        body: "Location and service area pages."
      },
      {
        title: "Local links",
        body: "Local link building."
      },
      {
        title: "Map pack report",
        body: "Monthly map pack ranking report."
      }
    ],
    process: [
      {
        title: "Audit",
        body: "Local audit and competitor check."
      },
      {
        title: "Fix the profile",
        body: "Profile, categories and services fixed. Citations cleaned and added."
      },
      {
        title: "Build",
        body: "Location pages and local content built."
      },
      {
        title: "Grow",
        body: "Reviews and local links grown every month."
      }
    ],
    metrics: [
      "Map pack rankings across your service area",
      "Calls, website clicks, and direction requests from your profile",
      "Organic traffic to service and city pages",
      "Review count and average rating",
    ],
    faqs: [
      {
        q: "How much do local SEO services cost?",
        a: "Local SEO services are usually a monthly retainer. For one location they commonly run about $1,000 to $2,500 a month in the US, depending on competition and how many towns you serve. Our Starter plan is $1,500 a month for one location and Growth is $3,500 a month for several cities, month to month after a 90-day start."
      },
      {
        q: "How long does local SEO take?",
        a: "Profile, category and citation fixes can move map pack positions within a few weeks, because Google rereads your profile quickly. Strong top three positions in a competitive city usually take three to six months, since reviews, local pages and links build up over time. We report on calls and rankings every month so you can see the trend."
      },
      {
        q: "Do I need a Google Business Profile?",
        a: "Yes. The map pack is built from Google Business Profiles, so without a verified profile you cannot appear in it at all. The profile is free. What matters is setting the right primary category, services, service areas, hours and photos, then keeping it active with posts, fresh reviews and replies to every review."
      },
      {
        q: "How many reviews do I need to rank?",
        a: "There is no fixed number. Google weighs how many reviews you have, how recent they are and what they say, compared with the businesses you compete against. A practical target is to match the top three map results in your area, then keep earning new reviews every month so your profile never looks stale."
      },
      {
        q: "What is the Google map pack?",
        a: "It is the group of three local business listings shown with a map at the top of many local searches. Most local clicks go to these three results."
      },
      {
        q: "Do reviews help local SEO?",
        a: "Yes. The number, quality and freshness of reviews, and how you respond to them, all affect local rankings and trust."
      }
    ],
    related: ["google-business-profile-seo", "multi-location-seo", "small-business-seo"],
    costNote: { heading: "How much does local SEO cost?", body: "Local SEO is usually a monthly service. For one location it commonly runs about $1,000 to $2,500 a month in the US, depending on competition, the number of towns you serve and how much content and citation work you need. Our local plans start at $1,500 a month, multi-city plans at $3,500, and both are month to month after a 90-day start. Compare our [affordable SEO services and plans](/pricing)." },
    explainNote: {
      heading: "Why local SEO matters for small businesses",
      body: "Most local searches lead to a call or visit within a day. If you are not in the top three map results, many customers will never see you. Local SEO puts you where buying decisions happen."
    },
    extraSections: [
      {
        heading: "Local SEO packages and prices.",
        body: "Every plan is a flat monthly fee with a written list of deliverables, so you know exactly what your local SEO services include before you start. All plans begin with a 90-day term and then run month to month. Paying yearly takes 15% off the monthly rate. See the full comparison on our [SEO pricing page](/pricing).",
        table: {
          head: ["Plan", "Price", "Best for", "Local work included"],
          rows: [
            ["Starter", "$1,500 a month", "One location", "Google Business Profile management, technical fixes, 2 optimized pages a month, monthly report"],
            ["Growth", "$3,500 a month", "Several cities or a busy niche", "Everything in Starter, 6 content pieces a month, digital PR and link building, strategy calls every two weeks"],
            ["Scale", "Custom", "Multi-location brands", "Dedicated team, unlimited technical work, AI search tracking, quarterly roadmap. See [multi-location SEO](/services/multi-location-seo)"],
          ],
        },
      },
      {
        heading: "Our local SEO checklist.",
        body: "This is the order we work in for a new local client. The first steps fix what Google already reads about you. The later steps build the signals that push you above competitors in the map pack and the organic results below it.",
        steps: [
          "Google Business Profile: Verify ownership, choose the most specific primary category, add secondary categories, services, service areas, hours, products and real photos. Then post weekly. Our [Google Business Profile optimization service](/services/google-business-profile-seo) covers this in depth.",
          "Reviews: Set up a simple way to ask every happy customer for a review, reply to every review within a few days, and track count, rating and freshness against the top three competitors.",
          "Citations: Make your business name, address and phone number identical on Google, Bing Places, Apple Business Connect, Yelp, Facebook and the main directories in your industry. Remove duplicates that split your signals.",
          "Local pages: Build one strong page per core service and one page per town you serve, each with its own content, proof and directions, not copies with a city name swapped. Our [city SEO pages](/locations) show how we structure them.",
          "On-site signals: Add LocalBusiness schema, embed your map, show your address and hours, link service pages to city pages, and make the phone number tappable on mobile.",
          "Local links: Earn mentions from local news, chambers of commerce, suppliers, sponsorships and community groups. A handful of real local links beats hundreds of directory links.",
        ],
      },
      {
        heading: "Local SEO by industry.",
        body: "The checklist stays the same, but the searches, categories and review patterns change by trade. These are the industries where local SEO services bring the most calls:",
        steps: [
          "[HVAC SEO](/industries/hvac-seo): emergency \"near me\" searches, seasonal demand and service area pages for every suburb you cover.",
          "[Plumber SEO](/industries/plumber-seo): 24/7 searches, call tracking from the profile and strong reviews for urgent jobs.",
          "[Dental SEO](/industries/dental-seo): treatment pages, insurance questions and a profile that turns searches into booked appointments.",
          "[Med spa SEO](/industries/med-spa-seo): treatment and price pages, before and after galleries you are allowed to show, and review volume.",
          "[Home services SEO](/industries/home-services-seo): one plan for roofers, electricians, cleaners and other trades that serve a defined area.",
        ],
      },
      {
        heading: "What the free 40-point audit covers.",
        body: "Before you choose a plan, we review your site and profile for free. A strategist checks 40 points across four areas and sends a short written summary with a video walkthrough of your top five fixes, usually within 48 hours. For a local business the most useful part is the local section. [Request your free SEO audit](/free-seo-audit).",
        table: {
          head: ["Area", "What we check"],
          rows: [
            ["Local and AI search", "Google Business Profile setup, categories and services, review volume and responses, NAP consistency, key citations, map pack visibility, LocalBusiness schema, Bing Places and Apple Business Connect"],
            ["Technical health", "Indexing and crawl errors, sitemap and robots.txt, HTTPS and redirects, Core Web Vitals, mobile usability, broken links"],
            ["On-page and content", "Title tags, headings, search intent, service and location coverage, internal linking, thin or duplicate pages"],
            ["Links and competitors", "Referring domains, link quality, competitor link gaps, competitor keyword gaps, quick-win keywords"],
          ],
        },
      },
    ],
    serviceAreaCopy: "Rankings in Google Maps change block by block. We track your position across a grid of your service area and build pages and signals for the places where you are weak, so you show up beyond your office location. It works the same way for [plumbers](/industries/plumber-seo), [contractors](/industries/contractor-seo) and [law firms](/industries/law-firm-seo).",
  },
  {
    slug: "ecommerce-seo",
    name: "E-commerce SEO",
    title: "Ecommerce SEO Company: SEO Services for Online Stores",
    metaDescription:
      "Ecommerce SEO services for online stores: category and product pages, faceted navigation, product schema and Merchant Center. Free audit, plans from $3,500.",
    primaryKeyword: "seo services for ecommerce",
    secondaryKeywords: [
      "ecommerce seo services",
      "ecommerce seo",
      "ecommerce seo agency",
      "seo for online stores",
      "product page seo",
    ],
    h1: "SEO Services for Ecommerce Stores That Sell",
    intro:
      "Shoppers search Google for products and categories every day. Our SEO services for ecommerce help your category and product pages earn those clicks without paying for every visit.",
    color: "lime",
    whatItIs: [
      "E-commerce SEO is the work of getting a store's pages to rank for product searches. Category pages, also called product listing pages or PLPs, often target the broad terms with the most searches, such as \"women's running shoes\". Product pages target specific models and long-tail searches. Both need clear titles, helpful copy, and clean internal links.",
      "Stores also face technical problems that other sites don't. Filters and sorting can create thousands of near-duplicate URLs, a problem called faceted navigation bloat. Out-of-stock and discontinued products need a plan. Product structured data can make your listings eligible for rich results with price and availability. Google Merchant Center free listings can show your products in the Shopping tab without ad spend.",
    ],
    whoFor: [
      "Online stores on Shopify, BigCommerce, WooCommerce, Magento, or custom platforms",
      "Brands that sell direct to consumers and want less reliance on paid ads",
      "Retailers with large catalogs and many filters",
      "Stores planning a replatform or redesign",
    ],
    deliverables: [
      {
        title: "Category page optimization",
        body: "Keyword-mapped titles, headings, intro copy, and internal links for your main category and subcategory pages.",
      },
      {
        title: "Faceted navigation plan",
        body: "Rules for which filter combinations get indexed, which use canonical tags, and which stay out of the crawl.",
      },
      {
        title: "Product page improvements",
        body: "Unique descriptions, useful specs, image alt text, and Q&A that answer what shoppers want to know.",
      },
      {
        title: "Product structured data",
        body: "Product, Offer, and review markup that matches what's on the page and passes Google's validation.",
      },
      {
        title: "Merchant Center free listings",
        body: "Feed setup or cleanup so your products can appear in free listings across Google surfaces.",
      },
      {
        title: "Inventory and URL rules",
        body: "Clear handling for out-of-stock items, discontinued products, and seasonal pages so you keep earned value.",
      },
    ],
    process: [
      {
        title: "Store audit",
        body: "We crawl the store, review indexation, and map keywords to categories and products.",
      },
      {
        title: "Technical cleanup",
        body: "We fix faceted URL bloat, duplicate pages, schema errors, and speed problems on key templates.",
      },
      {
        title: "Category and product content",
        body: "We improve the pages with the most revenue potential first, then work down the catalog.",
      },
      {
        title: "Links and growth",
        body: "We earn links through digital PR and partnerships, and expand into new category terms.",
      },
    ],
    metrics: [
      "Organic revenue and transactions in GA4",
      "Organic clicks to category and product pages",
      "Indexed pages versus intended indexable pages",
      "Free listing clicks from Merchant Center",
    ],
    faqs: [
      {
        q: "What does an ecommerce SEO company do?",
        a: "An ecommerce SEO company helps your store's category and product pages rank in Google. That covers crawl and index control for filters, category and product page content, product schema, Merchant Center free listings, internal links and earning links, plus a monthly report on organic revenue.",
      },
      {
        q: "How much do ecommerce SEO services cost?",
        a: "Smaller stores with a short catalog usually fit our Growth plan at $3,500 a month. Larger catalogs, several storefronts or a replatform need a custom Scale plan. Every plan starts with a free audit and a 90-day term, then runs month to month.",
      },
      {
        q: "Should I focus on category pages or product pages?",
        a: "Usually category pages first. They target broader searches and collect links and internal authority. Product pages then capture specific, high-intent searches.",
      },
      {
        q: "What is faceted navigation and why does it matter?",
        a: "Faceted navigation is the filter menu for size, color, price, and so on. Each filter combo can create a new URL. Without rules, search engines waste time crawling near-duplicate pages and your important pages may get less attention.",
      },
      {
        q: "Do product reviews help SEO?",
        a: "Reviews add unique, useful content to product pages and help shoppers decide. With valid markup, they can also make pages eligible for review stars in search results.",
      },
      {
        q: "What are Merchant Center free listings?",
        a: "Google lets merchants show products in the Shopping tab and other surfaces without paying for ads. You need a Merchant Center account and an accurate product feed.",
      },
      {
        q: "Which plan covers e-commerce SEO?",
        a: "Most stores need a custom Scale plan because catalog size and platform drive the work. Smaller stores with a short catalog may fit Growth.",
      },
    ],
    related: ["shopify-seo", "technical-seo", "link-building", "enterprise-seo"],
    extraSections: [
      {
        heading: "How to choose an ecommerce SEO company.",
        body: "Ask any ecommerce SEO company these questions, including us. On Shopify? See [Shopify SEO](/services/shopify-seo). Selling software instead? See [SaaS SEO](/industries/saas-seo).",
        table: {
          head: ["Question", "Weak answer", "Strong answer"],
          rows: [
            ["Where do you start?", "Blog posts", "Category pages and crawl control for filters"],
            ["How do you handle product pages?", "Copy the manufacturer text", "Unique copy, product schema and reviews on the pages that sell"],
            ["What about Google Shopping?", "Not covered", "Merchant Center free listings set up and checked"],
            ["What does it cost?", "Price only after a call", "Published plans and a written monthly scope"],
            ["How is success measured?", "Rankings only", "Organic revenue, orders and category page clicks"],
          ],
        },
      },
      {
        heading: "SEO services for ecommerce websites: what we fix first.",
        body: "Most stores we audit lose traffic to the same handful of problems. We fix them in this order because each one blocks the next. The free audit shows which apply to your store.",
        table: {
          head: ["Store problem", "What our ecommerce SEO services do", "Where you see it"],
          rows: [
            ["Thin category pages", "Keyword-mapped titles, headings and short buying-guide copy on every main category", "Category rankings and organic revenue by category"],
            ["Filter and sort URLs flooding the index", "Index, canonical and crawl rules for each filter type", "Indexed pages close to the pages you want indexed"],
            ["Copied manufacturer descriptions", "Unique product copy, specs and answers, starting with best sellers", "Product page rankings for model and long-tail searches"],
            ["Missing or broken product markup", "Product and Offer structured data that matches the page", "Eligibility for price and availability in results"],
            ["Out-of-stock and discontinued pages", "Rules to keep, redirect or retire each page without losing links", "Fewer 404 errors and kept rankings"],
            ["No product feed or a messy one", "Merchant Center feed setup or cleanup for free listings", "Free listing clicks in Merchant Center"],
          ],
        },
      },
      {
        heading: "Ecommerce SEO packages and prices.",
        body: "Store SEO is priced by catalog size and platform, not by a fixed list of tasks. Smaller stores with a short catalog usually fit our Growth plan at $3,500 a month. Larger catalogs, several storefronts or a replatform need a custom Scale plan. Every plan starts with a 90-day term and then runs month to month. Compare every plan on our [monthly SEO packages](/services/seo-packages) page, or see [Shopify SEO](/services/shopify-seo) if your store runs on Shopify.",
      },
      {
        heading: "Our ecommerce SEO checklist.",
        body: "The order we follow for a new online store:",
        steps: [
          "Crawl the whole store and compare indexed pages with the pages you want in Google.",
          "Map one main keyword to each category and subcategory, so no two pages compete.",
          "Set rules for filters, sorting, pagination and internal search pages.",
          "Rewrite category titles and intros, then the product pages that earn the most revenue.",
          "Add and validate product structured data, then fix the Merchant Center feed.",
          "Earn links to categories through digital PR, partners and useful buying guides.",
        ],
      },
    ],
    localProof: [
      { title: "Organic revenue and orders", body: "Revenue and orders from organic search in your analytics, split by category so you see which pages sell." },
      { title: "Category and product rankings", body: "Top 10 rankings for your category and best-selling product pages, the searches closest to a purchase." },
      { title: "Indexed pages that matter", body: "How many of your category and product pages Google has indexed, and filter or duplicate pages we kept out of the index." },
      { title: "Shopping and AI visibility", body: "Whether your products show in free Google Shopping listings and AI answers for the searches you target." },
    ],
  },
  {
    slug: "google-business-profile-seo",
    name: "Google Business Profile SEO",
    title: "Google Business Profile Optimization Service | Best SEO",
    metaDescription:
      "Google Business Profile optimization service (formerly GMB). We fix categories, services, photos, posts and reviews so you rank in the map pack.",
    primaryKeyword: "google business profile optimization service",
    secondaryKeywords: [
      "google business profile optimization",
      "gmb seo",
      "google my business optimization",
      "gmb optimization services",
      "google business profile seo",
      "google maps seo",
    ],
    h1: "Google Business Profile Optimization Services",
    intro:
      "Your Google Business Profile is often the first thing local customers see. We set it up fully, keep it current, and help it compete in the map pack.",
    color: "lav",
    whatItIs: [
      "Google Business Profile is the free listing that shows your business on Google Search and Maps. It used to be called Google My Business, which is why many people still say GMB SEO. The profile shows your hours, phone number, reviews, photos, and services. For many local searches, it gets more attention than any website link.",
      "Optimizing a profile means filling in every relevant field accurately and keeping it active. Your primary category is one of the most important choices. Services, products, photos, and posts give Google and customers more context. Reviews and how you respond to them matter too. We also watch for problems like suggested edits from the public, duplicate listings, and spam competitors.",
    ],
    whoFor: [
      "Local businesses that rely on calls and visits from nearby customers",
      "Service-area businesses that don't have a storefront",
      "Owners whose profile is unclaimed, suspended, or incomplete",
      "Brands that need help managing several profiles",
    ],
    deliverables: [
      {
        title: "Profile audit and cleanup",
        body: "We check every field, fix errors, and remove or merge duplicate listings.",
      },
      {
        title: "Category and service setup",
        body: "We pick the best primary and secondary categories and list your services in plain terms customers use.",
      },
      {
        title: "Photos and posts",
        body: "We guide you on real photos of your work, team, and location, and publish regular posts and offers.",
      },
      {
        title: "Review guidance and responses",
        body: "We set up an easy review request process and help you respond to reviews in a consistent voice.",
      },
      {
        title: "Website and profile alignment",
        body: "We make sure your profile links to a matching landing page with the same name, address, and phone.",
      },
      {
        title: "Monitoring and spam reports",
        body: "We watch for unwanted edits and report fake competitor listings through Google's channels.",
      },
    ],
    process: [
      {
        title: "Access and audit",
        body: "We get manager access, review the profile, and compare it to the top local competitors.",
      },
      {
        title: "Optimize",
        body: "We update categories, services, description, attributes, hours, and photos.",
      },
      {
        title: "Build activity",
        body: "We start regular posts, review requests, and Q&A answers.",
      },
      {
        title: "Monitor and report",
        body: "We track profile interactions and map rankings each month and fix issues as they come up.",
      },
    ],
    metrics: [
      "Calls from your Google Business Profile",
      "Website clicks and direction requests",
      "Map pack rankings for core service terms",
      "Review count, rating, and response rate",
    ],
    faqs: [
      {
        q: "Is Google My Business the same as Google Business Profile?",
        a: "Yes. Google renamed Google My Business to Google Business Profile. The listing is the same, and terms like GMB SEO still refer to optimizing it.",
      },
      {
        q: "Should I add keywords to my business name?",
        a: "No. Your profile name should match your real-world business name. Adding extra keywords breaks Google's guidelines and can get the profile suspended.",
      },
      {
        q: "How often should I post on my profile?",
        a: "Regular posts keep the profile current and give customers fresh information. A steady rhythm you can keep up is better than a burst followed by silence.",
      },
      {
        q: "Can you fix a suspended profile?",
        a: "We can review the likely cause, correct issues, and help you submit a reinstatement request with supporting evidence. Google makes the final decision.",
      },
      {
        q: "Is profile work included in your plans?",
        a: "Yes. Starter and Growth both include Google Business Profile optimization and ongoing management.",
      },
    ],
    related: ["local-seo", "multi-location-seo", "small-business-seo"],
  },
  {
    slug: "answer-engine-optimization",
    name: "Answer Engine Optimization",
    title: "What Is Answer Engine Optimization (AEO)? A Guide",
    metaDescription:
      "A plain-English guide to answer engine optimization (AEO): how AI Overviews and assistants choose answers, and how to make your pages the answer.",
    primaryKeyword: "what is answer engine optimization",
    secondaryKeywords: [
      "aeo services",
      "aeo seo",
      "ai overviews optimization",
      "voice search optimization",
      "chatgpt seo",
    ],
    h1: "What Is Answer Engine Optimization (AEO)?",
    intro:
      "More people now get answers from AI Overviews, chatbots, and voice assistants. AEO is the work of making your content easy for those systems to find, understand, and cite.",
    color: "pink",
    whatItIs: [
      "Answer engine optimization, or AEO, focuses on the questions your customers ask. Answer engines include Google AI Overviews, ChatGPT search, Perplexity, and voice assistants. They pull short answers from sources they trust and often link to those sources. AEO helps your pages be one of those sources.",
      "The tactics build on solid SEO. We write question-led content with direct, concise answers near the top. We add structured data that matches the page. We make your brand, people, and products clear as entities, with consistent facts across your site and the web. Nobody controls what AI tools say, and anyone who promises placement is guessing. We improve your odds and track where you appear.",
    ],
    whoFor: [
      "Brands whose buyers research with ChatGPT, Perplexity, or AI Overviews",
      "Publishers and service firms with expert, question-driven content",
      "Local businesses that get voice and \"near me\" questions",
      "Marketing teams asked to report on AI search visibility",
    ],
    deliverables: [
      {
        title: "Question research",
        body: "We collect the real questions your buyers ask from search data, People Also Ask, forums, and your sales team.",
      },
      {
        title: "Answer-first content",
        body: "Pages and sections that answer each question in a few clear sentences, then add detail and proof.",
      },
      {
        title: "Structured data",
        body: "Organization, Article, FAQ, Product, and other schema that matches visible content.",
      },
      {
        title: "Entity clarity",
        body: "Consistent names, descriptions, and facts about your brand across your site, profiles, and key directories.",
      },
      {
        title: "Crawl access review",
        body: "We check that your robots.txt and site setup don't block the crawlers that AI search tools rely on, based on your choices.",
      },
      {
        title: "AI visibility tracking",
        body: "We test a set of priority questions across AI tools and record when your brand is mentioned or cited.",
      },
    ],
    process: [
      {
        title: "Baseline",
        body: "We test your priority questions in AI tools and record who gets cited today.",
      },
      {
        title: "Content gaps",
        body: "We compare your pages to the cited sources and find missing answers, facts, and formats.",
      },
      {
        title: "Optimize and publish",
        body: "We rewrite and add content, add schema, and fix entity data and technical blockers.",
      },
      {
        title: "Re-test",
        body: "We repeat the tests on a regular schedule and adjust content based on what changes.",
      },
    ],
    metrics: [
      "Brand mentions and citations across tracked AI questions",
      "Referral traffic from AI tools in GA4",
      "Featured snippet and People Also Ask appearances",
      "Organic clicks to question-led pages",
    ],
    faqs: [
      {
        q: "What is the difference between AEO and SEO?",
        a: "SEO aims to rank pages in search results. AEO aims to have your content used as the answer, often as a cited source. AEO depends on good SEO, so the two work together.",
      },
      {
        q: "Can you guarantee my brand appears in ChatGPT or AI Overviews?",
        a: "No. AI answers change often and no outside party controls them. We focus on the factors that make citation more likely and report what we observe.",
      },
      {
        q: "Does FAQ schema still matter?",
        a: "Google shows FAQ rich results for very few sites now. Clear question and answer content still helps people and machines understand a page. We use schema where it accurately describes the content.",
      },
      {
        q: "How do you measure AEO results?",
        a: "We track a fixed set of questions across AI tools over time and log mentions and citations. We also watch referral traffic from AI tools in GA4 and question-based search data in Search Console.",
      },
      {
        q: "How is AEO different from GEO?",
        a: "The two overlap a lot. AEO usually means getting cited for specific questions. GEO looks more broadly at how generative AI tools describe and recommend your brand.",
      },
    ],
    related: ["generative-engine-optimization", "google-seo", "technical-seo"],
  },
  {
    slug: "generative-engine-optimization",
    name: "Generative Engine Optimization",
    title: "What Is Generative Engine Optimization (GEO)? A Guide",
    metaDescription:
      "A plain-English guide to generative engine optimization (GEO): how ChatGPT, Gemini and Perplexity pick brands to recommend, and what you can do about it.",
    primaryKeyword: "what is generative engine optimization",
    secondaryKeywords: [
      "geo services",
      "geo seo",
      "llm seo",
      "ai search optimization",
      "llm visibility",
    ],
    h1: "What Is Generative Engine Optimization (GEO)?",
    intro:
      "Generative AI tools now recommend products, services, and vendors. GEO helps make sure they know your brand, describe it accurately, and have good reasons to mention it.",
    color: "taupe",
    whatItIs: [
      "Generative engine optimization, or GEO, is about visibility in AI tools that write answers, such as ChatGPT, Gemini, Claude, Perplexity, and Google's AI Mode. These tools draw on what they learned in training and on live web results. Both depend on what the web says about you. Brands that are mentioned often, in the right context, on trusted sites tend to show up more.",
      "AEO and GEO overlap heavily, and many people use the terms interchangeably. In our work, AEO focuses on answering specific questions on your own pages. GEO looks wider, at your brand's footprint across the web: reviews, press, directories, comparison articles, and community discussions. Original data and research help too, because other sites cite it. No one can control what a model says, so we focus on the inputs.",
    ],
    whoFor: [
      "SaaS and B2B brands that buyers compare in AI tools",
      "Consumer brands that appear in \"best of\" recommendations",
      "Companies whose AI descriptions are outdated or wrong",
      "Teams that want an action plan for AI search",
    ],
    deliverables: [
      {
        title: "AI visibility baseline",
        body: "We test prompts about your category, competitors, and brand across major AI tools and record the results.",
      },
      {
        title: "Brand mention outreach",
        body: "Digital PR and outreach to earn mentions on the publications, lists, and review sites AI tools often cite.",
      },
      {
        title: "Entity data cleanup",
        body: "Consistent facts about your company on your site, social profiles, Wikidata where eligible, and key directories.",
      },
      {
        title: "Original data assets",
        body: "Help planning surveys, benchmarks, or data studies from your own data that others can cite.",
      },
      {
        title: "Comparison and category content",
        body: "Clear pages on what you do, who you serve, pricing, and how you compare, so facts are easy to find.",
      },
      {
        title: "Accuracy fixes",
        body: "We trace wrong AI claims about your brand to likely sources and work to correct those sources.",
      },
    ],
    process: [
      {
        title: "Prompt testing",
        body: "We build a set of prompts your buyers would use and record mentions, sentiment, and cited sources.",
      },
      {
        title: "Source mapping",
        body: "We find the sites AI tools cite in your category and where your brand is missing.",
      },
      {
        title: "Earn and fix",
        body: "We pursue mentions, publish clear brand content, and correct inconsistent entity data.",
      },
      {
        title: "Track over time",
        body: "We rerun the prompt set on a schedule and report changes in mentions and accuracy.",
      },
    ],
    metrics: [
      "Share of tracked prompts that mention your brand",
      "Citations of your site in AI answers",
      "Referral sessions from AI tools in GA4",
      "Branded search volume and clicks in Search Console",
    ],
    faqs: [
      {
        q: "Is GEO different from SEO?",
        a: "GEO uses many SEO skills, like content, links, and technical access. It puts more weight on brand mentions and accurate facts across the web, since AI tools summarize many sources.",
      },
      {
        q: "What is the difference between GEO and AEO?",
        a: "They overlap. AEO mostly targets being cited for specific questions. GEO covers how AI tools describe and recommend your brand overall. Most programs need both.",
      },
      {
        q: "Can you get ChatGPT to recommend us?",
        a: "No one can promise that. We can improve the sources these tools draw on and track whether your brand appears more often and more accurately.",
      },
      {
        q: "Why does original data help?",
        a: "Unique statistics and research give other sites a reason to cite you. Those citations spread your brand name across trusted pages that AI tools read.",
      },
      {
        q: "How long before we see changes?",
        a: "AI tools that search the web live can reflect changes sooner. Model training data updates on the provider's schedule. Expect to measure GEO over months.",
      },
    ],
    related: ["answer-engine-optimization", "link-building", "enterprise-seo"],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO",
    title: "Technical SEO Services and Technical SEO Audit Services",
    metaDescription:
      "Technical SEO services and technical SEO audits: crawling, indexing, Core Web Vitals, JavaScript rendering, site migrations, structured data and log files.",
    primaryKeyword: "technical seo services",
    secondaryKeywords: [
      "technical seo audit",
      "technical seo agency",
      "site migration seo",
      "core web vitals optimization",
      "javascript seo",
    ],
    h1: "Technical SEO Services That Fix the Foundation",
    intro:
      "Great content can't rank if search engines can't crawl, render, and index it. Our technical SEO services find the problems holding your site back and help your developers fix them.",
    color: "lime",
    whatItIs: [
      "Technical SEO covers how search engines access and understand your site. It includes crawling, which is how bots discover pages. It includes indexing, which decides which pages can appear in results. It also covers page speed, mobile usability, rendering of JavaScript content, redirects, canonical tags, and structured data.",
      "Most technical issues are invisible to visitors. A stray noindex tag, a redirect chain, or a JavaScript framework that hides links can cut traffic without anyone noticing. We use crawlers, Search Console, and server logs to find these problems. Then we write clear tickets your developers can act on and check the fixes after they ship.",
    ],
    whoFor: [
      "Sites with traffic drops that content changes don't explain",
      "Teams planning a redesign, replatform, or domain change",
      "Large or JavaScript-heavy sites with indexing gaps",
      "Developers who want clear SEO requirements",
    ],
    deliverables: [
      {
        title: "Crawl and indexing audit",
        body: "A full crawl compared with Search Console data to find blocked, orphaned, duplicate, and excluded pages.",
      },
      {
        title: "Core Web Vitals review",
        body: "Field and lab data for LCP, INP, and CLS with specific fixes for your slowest templates.",
      },
      {
        title: "JavaScript rendering checks",
        body: "We compare raw HTML with rendered pages to confirm Google can see your content and links.",
      },
      {
        title: "Site migration plan",
        body: "Redirect maps, pre-launch checks, and post-launch monitoring for redesigns and platform moves.",
      },
      {
        title: "Structured data",
        body: "Schema plans and fixes for your page types, validated against Google's rich result requirements.",
      },
      {
        title: "Log file analysis",
        body: "Server logs show what Googlebot actually crawls, so we can cut waste and focus crawling on key pages.",
      },
    ],
    process: [
      {
        title: "Discover",
        body: "We crawl the site, connect Search Console and analytics, and pull logs where available.",
      },
      {
        title: "Prioritize",
        body: "We rank issues by likely impact and effort so your team fixes what matters first.",
      },
      {
        title: "Ticket and support",
        body: "We write developer-ready tickets with examples and acceptance criteria and answer questions.",
      },
      {
        title: "Verify",
        body: "We test fixes in staging and production and watch indexing and traffic afterward.",
      },
    ],
    metrics: [
      "Indexed pages versus pages meant to be indexed",
      "Core Web Vitals pass rate by template",
      "Crawl errors and redirect issues over time",
      "Organic clicks and impressions in Search Console",
    ],
    faqs: [
      {
        q: "What do technical SEO audit services deliver?",
        a: "A technical SEO audit service gives you a prioritized list of issues found by crawling the site and comparing it with Search Console and server logs, plus developer-ready tickets for each fix. We then test the fixes in staging and production and watch indexing and traffic afterward.",
      },
      {
        q: "What does a technical SEO audit include?",
        a: "It covers crawling, indexing, site structure, redirects, canonical tags, speed, mobile usability, structured data, and rendering. You get a prioritized list of issues and recommended fixes.",
      },
      {
        q: "Do you make the fixes yourselves?",
        a: "We can make changes in common CMS platforms when given access. For custom code, we work with your developers by writing clear tickets and reviewing their changes.",
      },
      {
        q: "How do you protect rankings during a site migration?",
        a: "We map every important old URL to its new one, test redirects before launch, and keep the content and internal links that matter. After launch we watch crawl errors, indexing, and traffic closely.",
      },
      {
        q: "Do Core Web Vitals affect rankings?",
        a: "Google uses page experience signals, including Core Web Vitals, as part of its ranking systems. They are one factor among many. Faster pages also tend to convert better.",
      },
      {
        q: "Why do log files matter?",
        a: "Logs show every request Googlebot makes to your server. They reveal pages that get crawled too often, pages that never get crawled, and errors bots hit.",
      },
    ],
    related: ["google-seo", "enterprise-seo", "ecommerce-seo"],
  },
  {
    slug: "google-seo",
    name: "Google SEO",
    title: "Google SEO Services: Rank Higher on Google",
    metaDescription:
      "Google SEO services built on how Google ranks pages: helpful content, E-E-A-T, technical health, and Search Console data, all within Google's guidelines.",
    primaryKeyword: "google seo",
    secondaryKeywords: [
      "google seo services",
      "rank higher on google",
      "google search optimization",
      "how to rank on google",
      "google ranking factors",
    ],
    h1: "Google SEO That Follows Google's Own Rules",
    intro:
      "Most US searches happen on Google. We focus on what Google says it rewards and avoid the shortcuts that put sites at risk.",
    color: "lav",
    whatItIs: [
      "Google ranks pages using many automated systems. They look at the meaning of the search, how relevant and useful each page is, signs of quality and trust, the searcher's location and settings, and page experience. Google publishes guidance on all of this in Search Central and its Search Quality Rater Guidelines.",
      "Google's guidance asks for helpful, reliable content made for people. It describes E-E-A-T, which stands for experience, expertise, authoritativeness, and trustworthiness. These are concepts raters use to judge quality, and they reflect what Google's systems try to reward. We build pages that show real experience, fix technical barriers, earn genuine links, and use Search Console data to guide the next step.",
    ],
    whoFor: [
      "Businesses that get most of their search traffic from Google",
      "Sites hit by a core update that want an honest review",
      "Teams that want to follow Google's guidelines and avoid risky tactics",
      "Owners who have Search Console but don't know how to use it",
    ],
    deliverables: [
      {
        title: "Search Console setup and review",
        body: "We verify your property, submit sitemaps, and review performance, indexing, and manual action reports.",
      },
      {
        title: "Helpful content review",
        body: "We assess your pages against Google's helpful content questions and flag thin or unoriginal content.",
      },
      {
        title: "E-E-A-T improvements",
        body: "Author bios, about pages, sourcing, reviews, and first-hand detail that show who is behind your content.",
      },
      {
        title: "Keyword and intent mapping",
        body: "Each target search matched to the right page and format based on what Google already shows.",
      },
      {
        title: "Technical health fixes",
        body: "Crawling, indexing, mobile, speed, and structured data issues fixed or ticketed.",
      },
      {
        title: "Guideline-safe link building",
        body: "Links earned through content and outreach, in line with Google's spam policies.",
      },
    ],
    process: [
      {
        title: "Data review",
        body: "We start with Search Console and GA4 to see which pages and queries already perform.",
      },
      {
        title: "Fix barriers",
        body: "We clear technical and indexing issues that stop Google from seeing your best pages.",
      },
      {
        title: "Improve content",
        body: "We strengthen pages close to page one and build new ones for gaps in intent.",
      },
      {
        title: "Earn trust",
        body: "We add E-E-A-T signals and earn mentions and links, then repeat based on results.",
      },
    ],
    metrics: [
      "Clicks, impressions, and average position in Search Console",
      "Number of queries ranking on page one",
      "Organic conversions in GA4",
      "Indexed pages and coverage issues",
    ],
    faqs: [
      {
        q: "How does Google decide rankings?",
        a: "Google uses many systems that weigh the meaning of the query, the relevance and quality of pages, usability, and context like location. No single factor decides a ranking.",
      },
      {
        q: "What is E-E-A-T?",
        a: "E-E-A-T stands for experience, expertise, authoritativeness, and trustworthiness. It comes from Google's quality rater guidelines. Showing who wrote a page and why they know the topic helps people and supports these signals.",
      },
      {
        q: "Can you guarantee a number one ranking on Google?",
        a: "No. Google itself warns against anyone who guarantees rankings. We commit to the work, the process, and honest reporting.",
      },
      {
        q: "What should I do after a Google core update drop?",
        a: "Core updates reassess content quality across the web. Review affected pages honestly against Google's helpful content guidance and improve them. Quick fixes rarely help, and recovery often shows up after later updates.",
      },
      {
        q: "Why is Search Console important?",
        a: "It is Google's own data about your site. It shows the queries you appear for, clicks, indexing status, and any manual actions. Third-party tools only estimate this data.",
      },
    ],
    related: ["technical-seo", "answer-engine-optimization", "seo-consultant"],
  },
  {
    slug: "seo-consultant",
    name: "SEO Consulting",
    title: "SEO Consulting Services: Hire an SEO Consultant",
    metaDescription:
      "Hire an SEO consultant for audits, strategy, and in-house team training. An advisory option for companies with people to do the work who need direction.",
    primaryKeyword: "seo consultant",
    secondaryKeywords: [
      "seo consulting services",
      "hire seo consultant",
      "seo advisor",
      "seo strategy consultant",
      "seo training for teams",
    ],
    h1: "Hire an SEO Consultant for Strategy",
    intro:
      "Some teams don't need an agency to do everything. They need an experienced advisor to set direction, review work, and train their people. That is what our consulting engagements cover.",
    color: "pink",
    whatItIs: [
      "SEO consulting is an advisory engagement. We audit your site, build the strategy, and guide your team as they carry it out. Your writers, developers, and marketers do most of the hands-on work. We answer questions, review drafts and tickets, and keep priorities on track.",
      "A full-service engagement is different. In that case our team writes the content, builds the links, and manages the work for you. Consulting suits companies with capable in-house staff who lack deep SEO experience. Full service suits teams without the time or people. Many clients start with consulting and move to full service later, or the other way around.",
    ],
    whoFor: [
      "In-house marketing teams that want expert guidance",
      "Companies with developers and writers but no SEO lead",
      "Founders who want a second opinion on an agency's work",
      "Teams preparing for a migration or major launch",
    ],
    deliverables: [
      {
        title: "SEO audit",
        body: "A full review of technical health, content, links, and competitors with a prioritized action plan.",
      },
      {
        title: "Strategy roadmap",
        body: "A quarterly plan that ties SEO work to business goals, with owners and timelines.",
      },
      {
        title: "Team training",
        body: "Practical workshops for writers, developers, and marketers on the SEO tasks they handle.",
      },
      {
        title: "Work reviews",
        body: "Feedback on content briefs, drafts, page templates, and developer tickets before they ship.",
      },
      {
        title: "Regular advisory calls",
        body: "Scheduled calls to review progress, answer questions, and adjust priorities.",
      },
      {
        title: "Vendor and tool advice",
        body: "Help choosing tools and evaluating other agencies or freelancers you work with.",
      },
    ],
    process: [
      {
        title: "Discovery",
        body: "We learn your goals, team skills, and constraints, and review your data.",
      },
      {
        title: "Audit and plan",
        body: "We deliver the audit and a roadmap your team can follow.",
      },
      {
        title: "Train and guide",
        body: "We run training and hold regular calls while your team does the work.",
      },
      {
        title: "Review and adjust",
        body: "We check results and update the roadmap each quarter.",
      },
    ],
    metrics: [
      "Roadmap tasks completed on schedule",
      "Organic clicks and conversions",
      "Rankings for priority keywords",
      "Indexing and technical health trends",
    ],
    faqs: [
      {
        q: "What is the difference between an SEO consultant and an agency?",
        a: "A consultant advises and your team does the work. A full-service agency does the work for you. We offer both, so you can pick the model that fits your team.",
      },
      {
        q: "Can you train our in-house team?",
        a: "Yes. We run workshops tailored to roles, such as SEO writing for content teams or technical SEO for developers.",
      },
      {
        q: "Can I hire you for a one-time audit?",
        a: "Yes. A standalone audit with a roadmap is a common starting point. You can then run it yourself or bring us in for ongoing help.",
      },
      {
        q: "How is consulting priced?",
        a: "Consulting is scoped to your needs and quoted as a Scale engagement. We'll give you a written scope and price after a short discovery call.",
      },
      {
        q: "Will you review work from another agency?",
        a: "Yes. We can give an independent view of strategy, reports, and link building practices so you know what you are paying for.",
      },
    ],
    related: ["technical-seo", "enterprise-seo", "seo-packages"],
  },
  {
    slug: "small-business-seo",
    name: "Small Business SEO",
    title: "SEO Services for Small Business | Best SEO Company",
    metaDescription: "SEO services for small business budgets: local rankings, Google Business Profile, on-page fixes and content that brings calls. See what SEO costs.",
    primaryKeyword: "seo services for small business",
    secondaryKeywords: [
      "how much does seo cost for a small business",
      "is seo worth it for small business",
      "how to do seo for small business",
      "seo for small business"
    ],
    h1: "SEO Services for Small Business Budgets",
    intro:
      "Small businesses can't do everything at once. Our SEO services for small business focus your budget on the few things that bring in customers first, then build from there.",
    color: "taupe",
    whatItIs: [
      "Small business SEO helps local and niche businesses show up when customers search for what they sell. It covers your website, your Google Business Profile, reviews, local citations and content.",
      "The goal is simple: more calls, form fills and visits from people already looking for you. If most of your customers come from nearby, start with [local SEO](/services/local-seo)."
    ],
    whoFor: [
      "Owner-operated businesses with a single location",
      "Small teams without a dedicated marketer",
      "Businesses that tried DIY SEO and stalled",
      "New businesses that want a solid start",
    ],
    deliverables: [
      {
        title: "Keyword plan",
        body: "The searches your customers use, with volume and difficulty."
      },
      {
        title: "On-page fixes",
        body: "Titles, headings, speed and mobile issues."
      },
      {
        title: "Google Business Profile",
        body: "Categories, services, photos and posts."
      },
      {
        title: "Content",
        body: "Service and location pages that answer real questions."
      },
      {
        title: "Links and citations",
        body: "Clean listings in trusted directories."
      },
      {
        title: "Monthly report",
        body: "Rankings, traffic, calls and what comes next."
      }
    ],
    process: [
      {
        title: "Audit",
        body: "Technical, content, local and competitor review."
      },
      {
        title: "Fix",
        body: "The issues that block rankings first."
      },
      {
        title: "Build",
        body: "Pages, profile updates and citations."
      },
      {
        title: "Grow",
        body: "New content and links every month."
      }
    ],
    metrics: [
      "Phone calls and form leads from search",
      "Google Business Profile interactions",
      "Rankings for main local services",
      "Organic visits to service pages",
    ],
    faqs: [
      {
        q: "What is SEO for small businesses?",
        a: "It is the work of helping a small business appear in Google search and Maps for the services it offers, through website improvements, local listings, reviews and content."
      },
      {
        q: "Is SEO worth it for a small business?",
        a: "For most small businesses, yes. SEO brings in customers who are already searching, and results keep working after the work is done, unlike ads that stop when you stop paying."
      },
      {
        q: "How much does SEO cost for a small business?",
        a: "Most small businesses pay a monthly retainer based on competition, number of locations and content needs. Single-location SEO in the US commonly runs about $1,000 to $2,500 a month. Our plans start at $1,500 a month for one location and $3,500 a month for several cities. Compare plans by the deliverables included each month."
      },
      {
        q: "How long does small business SEO take to work?",
        a: "Quick wins can appear in the first weeks, but meaningful growth in rankings and calls usually takes three to six months."
      },
      {
        q: "Can I do SEO for my small business myself?",
        a: "You can handle basics such as your Google Business Profile, reviews and clear service pages. Technical fixes, content strategy and link building are where an SEO company saves time."
      },
      {
        q: "What is the difference between SEO and local SEO?",
        a: "SEO covers all organic search rankings. Local SEO focuses on location-based searches and Google Maps, which matter most for businesses that serve a specific area."
      }
    ],
    related: ["local-seo", "seo-packages", "google-business-profile-seo"],
    localProof: [
      { title: "Calls and form leads from search", body: "Every call and form submission from Google, tracked to the page or profile that brought it, so you know what your budget buys." },
      { title: "Your local map pack position", body: "Where you show in Google Maps for your main service in your town, checked across a grid of points, not just at your address." },
      { title: "Pages that reached page one", body: "Which of your service and city pages rank in the top 10 for the searches that matter to a small business your size." },
      { title: "Cost per lead from SEO", body: "Your monthly fee divided by the leads SEO brought in, so you can compare it with ads and directories." },
    ],
    costNote: {
      heading: "How much does SEO cost for a small business?",
      body: "Small business SEO is usually a monthly retainer. The price depends on how competitive your industry is, how many locations you serve and how much content is needed. Ask for a clear list of monthly deliverables, not just a price. Our [affordable SEO services](/pricing) start at $1,500 a month, and most single-location businesses begin with [local SEO services](/services/local-seo) and [Google Business Profile optimization](/services/google-business-profile-seo)."
    },
    serviceAreaCopy: "Most small businesses serve more than one town. We build a page for each main service and each key area, with unique content, so you can rank in every place you work, not only next to your office. See how this works for [contractors](/industries/contractor-seo), [plumbers](/industries/plumber-seo) and [law firms](/industries/law-firm-seo).",
    timelineCopy: "Month one is the audit and quick fixes. Months two and three focus on pages, your Google Business Profile and citations. From month four, rankings and calls usually start to climb, and we expand content and links around what is working.",
  },
  {
    slug: "enterprise-seo",
    name: "Enterprise SEO",
    title: "Enterprise SEO Agency for Large Websites",
    metaDescription:
      "Enterprise SEO for large sites: governance, page templates, dev tickets, hreflang for international sites, and reporting that leadership can understand.",
    primaryKeyword: "enterprise seo agency",
    secondaryKeywords: [
      "enterprise seo",
      "enterprise seo services",
      "international seo",
      "hreflang implementation",
      "seo for large websites",
    ],
    h1: "Enterprise SEO for Large, Complex Sites",
    intro:
      "Large sites have more pages, more teams, and more ways for SEO to break. We bring the process, documentation, and reporting that make SEO work at that scale.",
    color: "lime",
    whatItIs: [
      "Enterprise SEO deals with sites that have thousands or millions of pages, many stakeholders, and long release cycles. Changes usually happen at the template level, so one fix can improve thousands of pages. One mistake can also hurt thousands. The work depends on clear requirements, careful testing, and good relationships with product and engineering teams.",
      "Governance is a large part of it. Teams need rules for URL changes, redirects, content publishing, and new page types. International sites need correct hreflang and a clear plan for country and language versions. Leadership needs reporting that ties organic search to revenue and pipeline. We help with all of these and fit into your existing workflows and tools.",
    ],
    whoFor: [
      "Large brands with complex sites and several web teams",
      "International companies with country or language sites",
      "Marketplaces, publishers, and large e-commerce catalogs",
      "In-house SEO leads who need senior support and extra hands",
    ],
    deliverables: [
      {
        title: "Template-level audits",
        body: "Reviews of each page template for crawlability, content, internal links, and structured data.",
      },
      {
        title: "Developer tickets",
        body: "Clear, prioritized tickets with acceptance criteria that fit your sprint process and tools.",
      },
      {
        title: "SEO governance",
        body: "Documented standards and release checklists so new launches don't break search visibility.",
      },
      {
        title: "International SEO and hreflang",
        body: "Setup and validation of hreflang, URL structure, and localization for each market.",
      },
      {
        title: "Stakeholder enablement",
        body: "Training and playbooks for content, product, and engineering teams.",
      },
      {
        title: "Executive reporting",
        body: "Dashboards and summaries that connect organic search to revenue, pipeline, and priorities.",
      },
    ],
    process: [
      {
        title: "Assess",
        body: "We audit templates, logs, and data, and meet the teams who own each part of the site.",
      },
      {
        title: "Plan and align",
        body: "We build a roadmap with estimated impact and effort and agree on owners with stakeholders.",
      },
      {
        title: "Deliver through teams",
        body: "We write tickets, review releases, and support content and engineering work.",
      },
      {
        title: "Report and govern",
        body: "We report to leadership and keep standards in place as the site changes.",
      },
    ],
    metrics: [
      "Organic revenue or pipeline by section",
      "Non-branded organic clicks by market",
      "Indexation health by template",
      "SEO tickets shipped and their measured impact",
    ],
    faqs: [
      {
        q: "What makes enterprise SEO different?",
        a: "Scale and process. Changes happen across templates, many teams are involved, and releases follow formal cycles. Good documentation and stakeholder buy-in matter as much as tactics.",
      },
      {
        q: "Do you work with our in-house SEO team?",
        a: "Yes. We often support in-house leads with extra capacity, specialist skills, or an outside view for leadership.",
      },
      {
        q: "Can you help with international SEO?",
        a: "Yes. We plan URL structures, set up and validate hreflang, and help localize content for each market.",
      },
      {
        q: "How do you report to leadership?",
        a: "We connect organic search data to the business metrics leaders care about, such as revenue and pipeline. Reports are short and focus on decisions.",
      },
      {
        q: "How is enterprise SEO priced?",
        a: "Enterprise work is quoted as a custom Scale plan based on site size, markets, and the scope of support.",
      },
    ],
    related: ["technical-seo", "multi-location-seo", "seo-consultant"],
  },
  {
    slug: "link-building",
    name: "Link Building",
    title: "Link Building & Digital PR Services | Best SEO Company",
    metaDescription:
      "White-hat link building and digital PR from a US SEO company. We earn relevant backlinks through content and outreach and never use PBNs or paid links.",
    primaryKeyword: "best seo company for backlinking",
    secondaryKeywords: [
      "link building services",
      "white hat link building",
      "digital pr services",
      "backlink building service",
      "seo backlinks",
    ],
    h1: "White-Hat Link Building and Digital PR",
    intro:
      "Links from trusted, relevant sites still help pages rank. We earn them the slow, safe way, with content worth citing and outreach to real editors.",
    color: "lav",
    whatItIs: [
      "Link building is the work of getting other websites to link to yours. Google uses links to discover pages and as one signal of trust. A good link comes from a real site in a related field, sits inside relevant content, and sends real readers your way. A link from a local newspaper or industry publication is worth far more than many links from low-quality sites.",
      "Google's spam policies forbid link schemes. That includes buying links that pass ranking credit, private blog networks (PBNs), excessive link swaps, and automated link programs. These can lead to manual actions or to Google ignoring the links. We only use white-hat methods: digital PR, useful resources, expert commentary, and partnerships.",
    ],
    whoFor: [
      "Sites with strong content but few links pointing to it",
      "Brands in competitive markets where links make a difference",
      "Companies burned by cheap link packages in the past",
      "Businesses with data, expertise, or stories worth sharing",
    ],
    deliverables: [
      {
        title: "Backlink audit",
        body: "A review of your current links, your competitors' links, and any risky patterns.",
      },
      {
        title: "Digital PR campaigns",
        body: "Newsworthy stories, data, and angles pitched to journalists and editors.",
      },
      {
        title: "Linkable assets",
        body: "Guides, tools, and original research that sites in your field want to reference.",
      },
      {
        title: "Expert commentary",
        body: "Quotes from your team placed in relevant articles through reporter requests and outreach.",
      },
      {
        title: "Local and partner links",
        body: "Links from suppliers, associations, sponsorships, and community organizations.",
      },
      {
        title: "Link report",
        body: "Every link earned, listed monthly with the page, site, and context.",
      },
    ],
    process: [
      {
        title: "Audit and targets",
        body: "We review your link profile and pick the pages that need links most.",
      },
      {
        title: "Create assets",
        body: "We build or improve content that gives people a reason to link.",
      },
      {
        title: "Outreach",
        body: "We pitch real editors and site owners with personal, relevant messages.",
      },
      {
        title: "Report and repeat",
        body: "We share every earned link and refine angles based on what lands.",
      },
    ],
    metrics: [
      "New referring domains earned",
      "Relevance and quality of linking sites",
      "Rankings of the pages we build links to",
      "Referral traffic from earned links",
    ],
    faqs: [
      {
        q: "What makes a good backlink?",
        a: "A good link comes from a real, relevant site with its own audience. It appears naturally within content and makes sense for readers. Relevance and trust matter more than raw metrics.",
      },
      {
        q: "Why shouldn't I buy links or use PBNs?",
        a: "Google's spam policies treat paid links that pass ranking credit and private blog networks as link schemes. Sites using them risk manual actions, and Google may simply ignore the links. Either way the money is wasted.",
      },
      {
        q: "How many links will I get each month?",
        a: "We don't sell links by the count. Earned links depend on the story, asset, and market. We report every link we earn so you can judge the quality yourself.",
      },
      {
        q: "What is digital PR?",
        a: "Digital PR uses stories, data, and expert insight to earn coverage and links from news and industry sites. It builds links and brand mentions at the same time.",
      },
      {
        q: "Should I disavow bad links?",
        a: "Usually not. Google ignores most spammy links on its own. A disavow file mainly makes sense if you have a manual action or know of a past paid link scheme.",
      },
    ],
    related: ["generative-engine-optimization", "google-seo", "ecommerce-seo", "white-label-seo"],
  },
  {
    slug: "shopify-seo",
    name: "Shopify SEO",
    title: "Shopify SEO Services for Shopify Stores",
    metaDescription:
      "Shopify SEO services that fix duplicate collection URLs, app bloat, slow themes, and product schema, plus Shopify Markets setup for international stores.",
    primaryKeyword: "shopify seo",
    secondaryKeywords: [
      "shopify seo services",
      "shopify seo expert",
      "shopify seo agency",
      "shopify collection seo",
      "shopify speed optimization",
    ],
    h1: "Shopify SEO for Stores That Want to Grow",
    intro:
      "Shopify makes selling easy, but its defaults leave SEO gaps. We fix the platform quirks and build collection and product pages that can rank.",
    color: "pink",
    whatItIs: [
      "Shopify uses a fixed URL structure. Collections live under /collections/ and products live under /products/. When a product is viewed inside a collection, Shopify can also link to it at a path like /collections/shoes/products/runner. That creates duplicate URLs. Shopify adds canonical tags pointing to the main product URL, but many themes still link internally to the collection path. We fix the theme so internal links point to the canonical version.",
      "Other common issues come from apps and themes. Each app can add scripts that slow pages down, and some leave code behind after you uninstall them. Heavy themes hurt Core Web Vitals. Product structured data may be missing or incomplete. Stores selling abroad need Shopify Markets set up with the right domains or subfolders and hreflang. We handle all of this along with collection and product content.",
    ],
    whoFor: [
      "Shopify and Shopify Plus stores of any size",
      "Brands moving to Shopify from another platform",
      "Stores with slow pages from too many apps",
      "Merchants expanding to new countries with Shopify Markets",
    ],
    deliverables: [
      {
        title: "Shopify technical audit",
        body: "Review of duplicate URLs, canonical tags, tag pages, pagination, and robots.txt.liquid settings.",
      },
      {
        title: "Theme internal link fix",
        body: "Theme edits so product links point to /products/ URLs instead of collection-nested paths.",
      },
      {
        title: "App and speed cleanup",
        body: "We review installed apps, remove leftover code, and speed up key templates.",
      },
      {
        title: "Product and collection content",
        body: "Unique collection intros, product descriptions, and meta data written for shoppers.",
      },
      {
        title: "Structured data",
        body: "Product, Offer, Breadcrumb, and Organization schema checked and fixed in the theme.",
      },
      {
        title: "Shopify Markets setup",
        body: "Domain or subfolder choices, hreflang checks, and localized content for international markets.",
      },
    ],
    process: [
      {
        title: "Audit the store",
        body: "We crawl the store, review the theme and apps, and check Search Console data.",
      },
      {
        title: "Fix the platform issues",
        body: "We correct internal links, schema, speed problems, and index settings.",
      },
      {
        title: "Improve pages",
        body: "We optimize collections and top products based on search demand and revenue.",
      },
      {
        title: "Grow",
        body: "We expand into new collections, content, and links and report monthly.",
      },
    ],
    metrics: [
      "Organic revenue and orders in GA4 or Shopify analytics",
      "Organic clicks to collection and product pages",
      "Core Web Vitals on product and collection templates",
      "Indexed pages versus intended pages",
    ],
    faqs: [
      {
        q: "Is Shopify good for SEO?",
        a: "Shopify handles many basics well, such as sitemaps, canonical tags, and mobile themes. It also has quirks, like fixed URL prefixes and duplicate collection-product paths. With the right fixes, Shopify stores can rank well.",
      },
      {
        q: "Can I remove /collections/ or /products/ from Shopify URLs?",
        a: "No. Shopify requires these prefixes. They don't stop pages from ranking, so the focus should be on content, internal links, and clean canonical URLs.",
      },
      {
        q: "Do Shopify apps slow down my store?",
        a: "Many apps load extra scripts on every page. Some leave code behind after removal. Reviewing apps and cleaning up the theme often speeds up a store.",
      },
      {
        q: "How should I set up Shopify Markets for SEO?",
        a: "Choose country domains or subfolders, make sure hreflang is output correctly, and localize content and pricing. Avoid automatic redirects based on IP that block search engines from seeing other versions.",
      },
      {
        q: "Which plan fits a Shopify store?",
        a: "Smaller stores may fit Growth. Larger catalogs, Shopify Plus stores, and international setups usually need a custom Scale plan.",
      },
    ],
    related: ["ecommerce-seo", "technical-seo", "link-building"],
  },
];
