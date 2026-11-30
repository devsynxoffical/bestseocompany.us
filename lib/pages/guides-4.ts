import type { GuidePage } from "./types";

/** Comparison guides added 30 Nov 2026. Facts: published pricing and Search Console case studies only. */
export const guides4: GuidePage[] = [
  {
    slug: "seo-vs-ppc",
    question: "SEO vs PPC: which is better for your business?",
    title: "SEO vs PPC: Which Is Better for Your Business?",
    metaDescription:
      "SEO vs PPC compared: cost, speed, how long results last and when to use each. A plain guide for US small businesses choosing where to spend.",
    primaryKeyword: "seo vs ppc",
    category: "Strategy",
    readMinutes: 7,
    published: "2026-11-30",
    updated: "2026-11-30",
    answer:
      "PPC buys a place at the top of Google today and stops when you stop paying. SEO earns unpaid rankings that take months to build but keep bringing visits without a cost per click. Use PPC for fast leads, testing and seasonal pushes, and SEO for lower cost leads over time. Most businesses do best with both.",
    keyTakeaways: [
      "PPC is fast and controllable but you pay for every click.",
      "SEO is slower to start but traffic from ranking pages has no cost per click.",
      "PPC data shows which keywords convert, which helps SEO choose targets.",
      "Judge PPC month by month and SEO over 6 to 12 months.",
    ],
    sections: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Owners and marketing leads deciding where to put a limited search budget. If you already know you want organic growth, see our [SEO services for small business](/services/small-business-seo). If you want to test the numbers first, use the [SEO ROI calculator](/tools/seo-roi-calculator).",
        ],
      },
      {
        heading: "What SEO and PPC are",
        paragraphs: [
          "SEO (search engine optimization) is the work of earning unpaid rankings: technical fixes, pages that answer what people search, links, reviews and a complete Google Business Profile. PPC (pay per click) means search ads, mostly Google Ads and Microsoft Ads, where you bid on keywords and pay each time someone clicks.",
          "Both show up on the same results page. Ads sit at the top and bottom, marked as sponsored. Organic results and the map pack sit in between. Read [what is SEO](/guides/what-is-seo) for how rankings work.",
        ],
      },
      {
        heading: "SEO vs PPC compared",
        paragraphs: ["The main differences, side by side."],
        table: {
          head: ["", "SEO", "PPC"],
          rows: [
            ["Cost model", "Monthly work, no cost per click", "Pay for every click"],
            ["Speed", "Weeks for fixes, 3 to 6 months for new pages", "Same day once ads are approved"],
            ["When you stop paying", "Rankings fade slowly", "Traffic stops at once"],
            ["Control", "Google decides rankings", "You choose keywords, ads and budget"],
            ["Trust", "Many searchers skip ads and click organic results", "Clearly marked as sponsored"],
            ["Best for", "Steady, lower cost leads over time", "Fast leads, tests and seasonal offers"],
          ],
        },
      },
      {
        heading: "When to choose PPC first",
        paragraphs: ["PPC makes sense when speed matters more than long-run cost."],
        bullets: [
          "You are a new business with no rankings yet and need calls this month.",
          "You run a short promotion or a seasonal service.",
          "You want to test which keywords turn into customers before investing in pages.",
          "Your organic results are crowded by large brands for the main keyword.",
        ],
      },
      {
        heading: "When to choose SEO first",
        paragraphs: ["SEO makes sense when you can wait a few months for a lower cost per lead."],
        bullets: [
          "Clicks in your industry are expensive and ad costs eat your margin.",
          "Customers research before they buy and read several pages.",
          "You serve a local area where the map pack brings most calls.",
          "You want an asset that keeps working when the budget is paused.",
        ],
      },
      {
        heading: "How to use SEO and PPC together in 4 steps",
        paragraphs: ["Most businesses get the best result by running both and letting each inform the other."],
        bullets: [
          "1. Run search ads on your main services while SEO work starts.",
          "2. Use the ad data to find the keywords that turn into customers.",
          "3. Build and improve organic pages for those keywords.",
          "4. Lower ad spend on keywords where you rank in the top three organically.",
        ],
      },
      {
        heading: "What SEO costs with us",
        paragraphs: [
          "Our prices are published: Starter is $1,500 a month and Growth is $3,500 a month, with custom Scale plans. Every plan starts with a 90-day term and then runs month to month. See [pricing](/pricing) and our guide to [how much SEO costs](/guides/seo-cost).",
        ],
      },
      {
        heading: "What organic results can look like",
        paragraphs: [
          "One student education platform, a client project delivered by our partner agency, earned 9.04K clicks from 33.6K impressions in 28 days, September to October 2026, with a 26.9% click-through rate and an average position of 6.1, according to its Google Search Console report. None of those clicks were paid. See the [student education platform case study](/results/education-platform-28-days).",
        ],
      },
    ],
    faqs: [
      { q: "Is SEO cheaper than PPC?", a: "Over time, usually yes, because you do not pay for each click from a page that ranks. In the first months SEO can cost more per lead, because the work comes before the rankings. Compare the two over 6 to 12 months using cost per lead, not cost per month." },
      { q: "Should a small business do SEO or PPC first?", a: "If you need calls this month, start with PPC on your main services and begin SEO at the same time. If you can wait three to six months and clicks in your industry are expensive, put more into SEO. Many small businesses run a small ad budget while SEO builds." },
      { q: "Does running Google Ads help SEO rankings?", a: "No. Google keeps ads and organic rankings separate, so paying for ads does not raise your organic position. Ads help SEO indirectly by showing which keywords and pages turn visitors into customers, so you know where to focus organic work." },
      { q: "How long does SEO take compared with PPC?", a: "PPC can bring clicks the same day your ads are approved. SEO fixes to your Google Business Profile and site can show results within weeks, while new pages usually take three to six months to rank steadily, longer in competitive markets." },
      { q: "What happens if I stop paying for SEO or PPC?", a: "When PPC stops, ad traffic stops at once. When SEO stops, rankings usually hold for a while and then slip as competitors keep working. That difference is why SEO is often described as building an asset and PPC as renting traffic." },
      { q: "Is SEM the same as PPC?", a: "SEM, search engine marketing, is often used to mean paid search ads, which is the same as PPC on search engines. Some people use SEM to cover both paid and organic search. When comparing quotes, ask exactly which channels are included." },
    ],
    related: ["/services/small-business-seo", "/guides/seo-cost", "/tools/seo-roi-calculator", "/guides/in-house-seo-vs-agency"],
  },
  {
    slug: "in-house-seo-vs-agency",
    question: "In-house SEO vs agency: which should you hire?",
    title: "In-House SEO vs Agency: Which Should You Hire?",
    metaDescription:
      "In-house SEO vs agency: cost, skills, speed and control compared, with a simple test to decide which fits your business, budget and team.",
    primaryKeyword: "in house seo vs agency",
    category: "Hiring an agency",
    readMinutes: 7,
    published: "2026-11-30",
    updated: "2026-11-30",
    answer:
      "Hire in-house SEO when you have a large site, steady daily work and the budget for a full-time salary plus tools. Hire an agency when you need several skills at once, such as technical, content and links, without building a team. Many companies combine one in-house owner with an agency for specialist work.",
    keyTakeaways: [
      "One in-house hire rarely covers technical SEO, content and links equally well.",
      "An agency brings several specialists and the paid tools for one monthly fee.",
      "In-house wins on product knowledge and speed of approvals.",
      "A hybrid model often gives the best of both.",
    ],
    sections: [
      {
        heading: "Who this guide is for",
        paragraphs: [
          "Founders, owners and marketing leads deciding whether to hire an SEO specialist or an outside team. New to the topic? Start with [what is SEO](/guides/what-is-seo). If you are comparing agencies, also read [how to choose an SEO company](/blog/how-to-choose-an-seo-company) and our guide to the [best SEO agency for the US market](/guides/best-seo-agency-usa).",
        ],
      },
      {
        heading: "In-house SEO vs agency compared",
        paragraphs: ["The trade-offs most businesses weigh."],
        table: {
          head: ["", "In-house SEO", "SEO agency"],
          rows: [
            ["Cost", "Salary, benefits and tools", "One monthly fee, tools included"],
            ["Skills", "Usually one person's strengths", "Technical, content and link specialists"],
            ["Ramp-up", "Hiring and onboarding take months", "Work starts in the first weeks"],
            ["Business knowledge", "Deep and daily", "Learned over time from your team"],
            ["Approvals", "Fast, inside the company", "Depends on your review process"],
            ["Risk if someone leaves", "Knowledge walks out", "The agency covers the account"],
          ],
        },
      },
      {
        heading: "When in-house SEO makes sense",
        paragraphs: ["An in-house hire pays off when there is enough daily work to keep a specialist busy."],
        bullets: [
          "Your site has thousands of pages or ships changes every week.",
          "SEO needs close work with developers and product teams.",
          "You can afford a full-time salary plus paid SEO tools.",
          "You already have content writers who need SEO direction.",
        ],
      },
      {
        heading: "When an agency makes sense",
        paragraphs: ["An agency is often the better fit for small and mid-sized businesses."],
        bullets: [
          "You need technical fixes, new pages and links at the same time.",
          "Your budget covers a monthly retainer but not a full-time hire.",
          "You want results reported on calls and leads without managing the work.",
          "You serve local markets where Google Business Profile work matters most.",
        ],
      },
      {
        heading: "How to decide in 4 steps",
        paragraphs: ["Use this quick test."],
        bullets: [
          "1. List the SEO work your site needs in the next 12 months: technical, content, links and local.",
          "2. Estimate the hours per month that work takes.",
          "3. Compare the full yearly cost of a hire, including tools, with a year of agency fees.",
          "4. Choose the option that covers every skill on the list, or combine an in-house owner with an agency.",
        ],
      },
      {
        heading: "The hybrid model",
        paragraphs: [
          "Many growing companies keep one person in-house who owns SEO goals and approvals, and use an agency for technical audits, content and link building. The in-house owner knows the business; the agency brings the specialists. Our [SEO consulting](/services/seo-consultant) supports in-house teams this way.",
        ],
      },
      {
        heading: "What an agency costs with us",
        paragraphs: [
          "Our prices are published: Starter is $1,500 a month and Growth is $3,500 a month, with custom Scale plans for national and multi-location brands. Every plan starts with a 90-day term and then runs month to month. See [pricing](/pricing), or check what a plan must bring in with the [SEO ROI calculator](/tools/seo-roi-calculator).",
        ],
      },
      {
        heading: "Agency results you can check",
        paragraphs: [
          "Our case studies are real Google Search Console reports from client projects delivered by our partner agency. One SaaS analytics blog earned 11.5K clicks from 314K impressions between March and May 2022. See the [SaaS analytics blog case study](/results/saas-analytics-blog) and [all case studies](/results).",
        ],
      },
    ],
    faqs: [
      { q: "Is it cheaper to hire an SEO agency or an in-house SEO?", a: "For most small and mid-sized businesses, an agency costs less than a full-time hire once you add salary, benefits and paid SEO tools. In-house becomes better value when there is enough daily SEO work to keep a specialist busy all year, usually on large sites." },
      { q: "Can one in-house SEO person do everything?", a: "Rarely. Technical SEO, content and link building are different skills, and most specialists are strong in one or two. A single hire often needs outside help for the rest, which is why many companies pair one in-house owner with an agency." },
      { q: "How do I manage an SEO agency well?", a: "Agree on targets for clicks, calls and leads, ask for a written 90-day plan and a monthly report, and name one person on your side who approves changes quickly. Slow approvals are the most common reason agency work stalls, so agree on a turnaround time for reviews at the start." },
      { q: "Should a startup hire in-house SEO?", a: "Usually not as the first marketing hire. Early on, an agency or consultant can set up the technical base, keyword plan and first pages faster. Hire in-house once SEO is a proven channel and there is steady work to own." },
      { q: "What should I ask an SEO agency before hiring?", a: "Ask to see real results such as Search Console reports, a written plan for the first 90 days, the monthly price and what it includes, the contract terms, who does the work and how they build links. Avoid anyone who guarantees rankings." },
      { q: "Can I switch from an agency to in-house later?", a: "Yes. Make sure you own your Google Search Console, Analytics, Business Profile and website accounts from day one, and ask for documentation of the work. A clean handover lets an in-house hire pick up the work without losing the history of what was changed and why." },
    ],
    related: ["/services/seo-consultant", "/guides/best-seo-agency-usa", "/guides/seo-vs-ppc", "/pricing"],
  },
];
