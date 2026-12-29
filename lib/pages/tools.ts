import type { ToolPage } from "./types";

export const tools: ToolPage[] = [
  {
    slug: "free-seo-tools",
    name: "Free SEO Tools",
    title: "Free SEO Tools: Audit, Backlinks, Traffic & Ranks",
    metaDescription:
      "Free SEO tools from a US SEO company: an instant SEO audit tool, plus free backlink, website traffic, and keyword ranking reports emailed by our team.",
    primaryKeyword: "free seo tools",
    secondaryKeywords: [
      "free seo checker",
      "seo tools online",
      "free website seo tools",
      "free seo analysis tools",
      "seo toolkit",
    ],
    h1: "Free SEO Tools for US Businesses",
    intro:
      "Six free tools to check how your site is doing in search. The SEO Audit Tool, SEO ROI Calculator and SERP Snippet Preview Tool run right in your browser. The Backlink Checker, Website Traffic Checker and free SEO ranking tool are reports our team runs and emails to you.",
    color: "lav",
    mode: "live",
    howItWorks: [
      {
        title: "Pick a tool",
        body: "Choose the instant audit for a quick page check, or request a backlink, traffic, or ranking report.",
      },
      {
        title: "Enter your site",
        body: "Paste a URL for the audit. For reports, add your domain, any keywords or competitors, and your email.",
      },
      {
        title: "Get your results",
        body: "Audit results appear on screen right away. For reports, our team runs them with professional data sources and emails your report.",
      },
    ],
    whatYouGet: [
      {
        title: "Instant SEO audit",
        body: "A live check of one page's technical and on-page basics, from status codes and HTTPS to titles, headings, and structured data.",
      },
      {
        title: "Backlink report",
        body: "Your referring domains, anchor text, most-linked pages, new and lost links, and a review for risky link patterns.",
      },
      {
        title: "Traffic estimate",
        body: "Estimated organic traffic, top ranking keywords and pages, and a comparison with competitors you name.",
      },
      {
        title: "Ranking report",
        body: "Google US positions for your keywords, nationally or for a city, plus map pack positions and SERP features.",
      },
      {
        title: "Plain-English notes",
        body: "Each result explains what it means and why it matters, so you can act on it without SEO jargon.",
      },
      {
        title: "No account needed",
        body: "The tools are free to use. You don't need to sign up or install anything.",
      },
    ],
    explainer: [
      {
        heading: "Which tool should you start with?",
        paragraphs: [
          "Start with the SEO Audit Tool if you want a quick look at a page's health. It catches common problems like missing titles, noindex tags, and missing structured data. To see where you rank for a keyword, use our [free SEO ranking tool](/tools/seo-rank-checker). To check whether SEO would pay for itself, try the [SEO ROI calculator](/tools/seo-roi-calculator), and to test titles and descriptions before publishing, use the [SERP snippet preview tool](/tools/serp-snippet-preview).",
          "Use the backlink, traffic, and rank reports when you want a wider view. They show who links to you, how much search traffic you may get, and where your keywords rank on Google.",
        ],
      },
      {
        heading: "What free tools can and can't tell you",
        paragraphs: [
          "Free tools are a good first check. They don't replace a full audit of every page, and third-party traffic data is always an estimate. For your own site, Google Search Console and GA4 are the source of truth.",
          "Not sure which paid tool is worth it? Our guide to the [best SEO tool](/guides/best-seo-tools) for each job compares 12 free and paid options, from Search Console to Semrush and Ahrefs.",
          "If you want a deeper review, request our free 40-point audit. A person on our team looks at your whole site, your local presence, and your links.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are these SEO tools really free?",
        a: "Yes. The audit tool and the three reports are free. We may follow up by email about our services, and you can opt out at any time.",
      },
      {
        q: "Why do some tools email a report?",
        a: "Backlink, traffic, and ranking data come from professional data sources that we run on your behalf. Our team prepares the report and emails it to you.",
      },
      {
        q: "Does the audit tool check my whole site?",
        a: "No. It checks one URL at a time, plus whether your site has a robots.txt file and an XML sitemap. Run it on your key pages one by one.",
      },
      {
        q: "Can these tools tell me why my rankings dropped?",
        a: "They can point to clues, like a noindex tag, lost links, or lower estimated traffic. Finding the real cause usually needs your Search Console data and a closer review.",
      },
      { q: "Are these SEO tools really free?", a: "Yes. All four tools are free and need no sign-up. The audit tool runs instantly; the other three send a report to the email you enter." },
    ],
    related: ["seo-audit-tool", "backlink-checker", "services/technical-seo"],
    answer: { q: "What free SEO tools does Best SEO Company offer?", a: "We offer four free SEO tools: an SEO audit tool that checks any page instantly in your browser, and a backlink checker, website traffic checker and keyword rank checker that send a report by email. None of them needs an account, and you can use them on your own site or a competitor's." },
  },
  {
    slug: "seo-audit-tool",
    name: "Free SEO Audit Tool",
    title: "Free SEO Audit Tool and On-Page SEO Checker",
    metaDescription:
      "Free SEO audit tool and on-page SEO checker. Check any page in seconds: titles, meta tags, headings, canonical, schema, alt text and more. No sign-up.",
    primaryKeyword: "free seo audit tool",
    secondaryKeywords: [
      "seo audit tool",
      "website seo checker",
      "free seo checker",
      "on page seo checker",
      "seo analyzer",
    ],
    h1: "Free SEO Audit Tool",
    intro:
      "Enter a URL and get an instant check of that page's technical and on-page SEO basics. The tool runs live through our API and shows results on screen in seconds.",
    color: "pink",
    mode: "live",
    howItWorks: [
      {
        title: "Enter a URL",
        body: "Paste the full address of the page you want to check, such as your homepage or a key service page.",
      },
      {
        title: "We fetch the page",
        body: "Our API requests the page like a browser would, follows any redirects, and reads the HTML that comes back.",
      },
      {
        title: "Review the checks",
        body: "Each check shows a pass, warning, or issue with a short note on what it means and how to fix it.",
      },
    ],
    whatYouGet: [
      {
        title: "Status, redirects, HTTPS, and speed",
        body: "We record the HTTP status code, any redirect chain, whether the page uses HTTPS, the response time, and the page size. A page that errors, redirects in loops, or loads slowly is harder for people and search engines to use.",
      },
      {
        title: "Title tag and meta description",
        body: "We check that both exist and flag lengths that are likely to be cut off in search results. These tags shape how your page looks on Google and whether people click.",
      },
      {
        title: "Headings and content",
        body: "We count H1 tags, show the heading structure, and count words on the page. One clear H1 and logical subheadings help readers and search engines follow the topic.",
      },
      {
        title: "Indexing signals",
        body: "We read the canonical tag, meta robots, and any noindex directive, and check for robots.txt and sitemap.xml on the site. A wrong canonical or a stray noindex can keep a page out of Google entirely.",
      },
      {
        title: "Mobile, language, and social tags",
        body: "We check the viewport tag, the html lang attribute, and Open Graph tags. These affect mobile display, language targeting, and how links look when shared on social platforms.",
      },
      {
        title: "Structured data, images, and links",
        body: "We list the JSON-LD schema types found, measure image alt text coverage, and count internal and external links. Schema can make pages eligible for rich results, alt text helps accessibility, and internal links help Google find your pages.",
      },
    ],
    explainer: [
      {
        heading: "What this audit covers",
        paragraphs: [
          "The tool checks one page's technical and on-page basics. It looks at what's in the HTML and how the server responds. It also checks whether your site has a robots.txt file and an XML sitemap.",
          "It does not check backlinks, rankings, or traffic. It does not crawl your whole site or run a full JavaScript render. For links, traffic, and rankings, use our free report tools.",
        ],
      },
      {
        heading: "How to use the results",
        paragraphs: [
          "Fix issues first, then warnings. A noindex tag or error status on an important page should be fixed right away. A slightly long title is a smaller task.",
          "Run the tool on each of your most important pages. Different templates often have different problems, so checking your homepage alone can miss issues on service or product pages.",
        ],
      },
      {
        heading: "When you need more than a single-page check",
        paragraphs: [
          "Sites with many pages, indexing gaps, or recent traffic drops need a full technical review. Our free 40-point audit covers your whole site, local presence, and links, reviewed by a person on our team.",
          "If you plan to run the checks yourself, a site crawler does the whole-site part. See how the crawler and audit tools compare in our [best SEO tool comparison](/guides/best-seo-tools).",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the SEO audit tool free?",
        a: "Yes. You can run it on any public URL without signing up.",
      },
      {
        q: "Does it audit my whole website?",
        a: "No. It checks one URL per run, plus robots.txt and sitemap.xml at the site level. Run it on each key page to cover your main templates.",
      },
      {
        q: "Why does my page fail even though it looks fine?",
        a: "Many SEO issues live in the code. A missing canonical, a noindex tag, or empty alt text won't show up visually but still affects search.",
      },
      {
        q: "Does a perfect score mean I'll rank?",
        a: "No. These checks cover basics that help Google read your page. Rankings also depend on content quality, links, competition, and many other factors.",
      },
      { q: "How do I check a page's on-page SEO for free?", a: "Paste the page URL into the tool above and run it. It checks the title, meta description, headings, canonical tag, indexing signals, schema, image alt text and links on that page, and shows what passes and what to fix first. It is free and needs no sign-up." },
      { q: "Is the SEO audit tool the same as the free 40-point audit?", a: "No. The tool checks one page instantly. The free 40-point audit is a full review of your site, Google Business Profile, links and competitors by a strategist, sent within 48 hours." },
    ],
    related: ["backlink-checker", "seo-rank-checker", "services/technical-seo"],
    answer: { q: "What does the free SEO audit tool check?", a: "The free SEO audit tool checks a single page in seconds: title tag, meta description, headings, canonical tag, indexing signals, structured data, image alt text, mobile settings and other on-page basics. Enter any URL to see what passes, what fails and what to fix first. It runs instantly, with no sign-up." },
  },
  {
    slug: "backlink-checker",
    name: "Free Backlink Checker",
    title: "Free Backlink Checker: Get a Backlink Report",
    metaDescription:
      "Free backlink checker: enter your domain and email and our team sends a report on referring domains, anchor text, top linked pages, and new and lost links.",
    primaryKeyword: "free backlink checker",
    secondaryKeywords: [
      "backlink checker",
      "check backlinks",
      "backlink report",
      "referring domains checker",
      "backlink analysis",
    ],
    h1: "Free Backlink Checker",
    intro:
      "Find out who links to your website. Enter your domain and email, and our team emails your report with referring domains, anchor text, top linked pages, and a review of risky patterns.",
    color: "taupe",
    mode: "report",
    howItWorks: [
      {
        title: "Enter your domain",
        body: "Add the domain you want to check and, if you like, a competitor to compare against.",
      },
      {
        title: "Add your email",
        body: "Tell us where to send the report. We use professional backlink data sources to build it.",
      },
      {
        title: "Get your report",
        body: "Our team reviews the data, adds notes, and emails your report.",
      },
    ],
    whatYouGet: [
      {
        title: "Referring domains",
        body: "The number of unique sites linking to you and a list of the strongest ones. Many links from one site count less than links from many relevant sites.",
      },
      {
        title: "Anchor text",
        body: "The clickable words used in links to your site. A natural profile has mostly brand names and URLs, with some descriptive phrases.",
      },
      {
        title: "Top linked pages",
        body: "Which of your pages attract the most links. This shows what content earns attention and where to add internal links.",
      },
      {
        title: "New and lost links",
        body: "Links gained and lost over recent months, so you can spot wins and find links worth recovering.",
      },
      {
        title: "Toxic-pattern review",
        body: "A look for patterns that suggest link schemes, such as obvious link networks or exact-match anchor spam.",
      },
      {
        title: "Next steps",
        body: "Short notes from our team on what the profile shows and what to focus on.",
      },
    ],
    explainer: [
      {
        heading: "What are backlinks?",
        paragraphs: [
          "A backlink is a link from another website to yours. Google uses links to discover pages and as one signal of how trusted a page is.",
          "Quality matters more than quantity. A link from a relevant news site, industry group, or local organization usually counts for more than many links from unrelated or low-quality sites.",
        ],
      },
      {
        heading: "How to read your backlink report",
        paragraphs: [
          "Start with referring domains, since unique linking sites tell you more than total links. Then look at which pages earn links and whether the anchor text looks natural.",
          "Check new and lost links for anything important. If a valuable link disappeared because a page moved, a redirect or a quick email to the site owner may recover it.",
          "Keep in mind that every backlink tool sees only part of the web. Counts differ between tools, and none show every link Google knows about. Search Console's Links report shows a sample from Google's own data.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the backlink checker free?",
        a: "Yes. Enter your domain and email, and our team emails your report at no cost.",
      },
      {
        q: "Why do backlink counts differ between tools?",
        a: "Each tool runs its own crawler and sees a different part of the web. Use any one tool to spot trends and compare sites. Don't treat its count as exact.",
      },
      {
        q: "Should I disavow toxic links?",
        a: "Usually not. Google ignores most spammy links on its own. Disavowing makes sense mainly if you have a manual action or know about past paid links.",
      },
      {
        q: "How do I get more good backlinks?",
        a: "Create content others want to cite, share original data, and build real relationships in your industry and community. Our link building service uses these white-hat methods.",
      },
      { q: "Why do backlinks matter for SEO?", a: "Links from trusted, relevant sites are one of the signals search engines use to judge authority. A few strong links usually do more than many weak ones, and spam links can hold a site back." },
    ],
    related: ["seo-audit-tool", "website-traffic-checker", "services/link-building"],
    answer: { q: "What does the free backlink checker show?", a: "The free backlink checker sends a report on the sites linking to a domain: the main referring domains, the pages they link to and signs of low-quality or spam links. Use it on your own site to spot risks or on a competitor to find link opportunities. The report is sent by email." },
  },
  {
    slug: "website-traffic-checker",
    name: "Website Traffic Checker",
    title: "Website Traffic Checker: Check Any Website's Traffic Free",
    metaDescription:
      "Free website traffic checker: get a website traffic report with estimated organic traffic, top keywords and pages, and a competitor comparison by our team.",
    primaryKeyword: "website traffic checker",
    secondaryKeywords: [
      "seo traffic checker",
      "check website traffic",
      "organic traffic checker",
      "competitor traffic checker",
      "website traffic estimator",
    ],
    h1: "Website Traffic Checker",
    intro:
      "See how much organic search traffic a site may get and where it comes from. Enter a domain, add competitors if you like, and our team emails your report.",
    color: "lime",
    mode: "report",
    howItWorks: [
      {
        title: "Enter a domain",
        body: "Add your site or any site you want to check, plus up to a few competitors.",
      },
      {
        title: "Add your email",
        body: "We run the domains through professional SEO data sources that model search traffic.",
      },
      {
        title: "Get your report",
        body: "Our team checks the data, adds context, and emails your report.",
      },
    ],
    whatYouGet: [
      {
        title: "Estimated organic traffic",
        body: "A modeled estimate of monthly visits from Google organic search, with the trend over time.",
      },
      {
        title: "Top ranking keywords",
        body: "The searches the site likely ranks for, with positions and estimated search volume.",
      },
      {
        title: "Top pages",
        body: "The pages estimated to bring in the most organic visits, so you can see what content works.",
      },
      {
        title: "Competitor comparison",
        body: "Side-by-side estimates for your site and the competitors you list.",
      },
      {
        title: "Keyword gaps",
        body: "Searches where competitors appear and your site does not.",
      },
      {
        title: "Context notes",
        body: "Notes from our team on what the estimates suggest and their limits.",
      },
    ],
    explainer: [
      {
        heading: "How traffic checkers estimate traffic",
        paragraphs: [
          "Third-party tools can't see another site's analytics. They estimate traffic by tracking where a site ranks, how many people search each term, and how often people click each position.",
          "This makes the numbers estimates. They can be far off for any single site, especially for small sites, local businesses, and brand searches. They are most useful for comparing sites and spotting trends.",
        ],
      },
      {
        heading: "Your own data is the source of truth",
        paragraphs: [
          "For your own site, use Google Search Console and Google Analytics 4. Search Console shows real clicks and impressions from Google. GA4 shows real visits and conversions.",
          "Use our traffic report to size up competitors and find keyword ideas. Use your own data to measure your results.",
          "For ongoing competitor traffic estimates, you need a paid platform such as Semrush or Ahrefs. We compare them in our guide to the [best SEO tools](/guides/best-seo-tools).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is in a website traffic report?",
        a: "Your website traffic report shows the estimated monthly organic visits from Google with the trend over time, the top ranking keywords with positions and search volume, the pages that bring in the most visits, a side-by-side comparison with the competitors you list, keyword gaps and notes from our team on what the estimates suggest.",
      },
      {
        q: "Can I check traffic for several websites at once?",
        a: "Yes. Add your own site plus up to a few competitors in one request. The report shows estimated organic traffic for each site side by side, with their top keywords and pages.",
      },
      {
        q: "How accurate is a website traffic checker?",
        a: "It gives estimates based on rankings and search volumes. The numbers can differ a lot from real traffic. Use them for comparisons and trends, and rely on Search Console and GA4 for your own site.",
      },
      {
        q: "Is an SEO traffic checker different from a website traffic checker?",
        a: "People use both terms. Our report focuses on organic search traffic from Google, which is what most SEO traffic checkers measure.",
      },
      {
        q: "Can I check a competitor's traffic?",
        a: "Yes. Add competitor domains and the report compares estimates side by side.",
      },
      {
        q: "Why is my estimated traffic different from GA4?",
        a: "Estimates miss many long-tail and local searches and can't see other channels. GA4 measures actual visits, so trust GA4 for your own site.",
      },
      { q: "Is website traffic data accurate for other sites?", a: "For sites you don't own, traffic tools give estimates based on keyword rankings and search volumes. They are useful for comparing competitors, but only Google Search Console and Analytics show a site's exact numbers." },
    ],
    related: ["seo-rank-checker", "backlink-checker", "services/google-seo"],
    answer: { q: "How does the website traffic checker work?", a: "Enter any website and the traffic checker sends a report that estimates its organic search traffic, the keywords it ranks for and its top pages. Figures for sites you don't own are estimates from third-party data, so use them to compare competitors, and use Google Search Console for your own exact numbers." },
  },
  {
    slug: "seo-rank-checker",
    name: "Free SEO Rank Checker",
    title: "Free SEO Ranking Checker: Check Your Website Rank on Google",
    metaDescription:
      "Free SEO ranking tool: check keyword positions in Google US, nationally or by city, plus map pack positions and SERP features. Our team emails your report.",
    primaryKeyword: "free seo ranking tool",
    secondaryKeywords: [
      "seo rank checker",
      "keyword rank checker",
      "google rank checker",
      "check keyword ranking",
      "local rank checker",
    ],
    h1: "Free SEO Ranking Tool",
    intro:
      "Find out where your site ranks on Google for the keywords that matter to you. Choose national US results or a specific city, and our team emails your report.",
    color: "lav",
    mode: "report",
    howItWorks: [
      {
        title: "Add your keywords",
        body: "Enter your domain and the keywords you want to track.",
      },
      {
        title: "Pick a location",
        body: "Choose Google US nationally or a city, and add your email.",
      },
      {
        title: "Get your report",
        body: "We check rankings from that location with professional data sources, and our team emails your report.",
      },
    ],
    whatYouGet: [
      {
        title: "Organic positions",
        body: "Where your site ranks for each keyword in Google US results, and which page ranks.",
      },
      {
        title: "City-level results",
        body: "Rankings checked from the city you choose, since local results change by location.",
      },
      {
        title: "Map pack positions",
        body: "Whether your business appears in the local map pack for each keyword, and where.",
      },
      {
        title: "SERP features",
        body: "Which features appear, such as AI Overviews, featured snippets, People Also Ask, and videos.",
      },
      {
        title: "Competing domains",
        body: "The sites that rank above you for your keywords.",
      },
      {
        title: "Quick wins",
        body: "Keywords where you rank just off page one and could move up with focused work.",
      },
    ],
    explainer: [
      {
        heading: "Why rankings look different for different people",
        paragraphs: [
          "Google results change based on the searcher's location, device, language, and past activity. Two people searching the same term in different cities can see very different results, especially for local searches.",
          "That is why searching your own keywords on your phone is not a reliable check. A rank checker uses a neutral search from a set location to give a consistent view.",
        ],
      },
      {
        heading: "How to read your ranking report",
        paragraphs: [
          "Look at the ranking page for each keyword. If the wrong page ranks, Google may be confused about which page covers the topic.",
          "Check SERP features too. A keyword where you rank third below an AI Overview and a map pack may get fewer clicks than the position suggests. For your own average positions over time, Search Console's Performance report uses Google's data.",
          "To track rankings every day, use a dedicated rank tracker. Our [best SEO tool guide](/guides/best-seo-tools) compares the rank tracking options in each paid suite and what each one is best for.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my ranking different when I search myself?",
        a: "Your results are shaped by your location, device, and search history. Our report checks from a set location without personal history, which gives a more consistent view.",
      },
      {
        q: "Can I check rankings for a specific city?",
        a: "Yes. Choose a city and we check results as a searcher there would see them. This matters most for local businesses.",
      },
      {
        q: "What is the map pack?",
        a: "The map pack is the block of local businesses shown with a map for searches with local intent. It is ranked separately from the regular organic results.",
      },
      {
        q: "How is this different from Search Console's average position?",
        a: "Search Console averages your position across all the searches where you appeared. A rank checker shows the position for one keyword in one location at one point in time. Both are useful.",
      },
      { q: "Why do my rankings look different when I search myself?", a: "Google personalizes results by location, device and search history. A rank checker uses a neutral, location-set search, so its positions are more consistent than checking by hand." },
    ],
    related: ["website-traffic-checker", "seo-audit-tool", "services/local-seo"],
    answer: { q: "How do I check where my site ranks on Google?", a: "Enter your website and the keywords you care about, and the free rank checker sends a report on where your pages rank in Google for each one. For ongoing tracking of your own site, Google Search Console shows average position for every query you appear for." },
  },
  {
    slug: "seo-roi-calculator",
    name: "SEO ROI Calculator",
    title: "SEO ROI Calculator: Is SEO Worth It for You?",
    metaDescription:
      "Free SEO ROI calculator. Enter your traffic, conversion rate, close rate and customer value to see leads, revenue, ROI and your break-even point.",
    primaryKeyword: "seo roi calculator",
    secondaryKeywords: ["seo return on investment calculator", "calculate seo roi", "is seo worth it"],
    h1: "SEO ROI Calculator",
    intro:
      "Work out whether SEO pays for itself with your own numbers. Enter your monthly organic visits, conversion rate, close rate, customer value, margin and SEO cost. The calculator shows leads, customers, revenue, ROI and how many customers you need to break even.",
    color: "lime",
    mode: "calc",
    widget: "roi",
    updated: "2026-11-30",
    answer: {
      q: "How do you calculate SEO ROI?",
      a: "SEO ROI is gross profit from organic customers, minus what you spend on SEO, divided by what you spend on SEO. Multiply monthly organic visits by your conversion rate and close rate to get customers, multiply by average revenue and margin to get gross profit, then compare that with your monthly SEO cost.",
    },
    howItWorks: [
      { title: "Enter your traffic and rates", body: "Use monthly organic visits from Google Analytics, your visit to lead conversion rate and the share of leads you turn into customers." },
      { title: "Add your customer value and cost", body: "Enter average revenue per customer, your gross margin and what you pay for SEO each month." },
      { title: "Read your ROI", body: "The calculator updates as you type: leads, customers, revenue, gross profit, ROI and the number of customers needed to cover the SEO cost." },
    ],
    whatYouGet: [
      { title: "Leads per month", body: "Organic visits multiplied by your conversion rate. This is the number of calls, forms or bookings SEO brings in." },
      { title: "New customers", body: "Leads multiplied by your close rate, so you see paying customers rather than inquiries." },
      { title: "Monthly revenue", body: "New customers multiplied by average revenue per customer." },
      { title: "Gross profit", body: "Revenue after your cost of delivering the work, using your gross margin." },
      { title: "ROI percentage", body: "Gross profit minus SEO cost, divided by SEO cost. Above 0% means SEO more than pays for itself that month." },
      { title: "Break-even customers", body: "How many new customers a month cover the SEO cost. Often the most useful number for a small business owner." },
    ],
    explainer: [
      {
        heading: "The SEO ROI formula",
        paragraphs: [
          "Customers = monthly organic visits x conversion rate x close rate. Gross profit = customers x average revenue per customer x gross margin. ROI = (gross profit - SEO cost) / SEO cost x 100.",
          "Use gross profit, not revenue. A $1,000 job with a 50% margin earns $500 toward the cost of SEO, not $1,000.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "These are example inputs, not a forecast. A business gets 1,000 organic visits a month, converts 3% into leads (30 leads) and closes 25% of them (7.5 customers). At $1,000 average revenue that is $7,500 in revenue, and at a 50% margin, $3,750 in gross profit.",
          "With SEO at $1,500 a month, profit after the SEO cost is $2,250 and ROI is 150%. The break-even point is 3 customers a month. Our own plans start at $1,500 a month, which is why that is the default cost. See [our pricing](/pricing).",
        ],
      },
      {
        heading: "How to improve your SEO ROI",
        paragraphs: [
          "Raise traffic by ranking more service and location pages for searches with buyer intent. Raise conversion with a clear call to action, a phone number at the top on mobile and fast pages. Raise close rate by answering price, timeline and trust questions on the page before the call.",
          "SEO takes time, so judge ROI over 6 to 12 months, not the first month. Track calls and forms by landing page in Google Analytics so the inputs come from real data. Our [small business SEO service](/services/small-business-seo) is built around those numbers, and you can check your current pages with the [free SEO audit tool](/tools/seo-audit-tool).",
        ],
      },
    ],
    faqs: [
      { q: "What is a good ROI for SEO?", a: "Any ROI above 0% means SEO more than pays for itself that month. What counts as good depends on your margin and how long a customer stays with you. A business with repeat customers can accept a lower first-month ROI, because each customer keeps buying after the first job." },
      { q: "How long does it take to see a return from SEO?", a: "Google Business Profile and technical fixes can bring calls within weeks. New pages usually take three to six months to rank steadily, longer in busy markets. That is why it makes sense to measure SEO ROI over 6 to 12 months rather than judge it on the first month of work." },
      { q: "Where do I find my conversion rate and organic visits?", a: "Google Analytics shows organic visits under traffic acquisition, filtered to organic search. Your conversion rate is the number of calls, forms and bookings from organic visitors divided by organic visits. If you do not track calls yet, set up call tracking first so the calculator uses real numbers." },
      { q: "Should I use revenue or profit to calculate SEO ROI?", a: "Use gross profit. Revenue overstates the return because part of every sale pays for materials, labor or stock. This calculator multiplies revenue by your gross margin before comparing it with your SEO cost, so the ROI it shows is closer to what actually reaches your business." },
      { q: "Does the calculator include customer lifetime value?", a: "It uses average revenue per customer, so you can enter the value of one job or the value of a customer over their lifetime. If customers come back every year, enter their total expected spend. Be consistent, and use the same figure when you compare SEO with paid ads." },
      { q: "Is SEO cheaper than paid ads over time?", a: "Often, because you do not pay for each click. Ads stop the day you stop paying, while pages that rank keep bringing visits. Many businesses use both: ads for leads right away and SEO for lower cost leads over time. Read our guide to [SEO vs PPC](/guides/seo-vs-ppc) for a full comparison." },
    ],
    related: ["seo-audit-tool", "seo-rank-checker", "services/small-business-seo", "services/seo-packages"],
  },
  {
    slug: "serp-snippet-preview",
    name: "SERP Snippet Preview Tool",
    title: "SERP Snippet Preview Tool: Title and Meta Checker",
    metaDescription:
      "Free SERP snippet preview tool. See how your title tag and meta description look in Google, with character and pixel counts that show what gets cut off.",
    primaryKeyword: "serp snippet preview tool",
    secondaryKeywords: ["title tag length checker", "meta description length checker", "google snippet preview"],
    h1: "SERP Snippet Preview Tool",
    intro:
      "See how a page will look in Google before you publish it. Type your title tag and meta description and the preview updates as you go, with character counts and estimated pixel widths that show when Google will cut the text off.",
    color: "pink",
    mode: "calc",
    widget: "snippet",
    updated: "2026-11-30",
    answer: {
      q: "How long should a title tag and meta description be?",
      a: "Keep title tags to about 60 characters and meta descriptions to about 155. Google actually cuts titles at around 600 pixels and descriptions at around 920 pixels on desktop, so wide letters run out sooner. Put the main keyword first and make the description promise a concrete benefit.",
    },
    howItWorks: [
      { title: "Paste your URL", body: "The preview shows the site and folder path the way Google prints it above the title." },
      { title: "Write your title and description", body: "Type or paste the title tag and meta description you plan to use." },
      { title: "Fix what gets cut off", body: "The tool flags text likely to be truncated so you can move the important words to the front." },
    ],
    whatYouGet: [
      { title: "Live desktop preview", body: "Your snippet in Google's fonts and colors, updated on every keystroke." },
      { title: "Character counts", body: "Title and description length against the 60 and 155 character guides we use on every page." },
      { title: "Pixel width estimate", body: "Measured in the browser with the same font sizes Google uses, because Google cuts by width, not characters." },
      { title: "Truncation warning", body: "A clear flag when the text is likely to end in an ellipsis." },
      { title: "URL breadcrumb", body: "The domain and path shown the way searchers see it." },
      { title: "No sign-up", body: "Runs entirely in your browser. Nothing you type is sent to us." },
    ],
    explainer: [
      {
        heading: "Why snippet length matters",
        paragraphs: [
          "The title and description are your ad in the search results. A title cut off before the keyword or the brand loses clicks, and a description that ends mid-sentence looks careless. Writing to fit means searchers see the full promise.",
          "Google rewrites some titles and descriptions when it thinks they do not match the page. Writing a title that matches the H1 and a description that summarizes the page lowers the chance of a rewrite.",
        ],
      },
      {
        heading: "How to write a title tag that gets clicks",
        paragraphs: [
          "Start with the exact phrase people search, then add what makes your page the better click: a location, a price signal, a free offer or the year for time-sensitive topics. Keep the brand short and at the end, or drop it on long titles.",
          "Write one unique title per page. Duplicate titles make Google guess which page to show. Our [free SEO audit tool](/tools/seo-audit-tool) flags duplicate and missing titles across a page, and our [technical SEO service](/services/technical-seo) fixes them site-wide.",
        ],
      },
      {
        heading: "How to write a meta description",
        paragraphs: [
          "Summarize the page in one or two short sentences, include the main keyword once and end with a reason to click, such as same-day service or a free quote. Google bolds words that match the search, which helps the snippet stand out.",
          "For local service pages, mention the town and the service. For guides, promise the answer. For more on what makes pages rank, read [how to improve SEO](/guides/how-to-improve-seo).",
        ],
      },
    ],
    faqs: [
      { q: "What is the ideal title tag length?", a: "About 50 to 60 characters fits on most desktop results. Google cuts titles at roughly 600 pixels, so a title full of wide letters such as W and M runs out sooner than one with narrow letters. Use the preview to check the actual width rather than counting characters alone." },
      { q: "What is the ideal meta description length?", a: "About 120 to 155 characters. Google cuts descriptions at roughly 920 pixels on desktop and shows less on some mobile results. Put the most important point in the first 100 characters so it survives on every device, and treat anything after that as a bonus." },
      { q: "Why does Google show a different title from mine?", a: "Google rewrites titles it considers too long, stuffed with keywords or not a good match for the page. It often uses the H1 or anchor text from links instead. Writing a concise title that matches the page heading is the best way to keep the title you wrote." },
      { q: "Does the meta description affect rankings?", a: "Not directly. Google has said the meta description is not a ranking factor. It does affect how many people click your result, and clicks are the reason to rank in the first place. A clear description that matches the search can win clicks from results above yours." },
      { q: "Is this tool accurate for mobile results?", a: "The preview shows desktop sizes, which are the most common limit to write for. Mobile results wrap text over more lines and can show a little more or less depending on the device. If a title and description fit the desktop preview, they will usually read well on mobile too." },
      { q: "Is my text sent anywhere?", a: "No. The SERP snippet preview tool runs entirely in your browser. Nothing you type is stored or sent to our servers, so you can safely test titles and descriptions for pages that are not published yet, including pages for clients or new products." },
    ],
    related: ["seo-audit-tool", "seo-rank-checker", "services/technical-seo"],
  },
];
