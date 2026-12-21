import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site, plans } from "@/lib/content";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/pages/schema";
import { countryPages, intlCities } from "@/data/international";
import { intlPath } from "@/data/international-types";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { LeadBand } from "@/components/pages/LeadBand";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";

export const metadata: Metadata = buildMetadata({
  title: "Global SEO Company: SEO Services by Country",
  description: "SEO services for businesses in the UK, Germany, Australia, Canada, the Gulf and India, with the US as our home market. Plans from $1,500 a month. Free audit.",
  path: "/international",
  keywords: ["global seo company", "seo services by country", "seo company outside the us"],
});

/** ISO 3166 country codes for the card badges (the UK keeps its common "UK"). */
const CODES: Record<string, string> = { uk: "UK", australia: "AU", canada: "CA", germany: "DE", uae: "AE", "saudi-arabia": "SA", qatar: "QA", kuwait: "KW", oman: "OM", bahrain: "BH", india: "IN" };

const HOW = [
  { t: "Each country is its own search market", b: "Google runs a separate index view for every country. A page that ranks in the US can sit on page five in the UK, so we research keywords, competitors and results pages in the country you sell to, not in ours." },
  { t: "Local wording and local proof", b: "Buyers in different countries use different words for the same service, and trust different review sites and directories. Pages that use local spelling, local terms and local examples convert better than a US page with the city name swapped." },
  { t: "One plan, one standard", b: "The work is the same everywhere: technical fixes, pages that answer what buyers search for, a complete Google Business Profile where you have a location, and links from real sites. Only the market research and the content change from country to country." },
];

const FAQS = [
  { q: "Do you work with businesses outside the United States?", a: "Yes. The US is our main market, and we also take on businesses in the United Kingdom, Germany, Australia, Canada, India and the Gulf: the United Arab Emirates, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain. Everything happens online, from the audit to monthly reports." },
  { q: "Do you have offices in these countries?", a: "No. We work remotely and do not claim offices, addresses or local teams we do not have. What we bring is research into the search market you sell in, done from live search results in that country." },
  { q: "What currency are your prices in?", a: "Our published plans are priced in US dollars: Starter from $1,500 a month and Growth from $3,500 a month, with custom pricing for larger programs. Every plan is month to month after a 90-day start." },
  { q: "Can you help a US business rank in another country?", a: "Yes. Expanding into a new country usually needs its own country section or site, the right hreflang setup if you have several language or country versions, and content written for that market. Our enterprise SEO service covers this setup." },
  { q: "Which country should I start with?", a: "Start where you already have customers or sales, because those pages convert first. A free audit shows how your site performs in that country's search results today." },
];

export default function InternationalHub() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "International", path: "/international" }];
  const countries = countryPages();
  const service = {
    "@context": "https://schema.org", "@type": "Service", name: "SEO services by country", serviceType: "Search engine optimization",
    url: `${site.url}/international`, provider: { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url },
    areaServed: [{ "@type": "Country", name: "United States" }, ...countries.map((c) => ({ "@type": "Country", name: c.country }))],
  };
  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), service, faqSchema(FAQS)]} />
      <PageHero crumbs={crumbs} eyebrow="International" h1="SEO services by country." intro="The US is our home market. We also help businesses in the UK, Germany, Australia, Canada, the Gulf and India rank in their own country's search results. Pick a country to see how we work there." color="lime" wide
        actions={<><Link href="/free-seo-audit" className="btn">Get a free audit <span className="arrow" aria-hidden="true">↗</span></Link><Link href="/locations" className="btn ghost">SEO in the US</Link><WhatsAppCta placement="international_hub_hero" about="SEO for my business outside the US" /></>} />

      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <Reveal className="loc-answer">
            <h2>What does a global SEO company do?</h2>
            <p>A global SEO company helps a business rank in the search results of each country it sells to. That means researching keywords and competitors country by country, writing pages in the words local buyers use, fixing technical issues that block indexing, and earning links from sites that matter in that market. Best SEO Company does this remotely for businesses in the US and eleven other countries, with published plans from $1,500 a month.</p>
          </Reveal>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["Choose your country."]} />
            <Reveal as="p">Each page has public data on the market, how people there search, matched industries and pricing. City and region pages follow.</Reveal>
          </div>
          <div className="loc-states">
            <Reveal>
              <Link href="/locations" className="loc-state">
                <span className="loc-abbr">US</span>
                <b>SEO company in the United States</b>
                <p>Our home market. State and city pages with local data, matched industries and pricing.</p>
                <span className="loc-ind-go">See the US <span aria-hidden="true">→</span></span>
              </Link>
            </Reveal>
            {countries.map((c, i) => (
              <Reveal key={c.slug} delay={(((i + 1) % 3) || undefined) as 1 | 2 | undefined}>
                <Link href={intlPath(c)} className="loc-state">
                  <span className="loc-abbr">{CODES[c.slug] ?? c.slug.toUpperCase().slice(0, 2)}</span>
                  <b>{c.h1}</b>
                  <p>{c.facts[0].stat} {c.facts[0].text}</p>
                  {intlCities(c.slug).length > 0 && <p className="loc-sub">Also: {intlCities(c.slug).map((x) => x.name).join(", ")}</p>}
                  <span className="loc-ind-go">See {c.short.replace(/^the /, "the ")} <span aria-hidden="true">→</span></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["City pages."]} />
            <Reveal as="p">Local data, search notes and pricing for the cities where we take on work most often.</Reveal>
          </div>
          <ul className="loc-citylinks">
            {countries.flatMap((c) => intlCities(c.slug).map((x) => (
              <li key={intlPath(x)}><Link href={intlPath(x)}>SEO company in {x.name}</Link> <span>{c.short.replace(/^the /, "")}</span></li>
            )))}
          </ul>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["How we work across countries."]} />
            <Reveal as="p">What changes from one market to the next, and what stays the same.</Reveal>
          </div>
          <div className="loc-notes three">
            {HOW.map((n, i) => (
              <Reveal key={n.t} delay={(i || undefined) as 1 | 2 | undefined} className="loc-note">
                <span className="loc-n">0{i + 1}</span>
                <h3>{n.t}</h3>
                <p>{n.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["One price list, in US dollars."]} />
            <Reveal as="p">The same published plans in every country.</Reveal>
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
          <p className="loc-more">See everything each plan includes on the <Link href="/pricing">pricing page</Link>, or read how we handle country sites and hreflang in <Link href="/services/enterprise-seo">enterprise SEO</Link>.</p>
        </div>
      </section>

      <FaqAccordion faqs={FAQS} heading="International SEO: questions." />
      <RelatedLinks heading="Keep exploring" items={[
        { href: "/locations", label: "SEO services in the United States", kind: "USA" },
        { href: "/services/enterprise-seo", label: "Enterprise SEO", kind: "Service" },
        { href: "/services/technical-seo", label: "Technical SEO", kind: "Service" },
      ]} />
      <LeadBand heading="See how your site performs in another country." copy="Send your website and the country you sell to. We'll check how you rank there and send the top fixes." />
    </main>
  );
}
