import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { servicePages } from "@/lib/pages";
import { breadcrumbSchema, faqSchema } from "@/lib/pages/schema";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { SplitText } from "@/components/ui/SplitText";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";
import { LeadBand } from "@/components/pages/LeadBand";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "SEO Services in the USA: Custom SEO Plans | Best SEO Company",
  description: "Professional SEO services in the USA, custom to your site: local, technical, ecommerce, link building and AI search. Free audit, plans from $1,500 a month.",
  path: "/services",
});

const HOW = [
  { t: "Free audit", b: "We crawl your site, check your Google Business Profile and compare you with the US competitors who outrank you." },
  { t: "90-day plan", b: "You get a written plan that maps keywords to pages and sets targets for traffic, calls and leads." },
  { t: "Build", b: "Technical fixes go live, pages are written or rebuilt, and link building starts." },
  { t: "Report and repeat", b: "One plain-English report a month on rankings, leads and what we do next. Month to month after 90 days." },
];

const INCLUDED = [
  { t: "Keyword research and mapping", b: "We find the searches your buyers use, group them by intent and give each group one page, so two of your pages never compete for the same term.", href: "/guides/seo-keyword-research" },
  { t: "Technical SEO", b: "Crawling, indexing, site speed, mobile layout, redirects and structured data. If Google cannot read a page, nothing else on this list helps.", href: "/services/technical-seo" },
  { t: "On-page optimization", b: "Titles, headings, internal links and answer-first copy on the pages that sell, written for people first and checked against what already ranks.", href: "/services/google-seo" },
  { t: "Local SEO and Google Business Profile", b: "Categories, services, photos, reviews and city or service area pages for businesses that want calls from the map pack.", href: "/services/local-seo" },
  { t: "Content", b: "Service pages, guides and comparisons that answer the questions buyers ask before they contact you. Every piece is tied to a keyword and a page.", href: "/services/seo-packages" },
  { t: "Link building", b: "Links earned from relevant sites through useful content and outreach. We do not buy links in bulk or use private networks.", href: "/services/link-building" },
  { t: "AI search visibility", b: "Clear answers, consistent business details and structured data so AI Overviews and assistants can understand and cite you.", href: "/services/answer-engine-optimization" },
  { t: "Reporting", b: "One plain-English report a month built on Google Search Console and analytics data: rankings, traffic, calls, leads and the next steps.", href: "/results" },
];

const FIT = [
  ["Single-location service business", "Local SEO and Google Business Profile", "Starter, $1,500 a month"],
  ["Business competing in several cities or a busy niche", "Local SEO, content and link building", "Growth, $3,500 a month"],
  ["Online store", "Ecommerce or Shopify SEO", "Growth or Scale"],
  ["Brand with many locations", "Multi-location SEO", "Scale, priced to scope"],
  ["Large or complex website", "Enterprise and technical SEO", "Scale, priced to scope"],
  ["In-house marketing team", "SEO consulting", "Priced to scope"],
  ["Agency reselling SEO", "White label SEO", "Priced to scope"],
];

const CHOOSE = [
  { t: "Published prices", b: "A good SEO services company tells you what it costs before the first call. Ours are on the pricing page." },
  { t: "Real results you can check", b: "Ask for Google Search Console screenshots, not only testimonials. We publish client Search Console reports on our results page." },
  { t: "No ranking guarantees", b: "Nobody controls Google. A company that guarantees the number one spot is guessing or using tactics that can get a site penalized." },
  { t: "A fair contract", b: "Look for a short starting term and then month to month. Ours is a 90-day start, then you can cancel any month." },
  { t: "Reports tied to leads", b: "Rankings matter only if they bring calls, forms and sales. Your report should show those, not just a list of keywords." },
  { t: "A plan for your site", b: "The best SEO services start from an audit of your site and your competitors, not a fixed list of tasks sold to everyone." },
];

const SERVICE_FAQS = [
  {
    q: "What SEO services in the US do you offer?",
    a: "Local SEO, Google Business Profile optimization, technical SEO, e-commerce and Shopify SEO, link building, SEO for AI search (AEO and GEO), multi-location and enterprise SEO, consulting, and white label SEO for agencies.",
  },
  {
    q: "How much do SEO services cost in the US?",
    a: "Our plans start at $1,500 a month for single-location businesses and $3,500 a month for companies competing in several cities. National, e-commerce and multi-location programs are priced to scope. Most US agencies charge between $1,000 and $5,000 a month for ongoing SEO.",
  },
  {
    q: "Are you a US-based SEO agency?",
    a: "Yes. The US is our home market and most of our work, so our keyword research, local SEO and reporting are built around how Americans search. We also take on businesses in a few other countries, listed on our international page.",
  },
  {
    q: "What do professional SEO services include?",
    a: "Professional SEO services cover keyword research, technical SEO, on-page optimization, local SEO and Google Business Profile work, content, link building, AI search visibility and monthly reporting. A good provider weights these to your market instead of selling the same list to every client.",
  },
  {
    q: "What makes the best SEO services company?",
    a: "Published prices, real Search Console results you can check, no ranking guarantees, a short starting term and reports that show calls and leads. Those are the standards we hold ourselves to.",
  },
  {
    q: "Do you offer SEO services across the USA?",
    a: "Yes. We work remotely with businesses in every US state, and we have location pages for states such as Texas, California and Florida and for cities such as New Orleans, Boise and Plano.",
  },
  {
    q: "Do I need every service?",
    a: "No. Most clients start with two or three, usually technical fixes, local SEO and content, and add link building or AI search work once the basics are in place. The free audit tells you where to start.",
  },
  {
    q: "How long before SEO services show results?",
    a: "Technical fixes and Google Business Profile changes can show movement within weeks. New pages usually take three to six months to build steady rankings, and competitive national keywords take longer.",
  },
  {
    q: "Do you offer custom SEO services?",
    a: "Yes. Every plan starts from an audit of your site and the competitors who outrank you, not a fixed list of tasks sold to everyone. You get a written 90-day plan that maps keywords to pages, and the monthly work follows that plan.",
  },
];

export default function ServicesHub() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }];
  const pick = [
    { need: "You want more calls from your area", answer: "Local SEO and Google Business Profile work", href: "/services/local-seo" },
    { need: "You run a small business on a tight budget", answer: "A focused small business SEO plan", href: "/services/small-business-seo" },
    { need: "Your pages aren't getting indexed or are slow", answer: "Technical SEO first", href: "/services/technical-seo" },
    { need: "You sell online", answer: "E-commerce or Shopify SEO", href: "/services/ecommerce-seo" },
    { need: "You want to show up in AI answers", answer: "Answer engine optimization", href: "/services/answer-engine-optimization" },
    { need: "You're an agency reselling SEO", answer: "White label SEO", href: "/services/white-label-seo" },
  ];
  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(SERVICE_FAQS)]} />
      <PageHero crumbs={crumbs} eyebrow={`${servicePages.length} services`} h1="SEO services in the US that grow your search traffic." intro="We're a US SEO agency. Pick one service or combine them into a plan. Every engagement starts with a free audit, so we only recommend what your site actually needs." color="pink" wide actions={<WhatsAppCta about="SEO services for my business" placement="services_hub_hero" />} />
      <section className="block" style={{ paddingTop: 20 }}>
        <div className="wrap dir-grid">
          {servicePages.map((s, i) => (
            <Reveal key={s.slug} delay={((i % 4) || undefined) as 1 | 2 | 3 | undefined}>
              <Link href={`/services/${s.slug}`} className="dir-card" style={{ ["--tc" as string]: `var(--${s.color})` }} data-cursor="Open">
                <span className="dir-cat">Service</span>
                <b>{s.name}</b>
                <span className="dir-blurb">{s.intro.split(". ")[0]}.</span>
                <i aria-hidden="true">↗</i>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="block" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["Which SEO service do you need?"]} />
            <Reveal as="p">Most US businesses need two or three of these, not all of them. Start from the problem you have today.</Reveal>
          </div>
          <div className="pick-list">
            {pick.map((x, i) => (
              <Reveal key={x.href} delay={((i % 3) || undefined) as 1 | 2 | undefined}>
                <Link href={x.href} className="pick-row" data-cursor="Open">
                  <span>{x.need}</span>
                  <b>{x.answer} <span aria-hidden="true">→</span></b>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["What professional SEO services include."]} />
            <Reveal as="p">Search engine optimization services are a set of jobs that work together. Here is what each one does and where to read more.</Reveal>
          </div>
          <div className="pick-list">
            {INCLUDED.map((x, i) => (
              <Reveal key={x.t} delay={((i % 3) || undefined) as 1 | 2 | undefined}>
                <Link href={x.href} className="pick-row" data-cursor="Open">
                  <b>{x.t}</b>
                  <span>{x.b}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Reveal className="loc-areas">
            <h2>Which SEO services fit your business?</h2>
            <p>A starting point by business type. The free audit confirms it for your site. Prices are our published plans in US dollars.</p>
            <div className="loc-tablewrap">
              <table className="loc-table">
                <thead><tr><th scope="col">Your business</th><th scope="col">Main SEO services</th><th scope="col">Usual plan</th></tr></thead>
                <tbody>{FIT.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["How to choose an SEO services company."]} />
            <Reveal as="p">Six checks that separate the best SEO services from the rest. Use them on us and on anyone else you are comparing.</Reveal>
          </div>
          <div className="pick-list">
            {CHOOSE.map((x, i) => (
              <Reveal key={x.t} delay={((i % 3) || undefined) as 1 | 2 | undefined}>
                <div className="pick-row">
                  <b>{x.t}</b>
                  <span>{x.b}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["How our SEO services work."]} />
            <Reveal as="p">The same four steps for every client, from a single-location shop to a national brand.</Reveal>
          </div>
          <ol className="how-steps">
            {HOW.map((s, i) => (
              <Reveal as="li" key={s.t} delay={(i || undefined) as 1 | 2 | 3 | undefined}>
                <span className="num" aria-hidden="true">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </Reveal>
            ))}
          </ol>
          <p className="how-more">See what each plan includes on our <Link href="/pricing">pricing page</Link>, or read <Link href="/guides/best-seo-agency-usa">how to pick the best SEO agency in the USA</Link>.</p>
          <p className="how-more">Have an in-house team that needs expert direction? See our <Link href="/services/seo-consultant">SEO consulting services</Link>. Selling online? Our <Link href="/services/ecommerce-seo">ecommerce SEO services</Link> cover category pages, product pages and Shopify. Want a fixed monthly scope? Compare our <Link href="/services/seo-packages">monthly SEO packages</Link>.</p>
        </div>
      </section>
      <FaqAccordion faqs={SERVICE_FAQS} heading="SEO services questions." />
      <LeadBand heading="Not sure which service you need?" copy="Start with a free audit. We'll tell you which two or three things will make the biggest difference." />
    </main>
  );
}
