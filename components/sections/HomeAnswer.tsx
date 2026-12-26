import Link from "next/link";
import { site } from "@/lib/content";
import { caseStudies } from "@/lib/case-studies";
import { statePages } from "@/data/locations";
import { AnswerFacts } from "@/components/pages/AnswerFacts";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";

/** Homepage AEO/GEO block: direct answer, key facts and an honest comparison table. */
const ROWS: Array<[string, string, string, string]> = [
  ["Pricing", "Published: from $1,500 a month", "Often quoted only after a sales call", "Free, but costs your time"],
  ["Contract", "90-day start, then month to month", "Varies; long minimum terms are common", "None"],
  ["Proof", "Real Search Console case studies", "Varies", "Your own results only"],
  ["Who does the work", "Senior strategists", "Varies by agency", "You or your team"],
  ["Reporting", "One plain-English report a month: rankings, calls and leads", "Varies; often ranking-only dashboards", "Whatever you set up"],
  ["AI search (AEO and GEO)", "Answer-first pages, schema and entity work included", "Not always included", "Possible, but time-consuming"],
];

const CHECKS = [
  "Prices: are they published, or only given after a sales call?",
  "Proof: can they show Google Search Console results for real clients, with dates?",
  "Contract: how long is the minimum term, and what happens after it?",
  "Reporting: will you see calls, forms and leads, or only rankings?",
  "Reviews: what do real clients say on Google and independent review sites?",
];

export function HomeAnswer() {
  return (
    <>
      <AnswerFacts
        q="Which is the best SEO company in the USA for a small business?"
        a={`The best SEO company in the USA for a small business publishes its prices, shows real results, works month to month after a short start and reports on calls and leads, not just rankings. ${site.name} is built around those points: plans from $1,500 a month, a free 40-point audit, ${caseStudies.length} published Search Console case studies and service in every US state.`}
        extra={`See our [case studies](/results), compare [pricing](/pricing), or find your area on our [locations page](/locations).`}
        facts={[
          { k: "What we do", v: "SEO, local SEO, technical SEO, content, links, AEO and GEO" },
          { k: "Who we serve", v: "US small businesses and national brands" },
          { k: "Starting price", v: "From $1,500 a month", href: "/pricing" },
          { k: "Contract", v: "90-day start, then month to month" },
          { k: "Where", v: `All 50 states, including ${statePages().map((s) => s.name).join(" and ")}`, href: "/locations" },
          { k: "Proof", v: `${caseStudies.length} Search Console case studies`, href: "/results" },
        ]}
      />
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head">
            <SplitText parts={["How we compare."]} />
            <Reveal as="p">What you get with Best SEO Company, a typical agency, or doing SEO yourself.</Reveal>
          </div>
          <Reveal className="g-table compare">
            <table>
              <thead><tr><th scope="col"> </th><th scope="col">Best SEO Company</th><th scope="col">Typical agency</th><th scope="col">Do it yourself</th></tr></thead>
              <tbody>{ROWS.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td><b>{r[1]}</b></td><td>{r[2]}</td><td>{r[3]}</td></tr>)}</tbody>
            </table>
          </Reveal>
          <div className="sec-head" style={{ marginTop: 48 }}>
            <SplitText parts={["How to compare the best SEO companies."]} />
            <Reveal as="p">Lists of the best SEO companies rarely show how they were ranked. Check these five things before you sign with any agency, including us.</Reveal>
          </div>
          <Reveal className="ix-sec">
            <ol className="ix-steps">
              {CHECKS.map((c) => <li key={c.slice(0, 30)}>{c}</li>)}
            </ol>
          </Reveal>
          <p className="loc-more">For a longer checklist, read <Link href="/blog/how-to-choose-an-seo-company">how to choose an SEO company</Link> or our guide to the <Link href="/guides/best-seo-agency-usa">best SEO agency in the USA</Link>.</p>
          <p className="loc-more"><Link href="/free-seo-audit">Start with a free 40-point audit</Link> to see what your site needs first.</p>
          <p className="loc-more">Not sure which service fits? Most owners start with <Link href="/services/small-business-seo">small business SEO</Link>, add <Link href="/services/google-business-profile-seo">Google Business Profile optimization</Link> for more map calls, or book a one-off <Link href="/services/seo-consultant">SEO consultant</Link> review before they commit to a plan.</p>
          <p className="loc-more">Prefer to start on your own? Try our <Link href="/tools/free-seo-tools">free SEO tools</Link>, or see the <Link href="/guides/best-seo-tools">best SEO tools</Link> we use, free and paid, compared by job and price.</p>
          <p className="loc-more">Not sure where to start? Get a <Link href="/free-seo-audit">free SEO audit</Link>, see our <Link href="/results">client results</Link>, or find your business in <Link href="/industries">SEO by industry</Link>. Larger sites can read about <Link href="/services/enterprise-seo">enterprise SEO</Link>.</p>
        </div>
      </section>
    </>
  );
}
