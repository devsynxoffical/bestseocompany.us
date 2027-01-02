import type { FAQ, GuideHero, GuidePage, GuideSection } from "./types";
import { guides2 } from "./guides-2";

/**
 * Page-standard upgrades for existing guides (30 Nov 2026). Each entry overrides metadata,
 * adds sections before and after the original body, and replaces the FAQs (5 to 8, 40 to 80 words).
 * Facts come only from our published pricing and Search Console case studies.
 */
type Upgrade = {
  title?: string;
  question?: string;
  metaDescription?: string;
  answer?: string;
  keyTakeaways?: string[];
  readMinutes?: number;
  hero?: GuideHero;
  /** Replaces the base guide's sections instead of wrapping them. */
  sections?: GuideSection[];
  updated: string;
  before?: GuideSection[];
  after?: GuideSection[];
  faqs: FAQ[];
  related?: string[];
};

const PRICING: GuideSection = {
  heading: "What it costs to have us do it",
  paragraphs: [
    "Our prices are published. Starter is $1,500 a month and Growth is $3,500 a month, with custom Scale plans for national and multi-location brands. Every plan starts with a 90-day term and then runs month to month. Compare the plans on our [pricing page](/pricing) or see what each includes in our [SEO packages](/services/seo-packages).",
  ],
};

/** Sections kept from the original best-seo-tools guide, placed after the numbered list. */
const KEEP = ["Comparison by use case", "A simple tool stack for most businesses", "Tools for AI search visibility"];
const BEST_TOOLS_REST: GuideSection[] = (guides2.find((g) => g.slug === "best-seo-tools")?.sections ?? []).filter((x) => KEEP.includes(x.heading));

export const guideUpgrades: Record<string, Upgrade> = {
  "track-seo-rankings": {
    title: "How to Track SEO Rankings and Build an SEO Ranking Report",
    metaDescription: "How to track SEO rankings with Search Console and a rank tracker, and what an SEO ranking report should include, with a simple template to copy.",
    updated: "2026-12-24",
    before: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Business owners and marketers who want to know where their pages rank on Google, how that changes over time and how to report it. If you only need a one-off check of a few keywords, use our [free SEO ranking tool](/tools/seo-rank-checker) and skip to the report section.",
        ],
      },
      {
        heading: "How to track SEO rankings in 5 steps",
        paragraphs: ["This is the setup we use for every client. It takes about an hour the first time."],
        bullets: [
          "1. Verify your site in Google Search Console and Bing Webmaster Tools.",
          "2. List 20 to 50 keywords that bring customers, grouped by service and location.",
          "3. Add those keywords to a rank tracker set to your country, city and device.",
          "4. For local businesses, add a map pack grid check around your service area.",
          "5. Review the trend monthly next to clicks, calls and form leads, not on its own.",
        ],
      },
    ],
    after: [
      {
        heading: "What an SEO ranking report should include",
        paragraphs: [
          "An SEO ranking report shows where your pages appear on Google for the searches that matter, how that changed since the last report and what it brought in. A good report fits on one or two pages and answers three questions: where do we rank, what moved and why, and what happens next.",
          "Use this template for a monthly SEO rank report. Pull rankings and clicks from Google Search Console, exact positions for chosen keywords from a rank tracker, and leads from GA4 or call tracking.",
        ],
        table: {
          head: ["Report section", "What it shows", "Where the data comes from"],
          rows: [
            ["Summary", "Three lines: what improved, what dropped, what is next", "Your notes"],
            ["Keyword rankings", "Position for 20 to 50 chosen keywords, this month and last month", "Rank tracker"],
            ["Search Console trend", "Clicks, impressions, click-through rate and average position by page", "Google Search Console"],
            ["Pages close to page 1", "Pages at positions 11 to 20 to improve next", "Google Search Console"],
            ["Local rankings", "Map pack positions across your service area", "Grid rank tracker and Google Business Profile"],
            ["Leads", "Calls, forms and sales from organic search", "GA4 and call tracking"],
            ["Work done and next steps", "Pages changed, links earned and next month's plan", "Your task list"],
          ],
        },
        bullets: [
          "Check where you rank today with our [free SEO ranking checker](/tools/seo-rank-checker).",
          "Compare rank tracking software in our guide to the [best SEO tools](/guides/best-seo-tools).",
        ],
      },
      {
        heading: "Rank tracking compared with traffic tracking",
        paragraphs: [
          "Rankings tell you where you appear. Traffic and leads tell you whether it pays. A page can rise from position 40 to 15 and still get almost no clicks, because most clicks go to the top results. Use rankings as an early signal and clicks and leads as the result.",
        ],
        table: {
          head: ["Measure", "Where to get it", "What it tells you"],
          rows: [
            ["Average position", "Google Search Console", "Real-world ranking trend across all searches"],
            ["Exact position by keyword", "Rank tracker", "Controlled daily or weekly history"],
            ["Organic clicks", "Google Search Console", "Whether rankings bring visits"],
            ["Calls and form leads", "GA4 and call tracking", "Whether visits bring customers"],
          ],
        },
      },
      {
        heading: "What our clients see in their reports",
        paragraphs: [
          "Every client gets one plain-English report a month with rankings, clicks, calls and leads side by side. One education website, a client project delivered by our partner agency, averaged position 7.5 with 42.1K clicks and a 17.6% click-through rate over 6 months, April to October 2026, according to its Google Search Console report. Read the [education website case study](/results/education-website-6-months) or see [all case studies](/results).",
        ],
      },
      PRICING,
    ],
    faqs: [
      { q: "Why does my rank tracker show a different position than Search Console?", a: "A rank tracker records one check from one location and device at one moment. Search Console averages your top position across every real impression, from many locations and devices. Both are valid. Use the tracker for controlled trends on chosen keywords and Search Console for how your site performs with real searchers." },
      { q: "What is an SEO ranking report?", a: "An SEO ranking report shows where your pages rank on Google for chosen searches, how those positions changed since the last report and what they brought in. A useful one puts rankings next to clicks from Search Console and calls or form leads, and ends with the work planned for next month." },
      { q: "How do I check my SEO ranking?", a: "Open Google Search Console, go to the Performance report and look at the average position for each query and page. For a quick check of a few keywords without an account, use a free ranking checker. Searching Google yourself is less reliable, because results are personalized to your location and history." },
      { q: "How often should I check my SEO rankings?", a: "Let a tool check daily or weekly so you catch sudden drops, but review and report monthly. Day-to-day movement is mostly noise from testing and personalization. Judge the effect of a strategy change over a quarter or longer, and always next to clicks and leads." },
      { q: "Is average position in Search Console a good KPI?", a: "It is useful as a trend for one page or a group of related queries. It is weak as a sitewide KPI because new rankings for broad terms can lower the average while traffic grows. Pair it with clicks, click-through rate and conversions so a falling average does not hide real growth." },
      { q: "Can I track rankings for free?", a: "Yes. Google Search Console is free and shows real Google data for your own site. For spot checks of specific keywords, use our free SEO ranking tool, which sends a report by email. Move to a paid rank tracker when you need scheduled history for many keywords and locations." },
      { q: "How do I track local map pack rankings?", a: "Use a grid tool that checks your position from many points across your service area, because map results change with the searcher's location. Track your main service keywords from the center of each town you serve. Your Google Business Profile performance report also shows searches, calls and direction requests." },
      { q: "Can I track rankings in ChatGPT or AI Overviews?", a: "Not with a classic position, because AI answers do not have one. Track whether your brand is mentioned or cited for a fixed list of prompts, checked on a schedule. Some SEO tools now record AI Overview appearances. Treat this as a separate visibility measure alongside your normal rankings." },
    ],
    related: ["/tools/seo-rank-checker", "/guides/best-seo-tools", "/services/seo-packages", "/guides/seo-keyword-research"],
  },

  "best-seo-tools": {
    title: "Best SEO Tool in 2026: 12 Tools Compared, 8 Free",
    question: "What is the best SEO tool in 2026?",
    metaDescription: "The best free SEO tool is Google Search Console. Semrush is the best all-in-one suite and Ahrefs the best for backlinks. See all 12 picks, 8 of them free.",
    answer:
      "There is no single best SEO tool for every job. Google Search Console is the best free SEO tool because it shows real Google data for your own site. Add Google Analytics 4 for conversions, Screaming Frog for technical audits, and one paid suite such as Semrush or Ahrefs for keyword and backlink research.",
    keyTakeaways: [
      "Google Search Console is the best free SEO tool and the one to set up first.",
      "8 of the 12 tools in this guide are free to use.",
      "Semrush and Ahrefs lead for keyword, competitor and backlink research.",
      "Pick one tool per job and keep only the ones your team opens every week.",
    ],
    readMinutes: 12,
    updated: "2026-12-25",
    hero: {
      picksHeading: "Our picks at a glance",
      picks: [
        { label: "Best free SEO tool", name: "Google Search Console", note: "Real Google clicks, rankings and indexing for your site.", href: "#1-google-search-console-best-free-seo-tool" },
        { label: "Best all-in-one suite", name: "Semrush", note: "Keywords, competitors, audits and rank tracking in one place.", href: "#8-semrush-best-all-in-one-seo-suite" },
        { label: "Best for backlinks", name: "Ahrefs", note: "Deep link index and strong content research.", href: "#9-ahrefs-best-for-backlink-research" },
        { label: "Best technical crawler", name: "Screaming Frog SEO Spider", note: "Finds broken links, redirects and duplicate titles.", href: "#6-screaming-frog-seo-spider-best-seo-crawler" },
        { label: "Best for local SEO", name: "Google Business Profile", note: "Your listing in Maps and the local pack.", href: "#5-google-business-profile-best-for-local-seo" },
        { label: "Free instant check", name: "Our SEO audit tool", note: "Audit any page in your browser, no account.", href: "/tools/seo-audit-tool" },
      ],
      stats: [
        { value: "12", label: "SEO tools compared" },
        { value: "8", label: "free to use" },
        { value: "9", label: "jobs matched to a tool" },
      ],
      secondaryCta: { href: "/tools/seo-audit-tool", label: "Try our free SEO audit tool" },
    },
    before: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Small business owners, marketers and in-house teams choosing SEO software for the first time or trimming an expensive stack. If you want to try something right now, start with our [free SEO tools](/tools/free-seo-tools): an instant page audit, a [SERP snippet preview tool](/tools/serp-snippet-preview) and free reports on backlinks, traffic and rankings.",
        ],
        figure: {
          src: "/guides/serp-snippet-preview.webp",
          width: 1400,
          height: 499,
          alt: "SERP snippet preview tool showing how the title and description of this guide appear in Google, with pixel width checks",
          caption: "Our [SERP snippet preview tool](/tools/serp-snippet-preview) checking this guide's own title and description: both fit within Google's pixel limits.",
          href: "/tools/serp-snippet-preview",
        },
      },
      {
        heading: "The 12 best SEO tools at a glance",
        paragraphs: [
          "Each tool below is the best pick for one job, not for every job. Costs change often, so check each vendor's own pricing page before you buy.",
        ],
        table: {
          head: ["Tool", "Best for", "Price", "Free plan"],
          rows: [
            ["1. Google Search Console", "Your real Google rankings, clicks and indexing", "Free", "Yes, full tool"],
            ["2. Google Analytics 4", "Leads and sales from organic search", "Free", "Yes, full tool"],
            ["3. Bing Webmaster Tools", "Bing visibility and site scans", "Free", "Yes, full tool"],
            ["4. PageSpeed Insights", "Page speed and Core Web Vitals", "Free", "Yes, full tool"],
            ["5. Google Business Profile", "Local SEO and Maps", "Free", "Yes, full tool"],
            ["6. Screaming Frog SEO Spider", "Technical crawls and audits", "Paid licence for larger sites", "Yes, up to 500 URLs"],
            ["7. Rich Results Test", "Checking schema markup", "Free", "Yes, full tool"],
            ["8. Semrush", "All-in-one research, audits and rank tracking", "Paid plans", "Limited free account"],
            ["9. Ahrefs", "Backlink and content research", "Paid plans", "Free Webmaster Tools for your own site"],
            ["10. Moz Pro", "Beginner friendly research and Domain Authority", "Paid plans", "Some free tools, such as MozBar"],
            ["11. Google Keyword Planner", "Keyword ideas from Google Ads data", "Free", "Yes, with a Google Ads account"],
            ["12. Our free SEO audit tool", "A quick on-page check of any URL", "Free", "Yes, no account needed"],
          ],
        },
      },
    ],
    sections: [
      {
        heading: "Pick tools by job, not by brand",
        paragraphs: [
          "SEO covers several different jobs, and no single tool does all of them well. Some tools show your own site's data from the search engine. Others crawl your site like a bot, and others estimate data about the wider web and your competitors.",
          "The right setup depends on what you need to answer. A local business may only need Search Console, Analytics and its Google Business Profile. An agency or an ecommerce team will likely add a crawler and a paid research suite.",
          "Start with the free tools. They use real data from search engines, which estimates from third-party tools cannot fully replace. Add paid tools when you have a clear question the free ones cannot answer.",
        ],
      },
      {
        heading: "1. Google Search Console: best free SEO tool",
        paragraphs: [
          "Search Console shows which searches bring impressions and clicks, the average position of each query and page, which pages are indexed, and what problems Google found. You can inspect single URLs, request indexing and submit sitemaps. If you only use one SEO tool, use this one.",
          "We use it on every client site and for our own reporting, because it is Google's own data and not an estimate. Its main limit is that it only covers your site, so it cannot show competitors.",
        ],
        figure: {
          src: "/gsc/14-client-site-28-days.webp",
          width: 1400,
          height: 579,
          alt: "Google Search Console performance report showing 4.86K clicks, 32.2K impressions, 15.1% CTR and average position 7.5 over 28 days",
          caption: "A real Search Console performance report from one of our [published case studies](/results/client-website-28-days-15-percent-ctr): 4.86K clicks and 32.2K impressions in 28 days.",
          href: "/results/client-website-28-days-15-percent-ctr",
        },
        bullets: [
          "Best for: real rankings, clicks, indexing and crawl errors.",
          "Cost: free.",
          "Watch out: data is about 2 to 3 days behind and covers only sites you verify.",
        ],
      },
      {
        heading: "2. Google Analytics 4: best for SEO conversions",
        paragraphs: [
          "Analytics 4 tracks what visitors do after they arrive. Filter by the Organic Search channel to see which landing pages lead to calls, form fills or purchases. Mark the actions that matter as key events so every report ties traffic to leads.",
        ],
        bullets: [
          "Best for: proving which organic pages bring leads and sales.",
          "Cost: free.",
          "Watch out: set up key events first, or the reports show only traffic.",
        ],
      },
      {
        heading: "3. Bing Webmaster Tools: best for Bing and AI search",
        paragraphs: [
          "Bing Webmaster Tools gives the same kind of site data for Bing: queries, clicks, indexing and a built-in site scan. It matters more than its search share suggests because some AI assistants draw on Bing's index. It also supports IndexNow, so new pages can be found faster.",
        ],
        bullets: [
          "Best for: Bing performance, IndexNow and a free site scan.",
          "Cost: free.",
          "Watch out: you can import your sites from Search Console to save setup time.",
        ],
      },
      {
        heading: "4. PageSpeed Insights: best for page speed",
        paragraphs: [
          "PageSpeed Insights tests a page's loading performance and Core Web Vitals, using lab data and real-user field data where Google has enough of it. Use it on your home page and main money pages after every design change.",
        ],
        bullets: [
          "Best for: Core Web Vitals and speed fixes on single pages.",
          "Cost: free.",
          "Watch out: lab scores move between runs; trust the field data when it is shown.",
        ],
      },
      {
        heading: "5. Google Business Profile: best for local SEO",
        paragraphs: [
          "Google Business Profile manages how a local business appears in Maps and the local pack, including categories, services, hours, photos and reviews. Its performance report shows searches, calls, website clicks and direction requests. For a local business this is often worth more than any paid tool. See our [Google Business Profile optimization service](/services/google-business-profile-seo) if you want help.",
        ],
        bullets: [
          "Best for: local pack and Maps visibility.",
          "Cost: free.",
          "Watch out: map rankings change with the searcher's location, so use a grid tracker to measure them.",
        ],
      },
      {
        heading: "6. Screaming Frog SEO Spider: best SEO crawler",
        paragraphs: [
          "Screaming Frog crawls your site the way a search engine bot would. It finds broken links, redirect chains, missing or duplicate titles, thin pages, canonical issues and pages blocked from indexing, all in one crawl. Analytics shows a traffic drop; a crawl usually tells you why.",
        ],
        bullets: [
          "Best for: full technical audits and site migrations.",
          "Cost: free version up to 500 URLs, paid licence for larger sites and extra features.",
          "Watch out: it is a desktop program, so large crawls need a capable computer.",
        ],
      },
      {
        heading: "7. Rich Results Test: best for schema markup",
        paragraphs: [
          "Google's Rich Results Test shows whether a page qualifies for rich results such as FAQs, products, reviews and breadcrumbs. Pair it with the Schema Markup Validator at schema.org, which checks general schema syntax. Run both whenever you add or change markup.",
        ],
        bullets: [
          "Best for: testing structured data before and after release.",
          "Cost: free.",
          "Watch out: valid schema does not guarantee Google will show a rich result.",
        ],
      },
      {
        heading: "8. Semrush: best all-in-one SEO suite",
        paragraphs: [
          "Semrush is known for a broad toolkit: keyword research, competitor analysis, site audits, rank tracking, local listings and advertising research in one subscription. It suits teams that want one tool for most jobs and agencies that report on many sites.",
        ],
        bullets: [
          "Best for: one subscription that covers most SEO jobs.",
          "Cost: paid plans, with a limited free account.",
          "Watch out: volumes and traffic figures are estimates; compare them, do not treat them as exact.",
        ],
      },
      {
        heading: "9. Ahrefs: best for backlink research",
        paragraphs: [
          "Ahrefs is known for its large backlink index and strong keyword and content research. It is a common choice for link building, competitor content gaps and finding pages that earn links. Ahrefs Webmaster Tools gives a free site audit and backlink data for sites you can verify.",
        ],
        bullets: [
          "Best for: backlinks, content gaps and competitor research.",
          "Cost: paid plans, with free Webmaster Tools for your own sites.",
          "Watch out: like every suite, its keyword numbers are estimates.",
        ],
      },
      {
        heading: "10. Moz Pro: best for beginners",
        paragraphs: [
          "Moz Pro offers keyword research, rank tracking, site crawls and link data with an approachable interface. Its Domain Authority score is widely used to compare sites, though it is Moz's own metric and not used by Google. Moz also offers free tools such as the MozBar browser extension.",
        ],
        bullets: [
          "Best for: teams new to SEO who want clear explanations.",
          "Cost: paid plans, with some free tools.",
          "Watch out: Domain Authority is a comparison score, not a ranking factor.",
        ],
      },
      {
        heading: "11. Google Keyword Planner: best free keyword tool",
        paragraphs: [
          "Keyword Planner sits inside Google Ads and suggests keywords with search volume ranges from Google's own advertising data. It is a good free starting point for keyword ideas, especially for local services. Pair it with the queries Search Console already shows for your site.",
        ],
        bullets: [
          "Best for: free keyword ideas and rough volume ranges.",
          "Cost: free with a Google Ads account.",
          "Watch out: without active ad spend it shows broad ranges, not exact volumes.",
        ],
      },
      {
        heading: "12. Our free SEO audit tool: best quick page check",
        paragraphs: [
          "Our [free SEO audit tool](/tools/seo-audit-tool) checks any URL in your browser in seconds: title and description length, headings, canonical, noindex, structured data, image alt text and other on-page basics. No account is needed. To see where you rank, use our [free SEO ranking tool](/tools/seo-rank-checker); for links, use the [free backlink checker](/tools/backlink-checker).",
        ],
        figure: {
          src: "/guides/seo-audit-tool.webp",
          width: 1400,
          height: 659,
          alt: "Best SEO Company free SEO audit tool showing a score of 88 out of 100 with 20 checks for www.gov.uk",
          caption: "Our [free SEO audit tool](/tools/seo-audit-tool) run on www.gov.uk on 11 December 2026: a score of 88 across 20 checks, with each pass and fix explained.",
          href: "/tools/seo-audit-tool",
        },
        bullets: [
          "Best for: a fast check of one page before or after an edit.",
          "Cost: free, no account.",
          "Watch out: it checks one page at a time; use a crawler for the whole site.",
        ],
      },
      ...BEST_TOOLS_REST,
    ],
    after: [
      {
        heading: "Best SEO ranking tools",
        paragraphs: [
          "If the job is rank tracking, three tools from this list and our free checker cover it. Use Search Console for your real Google positions, then add a tracker when you need fixed keywords checked on a schedule.",
        ],
        table: {
          head: ["Ranking tool", "What it shows", "Cost"],
          rows: [
            ["Google Search Console", "Average position for every query your site appears for, from real searches", "Free"],
            ["Semrush", "Scheduled rank tracking for chosen keywords, devices and locations", "Paid, limited free account"],
            ["Moz Pro", "Rank tracking next to keyword research and site crawls", "Paid"],
            ["Our free SEO ranking checker", "A one-off report of your Google US positions, national or by city", "Free"],
          ],
        },
        bullets: [
          "Run a quick check with our [free SEO ranking checker](/tools/seo-rank-checker).",
          "Learn how to set up reporting in our guide to [tracking SEO rankings](/guides/track-seo-rankings).",
        ],
      },
      {
        heading: "Best SEO analysis tools",
        paragraphs: [
          "An SEO analysis tool checks a site or page and tells you what to fix. Which one is best depends on what you want analyzed: your real Google data, the whole site, one page or your competitors.",
        ],
        table: {
          head: ["What you want analyzed", "Best analysis tool", "Free plan"],
          rows: [
            ["How Google sees your site", "Google Search Console", "Yes, full tool"],
            ["Every page on the site", "Screaming Frog SEO Spider", "Yes, up to 500 URLs"],
            ["One page, in seconds", "Our free SEO audit tool", "Yes, no account needed"],
            ["Competitors and keywords", "Semrush or Ahrefs", "Limited free account or free Webmaster Tools"],
            ["Page speed", "PageSpeed Insights", "Yes, full tool"],
          ],
        },
        bullets: [
          "Run a free page check with our [SEO audit tool](/tools/seo-audit-tool).",
          "Check a whole site's issues with our [free SEO tools](/tools/free-seo-tools).",
        ],
      },
      {
        heading: "How to choose an SEO tool in 4 steps",
        paragraphs: ["Pick the job first, then the tool."],
        bullets: [
          "1. Set up the free tools from Google and Bing before buying anything.",
          "2. Write down the job you need done: research, technical audit, rank tracking or link analysis.",
          "3. Trial one paid suite for that job for two weeks with your own site and competitors.",
          "4. Keep the tool only if your team opens it every week.",
        ],
      },
      {
        heading: "Results from this tool stack",
        paragraphs: [
          "Tools only matter if the work they guide moves the numbers. Every case study we publish is measured in Google Search Console, the first tool on this list.",
          "One client website earned 4.86K clicks from 32.2K Google impressions in 28 days, from 8 November to 5 December 2026, a 15.1% click-through rate at an average position of 7.5, according to its Google Search Console report. Read the [28-day case study](/results/client-website-28-days-15-percent-ctr).",
          "An education website, a client project delivered by our partner agency, earned 42.1K clicks and 240K impressions over 6 months, April to October 2026, at a 17.6% click-through rate and an average position of 7.5. Read the [education website case study](/results/education-website-6-months) or see [all case studies](/results).",
        ],
      },
      {
        heading: "SEO tool compared with an SEO agency",
        paragraphs: [
          "Tools find problems; people fix them. A suite can list hundreds of issues, but deciding which ones matter, writing the pages and earning the links still takes skilled time. Many small businesses use free tools to understand their site, then hire help for the work itself. Our [small business SEO service](/services/small-business-seo) includes the paid tools, so you do not pay for them separately. Comparing agencies rather than software? Start with what makes the [best SEO company](/) for a small business, then read [how to choose an SEO company](/blog/how-to-choose-an-seo-company).",
        ],
      },
      PRICING,
    ],
    faqs: [
      { q: "What is the best SEO tool for beginners?", a: "Start with Google Search Console, because it is free and shows how Google sees your own site. If you want a paid suite, Moz Pro and Semrush both explain their data clearly and include guided site audits. Learn one tool well before adding another, and judge it by whether you act on what it shows." },
      { q: "Can I do SEO with only free tools?", a: "Yes, many businesses do. Google Search Console, Google Analytics 4, Bing Webmaster Tools, PageSpeed Insights and Google Business Profile cover the core data. Paid tools mainly add competitor research, keyword volume estimates and backlink data. Start free and pay only when a specific job needs it." },
      { q: "Is Semrush or Ahrefs better?", a: "Both are strong and overlap a lot. Ahrefs is often preferred for backlink research, while Semrush is often chosen for its broad toolkit, including local and advertising features. Run a trial of each on your own site and competitors, then pick the one your team will actually use every week." },
      { q: "What is the best SEO ranking tool?", a: "For your own site, Google Search Console is the most accurate, because it averages your real positions across every search. For tracking chosen keywords daily, or watching competitors, use the rank tracker in a suite such as Semrush or Ahrefs. For a quick free check of a few keywords, try our free SEO ranking tool." },
      { q: "What is the best free SEO analysis tool?", a: "Google Search Console, because it uses Google's own data about your site: impressions, clicks, positions, indexing and errors. For a quick check of one page's titles, headings, schema and technical basics, use a page auditor such as our free SEO audit tool, which runs in your browser in seconds." },
      { q: "Are keyword volumes in SEO tools accurate?", a: "They are estimates built from each tool's own data, so they often differ between tools for the same keyword. Use them to compare keywords against each other rather than as exact numbers. Search Console shows real impressions for searches your site already appears for, which is the most reliable data you have." },
      { q: "Do I need a crawler like Screaming Frog?", a: "For sites with more than a few dozen pages, yes. A crawler finds broken links, redirect chains, duplicate titles and pages blocked from indexing across the whole site at once. The free version handles up to 500 URLs, which covers most small business websites." },
      { q: "Which SEO tools have a free plan?", a: "Google Search Console, Google Analytics 4, Bing Webmaster Tools, PageSpeed Insights, Google Business Profile and the Rich Results Test are free in full. Screaming Frog is free up to 500 URLs, Semrush has a limited free account, Ahrefs offers free Webmaster Tools for your own site and Moz has some free tools." },
      { q: "How much do paid SEO tools cost?", a: "Prices change often, so check each vendor's pricing page. As a rule, all-in-one suites cost more than single-purpose tools, and prices rise with the number of users, projects and keywords tracked. Many businesses spend less by combining free Google tools with one paid suite." },
    ],
    related: ["/tools/seo-audit-tool", "/tools/free-seo-tools", "/guides/seo-tools-for-aeo", "/guides/track-seo-rankings"],
  },
  "what-is-link-building": {
    title: "What Is Link Building in SEO? How It Helps and How to Do It",
    metaDescription: "SEO link building explained: what makes a quality backlink, white-hat tactics that earn links and the practices that break Google's spam policies.",
    updated: "2026-12-27",
    before: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Business owners and marketers who want to understand backlinks before doing it themselves or hiring help. If you would rather have it done for you, see our [link building services](/services/link-building), which earn links through digital PR, partnerships and local relationships, never bought link packages.",
        ],
      },
    ],
    after: [
      {
        heading: "How we run a link building campaign in 5 steps",
        paragraphs: ["This is the order we work in for clients."],
        bullets: [
          "1. Audit existing links and compare them with the competitors that outrank you, using a tool such as our [free backlink checker](/tools/backlink-checker).",
          "2. Pick the pages that deserve links: service pages, guides and tools people want to cite.",
          "3. Build reasons to link: original data, expert answers, local sponsorships and partner pages.",
          "4. Pitch relevant sites one by one and record every placement.",
          "5. Report links earned, referral traffic and ranking changes for the target pages each month.",
        ],
      },
      {
        heading: "Earned links compared with bought links",
        paragraphs: [
          "Earned links come from sites that chose to cite you, so they last and carry trust. Bought links that pass PageRank break Google's spam policies and can be ignored or lead to a manual action. The table shows the trade-off.",
        ],
        table: {
          head: ["", "Earned links", "Bought link packages"],
          rows: [
            ["Risk", "Low", "High: against Google's spam policies"],
            ["Speed", "Slower", "Fast"],
            ["Lasting value", "High", "Often removed or ignored"],
            ["Referral traffic", "Often real visitors", "Usually none"],
          ],
        },
      },
      PRICING,
    ],
    faqs: [
      { q: "How does link building help SEO?", a: "Links from other sites work like votes of trust. Google uses them to discover pages and to judge how authoritative a page is, so relevant links from trusted sites help the page they point to rank higher. Good links also send real visitors who can become customers." },
      { q: "How many backlinks do I need to rank?", a: "There is no fixed number. It depends on the keyword, the competition and the quality of your content. A few relevant links from trusted sites in your industry or area can matter more than many weak ones. Compare your links with the pages ranking above you to see the real gap." },
      { q: "Are nofollow links worthless?", a: "No. Google treats nofollow as a hint rather than a strict rule, and these links still bring referral traffic and brand exposure. A natural link profile includes a mix of followed and nofollow links. Do not turn down a relevant mention because the link is nofollow." },
      { q: "Is guest posting allowed?", a: "Writing useful articles for relevant sites is fine. Large-scale guest posting done mainly to place keyword-rich links is treated as a link scheme by Google. Write for the site's audience, link only where it helps the reader and avoid sites that publish anything for a fee." },
      { q: "What should I do about spammy links pointing to my site?", a: "Google usually ignores random low-quality links on its own. Use the disavow tool only if you have a manual action in Search Console or know of a large set of paid or manipulative links tied to your site. Disavowing good links by mistake can hurt rankings." },
      { q: "How long does link building take to work?", a: "Links take time to be found and counted, and their effect builds over months. Most campaigns show movement for target pages within three to six months, depending on competition. Steady link earning every month works better than a burst of links followed by nothing." },
      { q: "What are the safest link building tactics for a small business?", a: "Local sponsorships, supplier and partner pages, chamber of commerce and trade association listings, local news coverage and genuinely useful resources on your own site. These links are relevant, hard for competitors to copy and fully within Google's rules. Start with the businesses you already work with every week." },
    ],
    related: ["/services/link-building", "/tools/backlink-checker", "/guides/best-seo-strategy", "/guides/how-to-improve-seo"],
  },

  "best-seo-strategy": {
    title: "Best SEO Strategy and SEO Plan: A Prioritized 90-Day Roadmap",
    question: "What is the best SEO strategy?",
    metaDescription: "The best SEO strategy in priority order, plus an SEO plan you can use: what it should include, how to prioritize SEO work and a 90-day roadmap.",
    updated: "2026-12-23",
    before: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Owners and marketing leads planning SEO for the next quarter, whether you do the work yourself or hire help. If you run a local or small business, our [SEO services for small business](/services/small-business-seo) follow the same framework.",
        ],
      },
    ],
    after: [
      {
        heading: "What a good SEO plan includes",
        paragraphs: ["An SEO strategy says what matters most. An SEO plan turns it into dated tasks. Use this list to check any plan, whether you write it yourself or an agency sends it."],
        bullets: [
          "Goals tied to calls, forms or sales, not only rankings.",
          "A baseline from [Google Search Console](/guides/track-seo-rankings): clicks, impressions and positions before work starts.",
          "One target search per page, with no two pages chasing the same one. See [SEO keyword research](/guides/seo-keyword-research).",
          "A technical fix list ordered by impact: crawling, indexing, speed and mobile first.",
          "A content calendar for new and improved pages.",
          "A plan for links and reviews from real customers and partners.",
          "A monthly report that shows what changed, what it did and what comes next.",
          "A short set of tools for tracking, audits and research. Compare the options in our guide to the [best SEO tools](/guides/best-seo-tools).",
        ],
      },
      {
        heading: "How to turn the strategy into a plan in 5 steps",
        paragraphs: ["Use these steps to go from framework to a written plan."],
        bullets: [
          "1. Run an audit and list every problem blocking crawling, indexing and speed.",
          "2. Map one main keyword to each money page, with no two pages sharing a keyword.",
          "3. Rank the gaps by revenue: services and locations that bring customers first.",
          "4. Schedule the fixes, new pages and link work across 90 days.",
          "5. Set targets for clicks, calls and leads, and review them every month.",
        ],
      },
      {
        heading: "SEO strategy compared with paid ads",
        paragraphs: [
          "Paid ads bring visits the day they start and stop the day spending stops. SEO is slower to start but keeps bringing visits from pages that rank. Most businesses do best with both: ads for fast leads while SEO builds. Read the full comparison in [SEO vs PPC](/guides/seo-vs-ppc).",
        ],
      },
      {
        heading: "Proof that the framework works",
        paragraphs: [
          "A B2B SaaS tool, a client project delivered by our partner agency, grew clicks 47%, from 469 to 693, and doubled its click-through rate from 2% to 4.1%, comparing the last 3 months with the previous 3 in Google Search Console. Read the [B2B SaaS case study](/results/b2b-saas-tool) or see [all case studies](/results).",
        ],
      },
      PRICING,
    ],
    faqs: [
      { q: "Should I focus on content or links first?", a: "Usually content first. Links help pages rank, but they work best when they point to useful pages that match search intent. Fix technical issues, build strong service and guide pages, then earn links to the pages that matter most for revenue. Our guide to [SEO link building](/guides/what-is-link-building) covers the safe tactics." },
      { q: "How often should I change my SEO strategy?", a: "Review it every quarter. The core framework rarely changes, but your priorities should shift as you see which pages and topics perform. Big changes in your business, such as a new service or location, or a major Google update, are also a reason to revisit it." },
      { q: "Does AI search need a separate strategy?", a: "Mostly no. The same clear, well-structured and trustworthy content that ranks in search is what AI answers tend to cite. Add direct answers near the top of pages, schema and consistent business details across the web to make your content easier to quote." },
      { q: "What is the best SEO strategy for a small local business?", a: "Start with your Google Business Profile, reviews and a page for each core service, then add pages for the main towns you serve. Fix technical basics and earn local links from suppliers, sponsorships and associations. This order brings calls fastest for most local businesses." },
      { q: "How long does an SEO strategy take to work?", a: "Technical fixes and profile improvements can show results within weeks once Google recrawls them. New pages and links usually take three to six months to rank steadily, and longer in competitive markets. Plan in 90-day phases and judge results over six to twelve months." },
      { q: "Can I build an SEO strategy without paid tools?", a: "Yes. Google Search Console, Google Analytics 4, Bing Webmaster Tools and PageSpeed Insights give you real data about your site for free. Paid tools mainly help with competitor and keyword research. Many small businesses plan well with free tools and a clear list of services and locations." },
      { q: "What should an SEO plan include?", a: "A good SEO plan includes goals tied to leads or sales, a baseline from Google Search Console, a map of target searches to pages, a technical fix list, a content calendar, a plan for links and reviews, local listings if you serve an area, and a monthly report that shows what changed and what is next." },
      { q: "How do you prioritize SEO work?", a: "Fix anything that stops pages being crawled or indexed first. Then improve pages that already rank on page 2 or 3, because they are closest to clicks. After that, build new pages for buying searches you do not cover, and earn links to the pages that matter most to revenue." },
    ],
    related: ["/services/small-business-seo", "/guides/how-to-improve-seo", "/guides/seo-keyword-research", "/guides/seo-vs-ppc"],
  },

  "what-is-seo": {
    metaDescription: "What is SEO? A plain answer: what search engine optimization includes, how Google ranks pages, what SEO means for a business and how long it takes.",
    updated: "2026-12-23",
    before: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Business owners and new marketers who want a plain explanation before spending money on search. When you are ready for help, our [SEO services](/services) cover local, technical, content, links and AI search. Not sure whether to hire or outsource? Read [in-house SEO vs agency](/guides/in-house-seo-vs-agency).",
        ],
      },
    ],
    after: [
      {
        heading: "Keep learning",
        paragraphs: ["Go deeper with our guides to [SEO keyword research](/guides/seo-keyword-research) and [AI SEO services](/guides/ai-seo-services), check any site with our free [backlink checker](/tools/backlink-checker), or browse [all SEO guides](/guides)."],
      },
      {
        heading: "How SEO works for a business in 5 steps",
        paragraphs: ["This is the order most SEO programs follow."],
        bullets: [
          "1. Audit the site for crawling, indexing, speed and mobile problems.",
          "2. Research the searches your customers make and map each to one page.",
          "3. Improve or build the pages that answer those searches, and check each title with the [SERP snippet preview tool](/tools/serp-snippet-preview).",
          "4. Earn links and reviews from trusted sites and customers. See [what SEO link building is](/guides/what-is-link-building).",
          "5. Measure clicks, calls and leads, then repeat the cycle.",
        ],
      },
      {
        heading: "SEO compared with paid search",
        paragraphs: [
          "SEO earns unpaid results and builds over months. Paid search buys a place at the top today and stops when spending stops. Read [SEO vs PPC](/guides/seo-vs-ppc) for a side-by-side comparison and when to use each.",
        ],
      },
      {
        heading: "What SEO results look like",
        paragraphs: [
          "A home services company, a client project delivered by our partner agency, earned 5.85K clicks and 822K impressions from Google over 3 months, August to October 2022, according to its Google Search Console report. See the [home services case study](/results/home-services-company) and [all case studies](/results).",
        ],
      },
      PRICING,
    ],
    faqs: [
      { q: "Is SEO still worth it with AI search?", a: "Yes. AI search tools still rely on pages they can crawl, understand and trust, which is exactly what SEO builds. The way you measure success broadens to include mentions and citations in AI answers, but the core work of technical health, useful content and authority stays the same." },
      { q: "Can I do SEO myself?", a: "Many small businesses handle the basics themselves, such as their Google Business Profile, page titles and simple content updates. Technical problems, competitive keywords and link building usually take more time and specialist skill. A free audit is a good way to see which parts your site needs help with." },
      { q: "What is the difference between SEO and SEM?", a: "SEO focuses on earning unpaid search results. SEM usually refers to paid search ads, though some people use it to mean both paid and unpaid search marketing. Paid ads stop when spending stops, while SEO gains tend to build and last over time." },
      { q: "Does SEO guarantee first-page rankings?", a: "No. Search engines control their own results, and no honest agency can guarantee a position. What good SEO can do is remove technical barriers, improve relevance and quality and raise your odds of ranking for the searches that bring customers." },
      { q: "How much does SEO cost?", a: "Most US businesses pay a monthly retainer. Single-location local SEO commonly costs about $1,000 to $2,500 a month and growing regional or online businesses about $2,500 to $5,000. Our plans are published and start at $1,500 a month. See our guide to SEO costs for what each budget buys." },
      { q: "What are the three types of SEO?", a: "On-page SEO covers the content and HTML of each page, such as titles, headings and copy. Off-page SEO covers signals from other sites, mainly links, mentions and reviews. Technical SEO covers how search engines crawl, render and index your site, including speed and structured data." },
      { q: "What does SEO include?", a: "SEO includes technical work (crawling, indexing, speed and mobile fixes), on-page work (the right topic, titles, headings, content and internal links), off-page work (links, reviews and mentions from other sites) and, for local businesses, Google Business Profile and listings. Most programs also include tracking and reporting." },
      { q: "What is SEO in business?", a: "For a business, SEO is a way to win customers from unpaid search results. It means making sure the pages that sell your products or services show up when people search for them, then turning those visits into calls, forms and sales. Unlike ads, the visits do not stop when spending stops." },
    ],
    related: ["/services", "/guides/best-seo-strategy", "/guides/seo-cost", "/guides/how-to-improve-seo", "/guides/seo-vs-ppc"],
  },

  "seo-cost": {
    title: "How Much Does SEO Cost? Monthly SEO Prices and Budgets",
    metaDescription: "How much does SEO cost in the US? Retainer, project and hourly pricing, what drives price, what each budget buys and how to judge the return.",
    updated: "2026-12-27",
    before: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Business owners comparing SEO quotes or setting a first budget. If you are also weighing a full-time hire, see [in-house SEO vs agency](/guides/in-house-seo-vs-agency). If you want to see exactly what a set price buys, compare our [SEO packages](/services/seo-packages) or go straight to our [pricing page](/pricing).",
        ],
      },
    ],
    after: [
      {
        heading: "Next steps",
        paragraphs: ["See what you would get for your budget with a [free SEO audit](/free-seo-audit), read real [client results](/results), or, if you have a team in house, hire an [SEO consultant](/services/seo-consultant) for strategy only."],
      },
      {
        heading: "How to set your SEO budget in 4 steps",
        paragraphs: ["Work from the value of a customer, not from a number you heard."],
        bullets: [
          "1. Find the gross profit from one average customer.",
          "2. Decide how many new customers a month SEO must bring to break even.",
          "3. Check how competitive your keywords and area are by looking at who ranks today.",
          "4. Pick the plan that covers the work needed, and judge it over 6 to 12 months.",
        ],
      },
      {
        heading: "Our published prices",
        paragraphs: [
          "Starter is $1,500 a month for single-location businesses. Growth is $3,500 a month for regional businesses and online stores, adding more content, digital PR and link building. Scale is custom for national and multi-location brands. Every plan starts with a 90-day term and then runs month to month. Use the [SEO ROI calculator](/tools/seo-roi-calculator) to check what a plan needs to bring in to pay for itself.",
        ],
      },
      {
        heading: "SEO cost compared with paid ads",
        paragraphs: [
          "With ads you pay for every click, so cost rises with traffic. With SEO you pay for the work, and traffic from pages that rank costs nothing extra per click. SEO costs more up front relative to early results and less over time. See [SEO vs PPC](/guides/seo-vs-ppc) for the full comparison.",
        ],
      },
    ],
    faqs: [
      { q: "How much does SEO cost per month?", a: "It depends on how much work your market needs. Our published plans are $1,500 a month for Starter, $3,500 a month for Growth and custom pricing for Scale, each with a 90-day first term and then month to month. Quotes from other providers vary because they include very different amounts of work." },
      { q: "Is SEO a one-time cost?", a: "Some SEO work is one-time, such as an audit or a site migration. Most businesses still need ongoing work because competitors publish, search results change and new content takes time to earn rankings. That is why monthly retainers are the most common way to buy SEO." },
      { q: "How long before SEO pays off?", a: "It depends on competition and your starting point. Many businesses see early signs, such as more impressions and map pack calls, within a few months, with more meaningful lead growth after that. Judge the return over six to twelve months and be wary of anyone who promises a fixed timeline." },
      { q: "Can I do SEO myself to save money?", a: "Yes, many small businesses handle the basics themselves, such as their Google Business Profile, simple on-page fixes and review requests. Our free 40-point audit and free SEO audit tool show where to start. Paid help makes more sense once competition rises or the technical work gets complex." },
      { q: "Why do SEO quotes vary so much?", a: "Providers scope work differently and use different mixes of senior and junior staff. One quote may include content and link building while another covers only reporting. Compare deliverables, contract length and reporting line by line, not just the monthly number." },
      { q: "How much does local SEO cost?", a: "Single-location local SEO commonly costs about $1,000 to $2,500 a month in the US, depending on the competition in your area and how much content and link work is needed. Our Starter plan for single-location businesses is $1,500 a month." },
      { q: "What should a monthly SEO retainer include?", a: "A written plan, technical fixes, new or improved pages each month, link building, Google Business Profile work for local businesses and a monthly report on rankings, clicks, calls and leads. If a quote cannot list the monthly deliverables, ask for them before you sign." },
    ],
    related: ["/pricing", "/services/seo-packages", "/tools/seo-roi-calculator", "/guides/seo-vs-ppc"],
  },
};

/** Applies the upgrades to the base guide list. */
export function applyGuideUpgrades(list: GuidePage[]): GuidePage[] {
  return list.map((g) => {
    const u = guideUpgrades[g.slug];
    if (!u) return g;
    return {
      ...g,
      title: u.title ?? g.title,
      question: u.question ?? g.question,
      metaDescription: u.metaDescription ?? g.metaDescription,
      answer: u.answer ?? g.answer,
      keyTakeaways: u.keyTakeaways ?? g.keyTakeaways,
      readMinutes: u.readMinutes ?? g.readMinutes,
      hero: u.hero ?? g.hero,
      updated: u.updated,
      sections: [...(u.before ?? []), ...(u.sections ?? g.sections), ...(u.after ?? [])],
      faqs: u.faqs,
      related: u.related ?? g.related,
    };
  });
}
