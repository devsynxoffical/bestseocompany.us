import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, servicePages } from "@/lib/pages";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/pages/schema";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { LeadBand } from "@/components/pages/LeadBand";
import { rich } from "@/components/ui/Rich";
import { AnswerFacts } from "@/components/pages/AnswerFacts";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { RankGrid } from "@/components/pages/RankGrid";
import { InlineAudit } from "@/components/pages/InlineAudit";
import { Timeline } from "@/components/pages/Timeline";
import { TrustStrip } from "@/components/pages/TrustStrip";
import { plans } from "@/lib/content";

const LOCAL_SERVICES = ["local-seo", "google-business-profile-seo", "multi-location-seo", "small-business-seo"];

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getService((await params).slug);
  if (!p) return {};
  return buildMetadata({ defaultImage: false, title: p.title, description: p.metaDescription, path: `/services/${p.slug}`, keywords: [p.primaryKeyword, ...p.secondaryKeywords] });
}

const tones = ["var(--lav)", "var(--pink)", "var(--lime)", "var(--taupe)"];

const SERVICE_Q: Record<string, string> = {
  "seo-packages": "What is included in an SEO package?",
  "seo-consultant": "What does an SEO consultant do?",
  "white-label-seo": "What is white label SEO?",
  "link-building": "What is link building in SEO?",
  "google-seo": "How do you rank higher on Google?",
  "answer-engine-optimization": "What is answer engine optimization (AEO)?",
  "generative-engine-optimization": "What is generative engine optimization (GEO)?",
};
/** Direct 50 to 75 word answers (AEO). Written separately so they do not repeat the "explained" copy below. */
const SERVICE_A: Record<string, string> = {
  "local-seo": "Local SEO is the work that gets a business into Google's map pack and local results for searches like \"near me\" or a service plus a town. It covers your Google Business Profile, reviews, citations, location and service pages, and local links. Google ranks local results on relevance, distance and prominence, so the work improves the first and third.",
  "technical-seo": "Technical SEO makes sure search engines can crawl, render and index your site, and that pages load fast on phones. It covers site structure, internal links, redirects, canonical tags, sitemaps, Core Web Vitals, JavaScript rendering and structured data. When it is broken, good content does not rank; when it is fixed, every other SEO task works better.",
  "google-seo": "You rank higher on Google by matching what searchers want better than the pages above you. That means one clear page per topic with a direct answer, fast and crawlable pages, links from relevant sites, and for local searches a complete Google Business Profile with steady reviews. Most sites gain the most from fixing technical issues and thin pages first.",
  "link-building": "Link building is earning links from other websites to yours. Google treats relevant links from trusted sites as votes of confidence, so they help pages rank. Safe link building means links from real sites in your industry or area, through digital PR, useful content, partnerships and local sponsorships, never bought link packages from sites that exist only to sell links.",
  "google-business-profile-seo": "Google Business Profile SEO is optimizing your free Google listing so it shows in the map pack and Google Maps. It covers the right primary and secondary categories, service areas, services, hours, photos, posts, questions and reviews. For most local businesses the profile brings more calls than the website, so it is usually the first thing we fix.",
  "small-business-seo": "Small business SEO is search optimization sized for smaller budgets and teams. It focuses on the few searches most likely to bring customers: your main services, your town and your brand. The work is usually a Google Business Profile, a page per core service, technical fixes, reviews and local links, with one plain report a month on calls and leads.",
  "multi-location-seo": "Multi-location SEO helps every branch of a business rank in its own area. Each location needs a verified Google Business Profile, a unique location page with real local detail, consistent name, address and phone data everywhere, and its own reviews. Done well, each location competes in its own map pack instead of the brand competing with itself.",
  "ecommerce-seo": "E-commerce SEO gets category and product pages ranking for the searches shoppers use before they buy. It covers site structure and faceted navigation, category copy, product titles and descriptions, product schema, duplicate content from variants, page speed and links. Category pages usually win the biggest searches, so they come first, then products and buying guides.",
  "shopify-seo": "Shopify SEO fixes the parts of Shopify that hold stores back in Google: duplicate collection and product URLs, thin collection pages, slow apps and themes, missing structured data and weak internal linking. It then builds collection copy, product content and links. Shopify handles the basics well, so the gains come from structure, content and speed.",
  "enterprise-seo": "Enterprise SEO is search optimization for large sites with thousands of pages, many teams and complex technology. It focuses on templates rather than single pages, crawl budget, international and multi-brand setups, governance so releases do not break SEO, and reporting tied to revenue. The work is as much process and stakeholder management as it is optimization.",
  "answer-engine-optimization": "Answer engine optimization (AEO) is shaping your content so Google AI Overviews, featured snippets, voice assistants and AI chat tools use it as the answer. It means question-based headings, a direct 40 to 80 word answer at the top, clear facts, FAQ and Organization schema, and pages that are easy to crawl. It builds on SEO rather than replacing it.",
  "generative-engine-optimization": "Generative engine optimization (GEO) is the work that gets your brand mentioned and cited in answers from ChatGPT, Gemini, Perplexity and Copilot. AI tools favor brands they can confirm across many sources, so GEO combines quotable content on your site with consistent profiles, reviews, directory listings and mentions elsewhere. Bing indexing matters because ChatGPT search relies on it.",
  "seo-packages": "An SEO package is a monthly plan with set deliverables. A good one lists exactly what you get: an audit and keyword plan, technical fixes, a number of new or improved pages, link building, Google Business Profile work for local businesses, and a monthly report on rankings, calls and leads. Compare packages on deliverables and contract terms, not the price alone.",
  "seo-consultant": "An SEO consultant reviews your site and search performance, finds what is holding you back and tells your team what to fix and in what order. Consultants run audits, keyword and competitor research, technical reviews and content plans, and they train in-house teams. Unlike a full agency retainer, your team or developers usually do the hands-on work.",
  "white-label-seo": "White label SEO is SEO work done by one company and sold by an agency under its own brand. The agency keeps the client relationship and pricing; the white label partner does the audits, content, technical fixes, links and reports, branded as the agency's. It lets marketing and web agencies offer SEO without hiring a full in-house team.",
};
const SERVICE_EXTRA: Record<string, string> = {
  "local-seo": "See the step-by-step version in [How to Rank in the Google Map Pack](/blog/how-to-rank-in-google-map-pack), or find your state on our [locations page](/locations).",
  "small-business-seo": "Not sure it is worth it? Read [how long SEO takes for a small business](/blog/how-long-does-seo-take).",
  "answer-engine-optimization": "Compare tools in [SEO tools to improve AEO](/guides/seo-tools-for-aeo), or read [how to choose an SEO agency for AEO](/guides/choose-seo-agency-for-aeo).",
  "generative-engine-optimization": "See what to look for in [AI SEO services](/guides/ai-seo-services), or how AI answers treat local firms in [AI Overviews for local businesses](/blog/ai-overviews-local-businesses).",
};

export default async function ServicePageView({ params }: Params) {
  const p = getService((await params).slug);
  if (!p) notFound();
  const path = `/services/${p.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: p.name, path }];
  const related = p.related
    .map((s) => servicePages.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => !!x)
    .map((x) => ({ href: `/services/${x.slug}`, label: x.name, kind: "Service", blurb: x.intro.split(". ")[0] + "." }));

  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), serviceSchema({ name: p.name, description: p.metaDescription, path, serviceType: p.name, offers: plans.filter((x) => x.monthly).map((x) => ({ name: `${p.name}: ${x.name} plan`, price: x.monthly as number })) }), faqSchema(p.faqs)]} />
      <PageHero
        crumbs={crumbs}
        eyebrow="SEO service"
        h1={p.h1}
        intro={p.intro}
        color={p.color}
        actions={
          <>
            <MagneticLink href="#audit" arrow>Get a free audit</MagneticLink>
            <Link href="/pricing" className="btn ghost">See pricing</Link>
            <WhatsAppCta about={`${p.name} for my business`} placement="service_hero" />
          </>
        }
        aside={
          <div className="kpi-card" aria-label="What we report on">
            <span className="label">What we report on</span>
            <ul>
              {p.metrics.map((m, i) => (
                <li key={m} style={{ animationDelay: `${0.4 + i * 0.12}s` }}>
                  <span className="kpi-dot" style={{ background: tones[i % 4] }} />
                  {m}
                </li>
              ))}
            </ul>
            <div className="kpi-spark" aria-hidden="true">
              <svg viewBox="0 0 300 80" preserveAspectRatio="none"><path pathLength={1} d="M0 72 L40 66 L80 60 L120 52 L160 40 L200 34 L240 20 L300 8" fill="none" stroke="#111" strokeWidth="3" /></svg>
            </div>
          </div>
        }
      />

      <AnswerFacts
        q={SERVICE_Q[p.slug] ?? `What is ${p.name.toLowerCase().includes("seo") ? p.name : `${p.name} for SEO`}?`}
        a={`${SERVICE_A[p.slug] ?? p.whatItIs[0].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(". ").slice(0, 2).join(". ").replace(/\.?$/, ".")} Best SEO Company ${p.slug === "seo-packages" ? "plans are $1,500 a month (Starter) and $3,500 a month (Growth), with custom Scale plans" : "plans start at $1,500 a month"}, month to month after a 90-day start.`}
        extra={SERVICE_EXTRA[p.slug]}
        facts={[
          { k: "Who it's for", v: p.whoFor[0] },
          { k: "Starting price", v: "From $1,500 a month", href: "/pricing" },
          { k: "Deliverables", v: p.deliverables.slice(0, 3).map((d) => d.title).join(", ") },
          { k: "We report on", v: p.metrics.slice(0, 3).join(", ") },
          { k: "Contract", v: "90-day start, then month to month" },
          { k: "Proof", v: "Real Search Console case studies", href: "/results" },
        ]}
      />

      <section className="block" style={{ paddingTop: 40 }}>
        <div className="wrap two-col">
          <div>
            <Reveal as="span" variant="left" className="label eyebrow">What it is</Reveal>
            <SplitText parts={[`${p.name}, explained.`]} />
            {p.whatItIs.map((t) => <Reveal as="p" key={t.slice(0, 20)} className="lead-p">{rich(t)}</Reveal>)}
            {p.explainNote && (
              <>
                <Reveal as="h3" className="note-h">{p.explainNote.heading}</Reveal>
                <Reveal as="p" className="lead-p">{rich(p.explainNote.body)}</Reveal>
              </>
            )}
          </div>
          <Reveal className="who-box" variant="right">
            <b>Who it's for</b>
            <ul>{p.whoFor.map((w) => <li key={w}>{w}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap"><TrustStrip /></div>
      </section>

      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["What you get."]} />
            <Reveal as="p">Concrete deliverables, not vague promises. You'll see each one in your monthly report.</Reveal>
          </div>
          <div className="cards3">
            {p.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={((i % 3) || undefined) as 1 | 2 | undefined} className="icard" style={{ ["--tc" as string]: tones[i % 4] }}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </Reveal>
            ))}
          </div>
          {p.costNote && (
            <Reveal className="cost-note">
              <h3>{p.costNote.heading}</h3>
              <p>{rich(p.costNote.body)}</p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="block" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <Reveal>
            <InlineAudit
              heading={`See what ${p.name.toLowerCase()} would change for you.`}
              copy="Send your website. A strategist will audit it and show you exactly where this service would make the biggest difference."
              color={p.color}
              points={["A 40-point review of your site", "Competitor comparison for your market", "Your top five fixes, ranked by impact", "A video walkthrough, not a sales pitch"]}
            />
          </Reveal>
        </div>
      </section>

      {p.extraSections?.map((s) => (
        <section key={s.heading} className="block ix-sec" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <SplitText parts={[s.heading]} />
            </div>
            <Reveal as="p" className="lead-p">{rich(s.body)}</Reveal>
            {s.steps && <ol className="ix-steps">{s.steps.map((x) => <li key={x.slice(0, 30)}>{rich(x)}</li>)}</ol>}
            {s.table && (
              <Reveal className="g-table">
                <table>
                  <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{rich(c)}</th> : <td key={i}>{rich(c)}</td>))}</tr>)}</tbody>
                </table>
              </Reveal>
            )}
          </div>
        </section>
      ))}

      {LOCAL_SERVICES.includes(p.slug) && (
        <section className="block" style={{ paddingTop: 10 }}>
          <div className="wrap rg-wrap">
            <div>
              <Reveal as="span" variant="left" className="label eyebrow">See it on the map</Reveal>
              <SplitText parts={["Rank across your whole service area."]} />
              <Reveal as="p" className="lead-p">{p.serviceAreaCopy ? rich(p.serviceAreaCopy) : "The map pack changes from one neighborhood to the next. We measure your position on a grid of points and fix the gaps. Toggle the example to see the difference."}</Reveal>
            </div>
            <Reveal variant="scale"><RankGrid business="your business" query="service near me" /></Reveal>
          </div>
        </section>
      )}

      <section className="block process">
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["How we deliver it."]} style={{ color: "var(--paper)" }} />
            <Reveal as="p">Four steps, in order. You'll know what's happening and why at every stage.</Reveal>
          </div>
          <ol className="steps" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {p.process.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i || undefined) as 1 | 2 | 3 | undefined} className="step on">
                <span className="num" aria-hidden="true">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 80 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["Your first six months."]} />
            <Reveal as="p">{p.timelineCopy ? rich(p.timelineCopy) : "What we work on at each stage, and the outcome you should expect."}</Reveal>
          </div>
          <Reveal><Timeline /></Reveal>
        </div>
      </section>

      {p.caseResult && (
        <section className="block" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <Reveal className="case-result">
              <span className="label">Client result</span>
              <b className="case-metric">{p.caseResult.metric}</b>
              <h3>{p.caseResult.client}, {p.caseResult.location}</h3>
              <p>{p.caseResult.summary}</p>
              <span className="case-period">{p.caseResult.period}</span>
            </Reveal>
          </div>
        </section>
      )}

      {p.localProof && (
        <section className="block" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <SplitText parts={["The proof in every report."]} />
              <Reveal as="p">Each month you see these numbers, so you can judge the work by what it brings in, not by how busy we look.</Reveal>
            </div>
            <div className="proof-grid">
              {p.localProof.map((x, i) => (
                <Reveal key={x.title} delay={(i || undefined) as 1 | 2 | 3 | undefined} className="proof-card">
                  <span className="proof-n" aria-hidden="true">0{i + 1}</span>
                  <h3>{x.title}</h3>
                  <p>{x.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqAccordion faqs={p.faqs} heading={`${p.name} questions.`} />
      <RelatedLinks heading="Related services" items={related} />
      <LeadBand heading="See what this would do for your site." copy="Send us your website. We'll audit it and show you where this service would make the biggest difference." color={p.color} />
    </main>
  );
}
