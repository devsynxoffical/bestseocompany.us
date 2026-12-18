import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getIndustry, industryPages, servicePages } from "@/lib/pages";
import { breadcrumbSchema, faqSchema, serviceSchema, ORG_ID } from "@/lib/pages/schema";
import { site } from "@/lib/content";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";
import { SerpVisual } from "@/components/pages/SerpVisual";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { LeadBand } from "@/components/pages/LeadBand";
import { rich } from "@/components/ui/Rich";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { RankGrid } from "@/components/pages/RankGrid";
import { InlineAudit } from "@/components/pages/InlineAudit";
import { TrustStrip } from "@/components/pages/TrustStrip";
import { AnswerFacts } from "@/components/pages/AnswerFacts";
import { statePages } from "@/data/locations";
import { blogPosts } from "@/lib/pages/blog";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return industryPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getIndustry((await params).slug);
  if (!p) return {};
  return buildMetadata({ defaultImage: false, title: p.title, description: p.metaDescription, path: `/industries/${p.slug}`, keywords: [p.primaryKeyword, ...p.secondaryKeywords] });
}

const tones = ["var(--lav)", "var(--pink)", "var(--lime)", "var(--taupe)"];

/** Industry pages with a matching step-by-step checklist article. */
const CHECKLIST: Record<string, string> = {
  "plumber-seo": "Want a step-by-step version? Work through our [Plumber SEO Checklist: 21 fixes](/blog/plumber-seo-checklist).",
  "contractor-seo": "Want a step-by-step version? Most of our [21-fix trades SEO checklist](/blog/plumber-seo-checklist) applies to contractors too.",
  "electrician-seo": "Want a step-by-step version? Most of our [21-fix trades SEO checklist](/blog/plumber-seo-checklist) applies to electricians too.",
  "dental-seo": "Want a step-by-step version? Work through our [Dental SEO Checklist: 18 fixes](/blog/dental-seo-checklist).",
  "home-services-seo": "Learn how local rankings work in [How to Rank in the Google Map Pack](/blog/how-to-rank-in-google-map-pack).",
};
/** Checklist posts that go live on their scheduled date; linked only once published. */
const SCHEDULED: Record<string, [string, string]> = {
  "hvac-seo": ["hvac-seo-checklist", "Want a step-by-step version? Work through our [HVAC SEO Checklist: 15 fixes](/blog/hvac-seo-checklist)."],
  "med-spa-seo": ["med-spa-seo-checklist", "Want a step-by-step version? Work through our [Med Spa SEO Checklist: 15 ways to book more treatments](/blog/med-spa-seo-checklist)."],
  "law-firm-seo": ["law-firm-local-seo", "Focused on Google Maps? Read [Local SEO for Law Firms: How to Win the Map Pack](/blog/law-firm-local-seo)."],
  "restaurant-seo": ["restaurant-seo-checklist", "Want a step-by-step version? Work through our [Restaurant SEO Checklist](/blog/restaurant-seo-checklist)."],
  "real-estate-seo": ["real-estate-seo-tips", "Want quick wins? Read [Real Estate SEO: 12 Tips for Agents and Brokers](/blog/real-estate-seo-tips)."],
};
const checklistFor = (slug: string) => {
  const s = SCHEDULED[slug];
  return s && blogPosts.some((b) => b.slug === s[0]) ? s[1] : CHECKLIST[slug];
};

export default async function IndustryPageView({ params }: Params) {
  const p = getIndustry((await params).slug);
  if (!p) notFound();
  const path = `/industries/${p.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }, { name: `${p.name} SEO`, path }];
  const related = p.related
    .map((s) => industryPages.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => !!x)
    .map((x) => ({ href: `/industries/${x.slug}`, label: `${x.name} SEO`, kind: "Industry", blurb: x.intro.split(". ")[0] + "." }));
  const q = (i: number) => p.searches[Math.min(i, p.searches.length - 1)].query;
  const localQuery = (p.searches.find((s) => /local/i.test(s.intent)) ?? p.searches[0]).query;
  const steps = p.playbook.slice(0, 3).map((s) => s.title);
  const coreServices = ["local-seo", "technical-seo", "link-building", "answer-engine-optimization"]
    .map((s) => servicePages.find((x) => x.slug === s))
    .filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          serviceSchema({ name: `${p.name} SEO services`, description: p.metaDescription, path, serviceType: "Search engine optimization", audience: p.audience }),
          faqSchema(p.faqs),
          ...(p.updated ? [{ "@context": "https://schema.org", "@type": "WebPage", name: p.title, url: `${site.url}${path}`, dateModified: p.updated, isPartOf: { "@id": `${site.url}/#website` }, publisher: { "@id": ORG_ID } }] : []),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow={`SEO for ${p.audience}`}
        h1={p.h1}
        intro={p.intro}
        color={p.color}
        actions={
          <>
            <MagneticLink href="#audit" arrow>Get a free {p.name.toLowerCase()} SEO audit</MagneticLink>
            <Link href="/pricing" className="btn ghost">See pricing</Link>
            <WhatsAppCta about={`SEO for ${p.audience}`} placement="industry_hero" />
          </>
        }
        aside={<SerpVisual searches={p.searches} business={`Your ${p.name} business`} />}
      />

      {/* AEO answer + GEO key facts */}
      <AnswerFacts
        q={`What is SEO for ${p.audience}?`}
        updated={p.updated ? new Date(`${p.updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : undefined}
        a={p.answer ?? `SEO for ${p.audience} is the work that gets your business found on Google and in the map pack for searches like "${q(0)}", "${q(1)}" and "${q(2)}". Our first three steps for ${p.audience}: ${steps.join("; ")}. It covers your Google Business Profile, service and location pages, reviews, technical fixes and links${p.compliance ? ", written to the advertising rules of your profession" : ""}. Best SEO Company plans start at $1,500 a month. Profile and review fixes often show in weeks; new pages usually take three to six months.`}
        extra={p.partnerNote ?? checklistFor(p.slug)}
        facts={[
          { k: "Who it's for", v: p.audience.charAt(0).toUpperCase() + p.audience.slice(1) },
          { k: "Starting price", v: "From $1,500 a month", href: "/pricing" },
          { k: "Timeline", v: "Weeks for profile fixes, 3 to 6 months for new pages" },
          { k: "First steps", v: steps.join("; ") },
          { k: "Searches we target", v: p.searches.slice(0, 4).map((s) => s.query).join("; ") },
          { k: "Where we work", v: `All 50 states, including ${statePages().map((s) => s.name).join(" and ")}`, href: "/locations" },
          { k: "Proof", v: "Real Search Console case studies", href: "/results" },
        ]}
      />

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
                  <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
                </table>
              </Reveal>
            )}
          </div>
        </section>
      ))}

      {/* Challenges */}
      <section className="block" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[`Why ${p.audience} find SEO hard.`]} />
            <Reveal as="p">{p.challengesIntro ? rich(p.challengesIntro) : <>Every industry has its own search problems. These are the ones we solve first for {p.audience}.</>}</Reveal>
          </div>
          <div className="cards4">
            {p.challenges.map((c, i) => (
              <Reveal key={c.title} delay={(i || undefined) as 1 | 2 | 3 | undefined} className="icard" style={{ ["--tc" as string]: tones[i % 4] }}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive local rank grid */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap rg-wrap">
          <div>
            <Reveal as="span" variant="left" className="label eyebrow">See it on the map</Reveal>
            <SplitText parts={["Win the map pack across your whole area."]} />
            <Reveal as="p" className="lead-p">
              {p.mapPackCopy ? rich(p.mapPackCopy) : <>Ranking first next door to your office isn&apos;t enough. Customers search from every neighborhood you serve, and the map pack changes block by block. We track your position across a grid of points, then work on the areas where you&apos;re invisible.</>}
            </Reveal>
            <Reveal as="p" className="lead-p">The example below tracks &ldquo;{localQuery}&rdquo;. Toggle it to see what a stronger local presence looks like for {p.audience}.</Reveal>
          </div>
          <Reveal variant="scale"><RankGrid business={`a ${p.name.toLowerCase()} business`} query={(p.searches.find((s) => /local/i.test(s.intent)) ?? p.searches[0]).query} /></Reveal>
        </div>
      </section>

      {/* Searches */}
      <section className="block searches-sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["What your customers type into Google."]} />
            <Reveal as="p">We build pages that answer these searches, so you show up at the moment someone is ready to call or book.</Reveal>
          </div>
          <div className="qlist">
            {p.searches.map((s, i) => (
              <Reveal as="div" key={s.query} variant="tilt" delay={((i % 4) || undefined) as 1 | 2 | 3 | undefined} className="qpill">
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M15 15l6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
                <span>{s.query}</span>
                <em>{s.intent}</em>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Playbook */}
      <section className="block process" id="process">
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[`Our ${p.name.toLowerCase()} SEO playbook.`]} style={{ color: "var(--paper)" }} />
            <Reveal as="p">The order we work in for {p.audience}. Each step builds on the one before it.</Reveal>
          </div>
          <ol className="steps" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {p.playbook.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i || undefined) as 1 | 2 | 3 | undefined} className="step on">
                <span className="num" aria-hidden="true">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Mid-page lead capture */}
      <section className="block" style={{ paddingTop: 80, paddingBottom: 20 }}>
        <div className="wrap">
          <Reveal variant="up">
            <InlineAudit
              heading={`Get a free ${p.name.toLowerCase()} SEO audit.`}
              copy={`We'll compare your site and Google Business Profile with the ${p.audience} who outrank you, and send the fixes that matter most.`}
              color={p.color}
              points={[`Where you rank for "${localQuery}" today`, `Who wins "${q(1)}" and why`, `Technical issues holding your ${p.name.toLowerCase()} pages back`, `Your top five fixes for ${p.audience}, ranked by impact`]}
            />
          </Reveal>
        </div>
      </section>

      {/* Quick wins + compliance */}
      <section className="block" style={{ paddingTop: 80 }}>
        <div className="wrap wins-grid">
          <div>
            <Reveal as="span" variant="left" className="label eyebrow">Quick wins</Reveal>
            <SplitText parts={["Five things you can fix this month."]} />
            {p.compliance && (
              <Reveal className="callout">
                <b>Compliance note</b>
                <p>{p.compliance}</p>
              </Reveal>
            )}
          </div>
          <ul className="wins">
            {p.quickWins.map((w, i) => (
              <Reveal as="li" key={w} delay={(i ? Math.min(i, 4) : undefined) as 1 | 2 | 3 | 4 | undefined}>
                <span className="wcheck" aria-hidden="true">✓</span>
                <span>{w}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Real client result (only when the owner has supplied verified numbers) */}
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

      {/* Local proof */}
      {p.localProof && (
        <section className="block" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <SplitText parts={["Local proof you'll see every month."]} />
              <Reveal as="p">Rankings alone don&apos;t pay the bills. Each month your report shows these numbers for your service area, so you can see what SEO brings in.</Reveal>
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

      {/* Trust (the generic month-by-month timeline lives on the service pages, not on every industry page) */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap"><TrustStrip /></div>
      </section>

      {/* Services used */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[`What's included for ${p.audience}.`]} />
            <Reveal as="p">{p.includedCopy ? rich(p.includedCopy) : "Every plan is built from these services, weighted to what moves the needle in your market."}</Reveal>
          </div>
          <div className="svc-row">
            {coreServices.map((s, i) => (
              <Reveal key={s.slug} delay={(i || undefined) as 1 | 2 | 3 | undefined}>
                <Link href={`/services/${s.slug}`} className="svc-chip" style={{ ["--tc" as string]: `var(--${s.color})` }} data-cursor="Open">
                  <b>{s.name}</b>
                  <i aria-hidden="true">↗</i>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion faqs={p.faqs} heading={`${p.name} SEO questions.`} />
      <RelatedLinks heading="Related industries" items={related} />
      <LeadBand heading={`Find out where your ${p.name.toLowerCase()} business ranks.`} copy={`Send us your website. A strategist will audit it against the ${p.name.toLowerCase()} competitors in your area and send you the top fixes.`} color={p.color} />
    </main>
  );
}
