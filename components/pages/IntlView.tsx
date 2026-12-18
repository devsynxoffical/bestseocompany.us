import Link from "next/link";
import { site, plans } from "@/lib/content";
import { industryPages } from "@/lib/pages";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/pages/schema";
import { intlPath, type IntlPage } from "@/data/international-types";
import { getIntl, intlCities } from "@/data/international";
import { INTL_TABLES } from "@/data/intl-tables";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedLinks, type RelatedItem } from "@/components/pages/RelatedLinks";
import { LeadBand } from "@/components/pages/LeadBand";
import { GscResults } from "@/components/sections/GscResults";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

const tones = ["var(--lav)", "var(--pink)", "var(--lime)", "var(--taupe)"];

/** Service schema with areaServed. No LocalBusiness: we have no office in these places. */
export function intlServiceSchema(p: IntlPage) {
  const url = `${site.url}${intlPath(p)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `SEO services in ${p.name}`,
    serviceType: "Search engine optimization",
    description: p.metaDescription,
    url,
    provider: { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url },
    areaServed: p.kind === "country"
      ? { "@type": "Country", name: p.country }
      : { "@type": p.kind === "city" ? "City" : "AdministrativeArea", name: p.name, containedInPlace: { "@type": "Country", name: p.country } },
    offers: plans.filter((x) => x.monthly).map((x) => ({
      "@type": "Offer", name: `${x.name} SEO plan`, price: x.monthly, priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price: x.monthly, priceCurrency: "USD", unitText: "MONTH" },
    })),
  };
}

export function IntlView({ p }: { p: IntlPage }) {
  const path = intlPath(p);
  const parent = p.parent ? getIntl(p.parent) : undefined;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "International", path: "/international" },
    ...(parent ? [{ name: parent.name, path: intlPath(parent) }] : []),
    { name: p.name, path },
  ];
  const table = p.kind === "city" ? INTL_TABLES[p.slug] : undefined;
  const industries = p.industries.map((m) => ({ ...m, page: industryPages.find((x) => x.slug === m.slug) })).filter((m) => m.page);
  const cities = p.kind === "country" ? intlCities(p.slug) : [];
  const related: RelatedItem[] = [
    ...(parent ? [{ href: intlPath(parent), label: `SEO company in ${parent.short}`, kind: "Country" }] : []),
    ...cities.map((c) => ({ href: intlPath(c), label: `SEO company in ${c.name}`, kind: c.kind === "city" ? "City" : "Region" })),
    { href: "/international", label: "SEO services by country", kind: "International" },
    { href: "/locations", label: "SEO services in the United States", kind: "USA" },
    ...industries.slice(0, 2).map((m) => ({ href: `/industries/${m.slug}`, label: `${m.page!.name} SEO`, kind: "Industry" })),
  ];

  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), intlServiceSchema(p), faqSchema(p.faqs)]} />
      <PageHero
        crumbs={crumbs}
        eyebrow={p.kind !== "country" ? `SEO in ${p.name}, ${p.country}` : `SEO in ${p.name}`}
        h1={p.h1}
        intro={p.marketIntro}
        color="lime"
        wide
        actions={
          <>
            <Link href="/free-seo-audit" className="btn">Get a free audit <span className="arrow" aria-hidden="true">↗</span></Link>
            <Link href="/pricing" className="btn ghost">See pricing</Link>
            <WhatsAppCta about={`SEO for my business in ${p.name}`} placement="location_hero" />
          </>
        }
      />

      {/* Answer block */}
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <Reveal className="loc-answer">
            <h2>What does an SEO company in {p.short} do for your business?</h2>
            <p>{p.answer}</p>
            <span className="loc-updated">Updated {new Date(p.updated + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
          </Reveal>
        </div>
      </section>

      {/* Local market, sourced */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[`The ${p.short} market in numbers.`]} />
            <Reveal as="p">Public data on the businesses competing for the same searches as you. Each figure links to its source.</Reveal>
          </div>
          <div className="loc-facts">
            {p.facts.map((f, i) => (
              <Reveal key={f.stat + i} delay={((i % 3) || undefined) as 1 | 2 | undefined} className="loc-fact" style={{ ["--tc" as string]: tones[i % 4] }}>
                <b>{f.stat}</b>
                <p>{f.text}</p>
                <a href={f.source.url} target="_blank" rel="noopener noreferrer" className="loc-src">Source: {f.source.label}</a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {table && (
        <section className="block" style={{ paddingTop: 8 }}>
          <div className="wrap">
            <Reveal className="loc-areas">
              <h2>{table.title}</h2>
              <p>{table.intro}</p>
              <div className="loc-tablewrap">
                <table className="loc-table">
                  <thead><tr>{table.cols.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
                  <tbody>{table.rows.map(([n, ...v]) => <tr key={n}><th scope="row">{n}</th>{v.map((x, i) => <td key={i}>{typeof x === "number" ? x.toLocaleString("en-US") : x}</td>)}</tr>)}</tbody>
                </table>
              </div>
              {table.sizes && (
                <>
                  <h3 style={{ marginTop: 24 }}>{table.sizesTitle ?? "Enterprises by number of employees"}</h3>
                  <div className="loc-tablewrap">
                    <table className="loc-table">
                      <thead><tr><th scope="col">{table.sizesCols?.[0] ?? "Size band"}</th><th scope="col">{table.sizesCols?.[1] ?? "Enterprises"}</th></tr></thead>
                      <tbody>{table.sizes.map(([n, v]) => <tr key={n}><th scope="row">{n}</th><td>{v.toLocaleString("en-US")}</td></tr>)}</tbody>
                    </table>
                  </div>
                </>
              )}
              <div style={{ display: "grid", gap: 6, justifyItems: "start" }}>
              <a href={table.source.url} target="_blank" rel="noopener noreferrer" className="loc-src">Source: {table.source.label}</a>
              {table.source2 && <a href={table.source2.url} target="_blank" rel="noopener noreferrer" className="loc-src">Source: {table.source2.label}</a>}
              {table.sizesSource && <a href={table.sizesSource.url} target="_blank" rel="noopener noreferrer" className="loc-src">Source for the second table: {table.sizesSource.label}</a>}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Industries */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[`Industries we serve in ${p.short}.`]} />
            <Reveal as="p">{p.industriesNote ?? `Matched to the sectors with the most businesses in ${p.short}.`}</Reveal>
          </div>
          <div className="loc-inds">
            {industries.map((m, i) => (
              <Reveal key={m.slug} delay={(i || undefined) as 1 | 2 | undefined}>
                <Link href={`/industries/${m.slug}`} className="loc-ind" style={{ ["--tc" as string]: tones[i % 4] }}>
                  <span className="loc-ind-k">Industry</span>
                  <b>{m.page!.name} SEO</b>
                  <p>{m.why}</p>
                  <span className="loc-ind-go">See {m.page!.name.toLowerCase()} SEO <span aria-hidden="true">→</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Local search behavior */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[`How customers in ${p.short} search.`]} />
            <Reveal as="p">What we plan around when we build an SEO program for a business in {p.short}.</Reveal>
          </div>
          <div className="loc-notes">
            {p.searchNotes.map((n, i) => (
              <Reveal key={n.title} delay={((i % 2) || undefined) as 1 | undefined} className="loc-note">
                <span className="loc-n">0{i + 1}</span>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["What you get."]} />
            <Reveal as="p">Every plan is built from these services, weighted to what your market needs.</Reveal>
          </div>
          <div className="loc-offer">
            {p.offer.map((o, i) => (
              <Reveal key={o.title} delay={((i % 2) || undefined) as 1 | undefined}>
                <Link href={o.href} className="loc-off" style={{ ["--tc" as string]: tones[i % 4] }}>
                  <b>{o.title}</b>
                  <p>{o.body}</p>
                  <i aria-hidden="true">↗</i>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {p.choose && (
        <section className="block" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <SplitText parts={[`How to choose an SEO company in ${p.name}.`]} />
              <Reveal as="p">Checks you can run on any agency, us included, before you sign.</Reveal>
            </div>
            <div className="loc-notes">
              {p.choose.map((n, i) => (
                <Reveal key={n.title} delay={((i % 2) || undefined) as 1 | undefined} className="loc-note">
                  <span className="loc-n">0{i + 1}</span>
                  <h3>{n.title}</h3>
                  <p>{n.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.firstNinety && (
        <section className="block" style={{ paddingTop: 24 }}>
          <div className="wrap">
            <div className="sec-head">
              <SplitText parts={[`Your first 90 days with us in ${p.name}.`]} />
              <Reveal as="p">What happens after you sign, in order. Month to month once these 90 days are done.</Reveal>
            </div>
            <div className="loc-notes">
              {p.firstNinety.map((n) => (
                <Reveal key={n.when} className="loc-note">
                  <span className="loc-n">{n.when}</span>
                  <p>{n.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing (same packages as /pricing) */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={[`SEO pricing for ${p.name} businesses.`]} />
            <Reveal as="p">The same published plans as everywhere else, priced in US dollars. Month to month after a 90-day start.</Reveal>
          </div>
          <div className="loc-plans">
            {plans.map((pl) => (
              <Reveal key={pl.name} className={`loc-plan${pl.featured ? " on" : ""}`}>
                <span className="loc-plan-t">{pl.tier}</span>
                <b>{pl.name}</b>
                <span className="loc-price">{pl.monthly ? `$${pl.monthly.toLocaleString("en-US")}` : "Custom"}{pl.monthly && <small>/month</small>}</span>
                <p>{pl.blurb}</p>
              </Reveal>
            ))}
          </div>
          <p className="loc-more"><Link href="/pricing">See everything each plan includes</Link> or <Link href="/free-seo-audit">start with a free 40-point audit</Link>.</p>
        </div>
      </section>

      {/* Proof: national results, labeled as such */}
      {p.results.length > 0 && <GscResults ids={p.results} heading={`Results from our network (not ${p.short}-specific).`} id="results" />}

      {/* Areas, text only */}
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Reveal className="loc-areas">
            <h2>{p.kind === "country" ? `Regions and cities we cover in ${p.short}` : `Areas we cover in ${p.name}`}</h2>
            <p>{p.areasNote}</p>
            <ul>{p.areas.map((a) => <li key={a}>{a}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      <FaqAccordion faqs={p.faqs} heading={`SEO in ${p.short}: questions.`} />
      <RelatedLinks heading="Keep exploring" items={related} />
      <LeadBand heading={`See where your business in ${p.short} ranks.`} copy={`Send us your website. We'll audit it against the competitors you face in ${p.short} and send your top five fixes.`} />
    </main>
  );
}
