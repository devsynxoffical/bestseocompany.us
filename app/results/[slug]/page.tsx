import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/content";
import { breadcrumbSchema, ORG_ID } from "@/lib/pages/schema";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { RESULTS_DISCLOSURE, gscAlt, gscNum, gscResults } from "@/lib/results";
import { caseSlugForResult } from "@/lib/case-studies";

const OWN_DISCLOSURE = "This is our own website's Google Search Console report, not client work. Every figure is shown exactly as Google reports it.";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { LeadBand } from "@/components/pages/LeadBand";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return buildMetadata({ title: c.title, description: c.metaDescription, path: `/results/${c.slug}`, type: "article", keywords: ["seo case study", c.r.own ? "new website seo" : `${c.r.client.toLowerCase()} seo`, "google search console results"] });
}


export default async function CaseStudyPage({ params }: Params) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const { r } = c;
  const path = `/results/${c.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Results", path: "/results" }, { name: r.client, path }];
  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  // Simple comparisons with every other report we publish (numbers exactly as Google shows them).
  const pool = gscResults.filter((x) => x.id !== r.id);
  const rankOf = (val: number, key: "ctr" | "position" | "clicks", lowerIsBetter = false) =>
    1 + pool.filter((x) => (lowerIsBetter ? gscNum(x[key]) < val : gscNum(x[key]) > val)).length;
  const ctrRank = rankOf(gscNum(r.ctr), "ctr");
  const posRank = rankOf(gscNum(r.position), "position", true);
  const clickRank = rankOf(gscNum(r.clicks), "clicks");
  const perClick = gscNum(r.impressions) / gscNum(r.clicks);
  const total = pool.length + 1;
  const nearest = [...pool].sort((a, b) => Math.abs(gscNum(a.ctr) - gscNum(r.ctr)) - Math.abs(gscNum(b.ctr) - gscNum(r.ctr))).slice(0, 2);
  const ord = (n: number) => (n === 1 ? "highest" : `${n}${n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : n % 10 === 1 && n !== 11 ? "st" : "th"} highest`);
  const ordPos = (n: number) => (n === 1 ? "best" : `${n}${n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : n % 10 === 1 && n !== 11 ? "st" : "th"} best`);
  const more = [1, 2, 3].map((k) => caseStudies[(idx + k) % caseStudies.length]);
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: c.h1, description: c.metaDescription,
    image: `${site.url}${r.img}`, url: `${site.url}${path}`, mainEntityOfPage: `${site.url}${path}`,
    datePublished: c.published ?? "2026-11-24", dateModified: c.published ?? "2026-11-25", inLanguage: "en-US",
    author: { "@type": "Organization", "@id": ORG_ID, name: site.name }, publisher: { "@id": ORG_ID },
    about: "Search engine optimization results",
  };

  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), article]} />
      <PageHero crumbs={crumbs} eyebrow={`Case study · ${r.period}`} h1={c.h1} intro={r.own ? OWN_DISCLOSURE : RESULTS_DISCLOSURE} color="lime" wide actions={<WhatsAppCta placement="case_study_hero" about="getting results like this for my business" />} />

      {/* Key numbers + report */}
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <Reveal className="cs-kpis">
            <div className="on"><span>Clicks</span><b>{r.clicks}</b></div>
            <div><span>Impressions</span><b>{r.impressions}</b></div>
            <div><span>CTR</span><b>{r.ctr}</b></div>
            <div><span>Avg. position</span><b>{r.position}</b></div>
          </Reveal>
          <Reveal as="figure" className="cs-shot">
            <img src={r.img} width={r.width} height={r.height} alt={gscAlt(r)} />
            <figcaption>Google Search Console, Performance report. {r.period}. Shown exactly as Google reports it.</figcaption>
          </Reveal>
          {c.extra.map((x) => (
            <Reveal as="figure" className="cs-shot" key={x.id}>
              <img src={x.img} width={x.width} height={x.height} alt={gscAlt(x)} loading="lazy" decoding="async" />
              <figcaption>Same site, {x.period}: {x.clicks} clicks, {x.impressions} impressions, {x.ctr} CTR, average position {x.position}. Shown exactly as Google reports it.</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Answer block */}
      <section className="block" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <Reveal className="loc-answer">
            <h2>What did this site get from Google?</h2>
            <p>{c.inShort}</p>
            {r.note && <span className="loc-updated">{r.note}</span>}
          </Reveal>
        </div>
      </section>

      {/* What the report shows */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["What the report shows."]} />
            <Reveal as="p">Read straight from the numbers and the chart. Where we do simple math, like clicks per day, we say so.</Reveal>
          </div>
          <div className="loc-notes">
            {c.insights.map((n, i) => (
              <Reveal key={n.title} delay={((i % 2) || undefined) as 1 | undefined} className="loc-note">
                <span className="loc-n">0{i + 1}</span>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Simple comparison with the other published reports */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[r.own ? "How our own site compares." : `How this ${r.client.toLowerCase()} compares.`]} />
            <Reveal as="p">Simple math against our other {total - 1} published reports; periods differ.</Reveal>
          </div>
          <Reveal className="g-table">
            <table>
              <thead><tr><th scope="col">Measure</th><th scope="col">This report</th><th scope="col">Place among {total} reports</th></tr></thead>
              <tbody>
                <tr><th scope="row">Click-through rate</th><td>{r.ctr}</td><td>{ord(ctrRank)}</td></tr>
                <tr><th scope="row">Average position</th><td>{r.position}</td><td>{ordPos(posRank)}</td></tr>
                <tr><th scope="row">Clicks in the period</th><td>{r.clicks} ({r.period})</td><td>{ord(clickRank)}</td></tr>
                <tr><th scope="row">Impressions for each click</th><td>about {perClick >= 10 ? Math.round(perClick).toLocaleString("en-US") : perClick.toFixed(1)} ({r.impressions} divided by {r.clicks})</td><td>Lower means searchers chose the site more often</td></tr>
              </tbody>
            </table>
          </Reveal>
          <Reveal as="p" className="lead-p">Closest click-through rates: {nearest.map((x, i) => {
            const s = caseSlugForResult(x.id);
            const label = `${x.client.toLowerCase()} (${x.ctr}, ${x.period})`;
            return <span key={x.id}>{i ? " and " : ""}{s && s !== c.slug ? <Link href={`/results/${s}`}>{label}</Link> : label}</span>;
          })}.</Reveal>
        </div>
      </section>

      {/* Work details only when verified by the owner */}
      {c.approach && (
        <section className="block" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head"><SplitText parts={["What was done."]} /></div>
            <ul className="cs-approach">{c.approach.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </section>
      )}

      {/* How to read + disclosure */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap cs-two">
          <Reveal className="cs-read">
            <h2>Reading the numbers</h2>
            <p>New to Search Console? <Link href="/results#how-to-read">See what clicks, impressions, CTR and average position mean</Link>, with every report side by side.</p>
          </Reveal>
          <Reveal className="cs-note">
            <h2>What we can share</h2>
            {r.own ? (
              <p>This is our own website&apos;s report, not client work. We publish it so you can see what the first weeks of a new site look like in Search Console, clicks included, exactly as Google reports them.</p>
            ) : (
              <p>Client name and work details stay private, as noted above.</p>
            )}
            <p>Want to know what a plan like this would look like for your site? <Link href="/free-seo-audit">Start with a free 40-point audit</Link> or <Link href="/pricing">see our pricing</Link>.</p>
            <p className="cs-rel">Related: {c.related.map((l, i) => <span key={l.href}>{i ? ", " : ""}<Link href={l.href}>{l.label}</Link></span>)}</p>
          </Reveal>
        </div>
      </section>

      <RelatedLinks heading="More case studies" items={more.map((m) => ({ href: `/results/${m.slug}`, label: m.h1, kind: `${m.r.clicks} clicks` }))} />
      <LeadBand heading="Want results like these?" copy="Send us your website. We'll audit it for free and show you where your search traffic can grow." />
    </main>
  );
}
