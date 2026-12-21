import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/pages/schema";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { LeadBand } from "@/components/pages/LeadBand";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";

const STEPS = [
  { title: "Send your website", body: "Enter your website and email in the form below. Add the city or area you serve and your main competitors if you know them." },
  { title: "A strategist reviews 40 points", body: "A senior strategist checks your technical health, content, local and AI search presence and links, and compares them with the competitors you face in Google." },
  { title: "Get your top five fixes", body: "You receive a short written summary and a video walkthrough with your top five fixes ranked by impact and effort, usually within 48 hours." },
];

const FOR_WHO = [
  { title: "Local service businesses", body: "Trades, clinics, law firms and other businesses that need calls from Google Maps and local searches.", href: "/services/local-seo", link: "Local SEO" },
  { title: "Small businesses with a new or quiet site", body: "Sites that get few visitors from Google, or that nobody has checked since launch.", href: "/services/small-business-seo", link: "Small business SEO" },
  { title: "Online stores", body: "E-commerce sites with category and product pages that should rank but do not.", href: "/services/ecommerce-seo", link: "Ecommerce SEO" },
  { title: "Sites after a redesign or a drop", body: "Any site that lost traffic, moved platform or changed its URLs recently.", href: "/services/technical-seo", link: "Technical SEO" },
];

export const metadata: Metadata = buildMetadata({
  title: "Free SEO Audit: 40-Point Website Review | Best SEO Company",
  description: "Get a free 40-point SEO audit from Best SEO Company. We review your technical health, content, local presence and links, then send your top five fixes.",
  path: "/free-seo-audit",
});

const groups = [
  { title: "Technical health", tone: "var(--lav)", items: ["Indexing and crawl errors", "XML sitemap and robots.txt", "HTTPS and redirects", "Core Web Vitals (LCP, INP, CLS)", "Mobile usability", "Canonical tags and duplicates", "Structured data", "Broken links and 404s", "JavaScript rendering", "Site architecture and depth"] },
  { title: "On-page and content", tone: "var(--pink)", items: ["Title tags", "Meta descriptions", "Headings and page structure", "Search intent match", "Thin or duplicate pages", "Service and location coverage", "Internal linking", "Image alt text", "E-E-A-T signals", "FAQ and answer-ready content"] },
  { title: "Local and AI search", tone: "var(--lime)", items: ["Google Business Profile setup", "Categories and services", "Review volume and responses", "NAP consistency", "Key citations", "Map pack visibility", "AI Overview visibility", "Entity and brand consistency", "LocalBusiness schema", "Bing Places and Apple Business Connect"] },
  { title: "Links and competitors", tone: "var(--taupe)", items: ["Referring domains", "Link quality and spam risk", "Anchor text spread", "Top linked pages", "Competitor link gaps", "Competitor keyword gaps", "Share of top-10 rankings", "Branded vs non-branded traffic", "Quick-win keywords", "Content gaps"] },
];

const faqs = [
  { q: "What is an SEO audit?", a: "An SEO audit is a structured review of everything that affects how a website ranks: technical health, content and keywords, local presence and links. It ends with a prioritized list of fixes, so you know what to do first." },
  { q: "How often should I get an SEO audit?", a: "Most businesses benefit from a full audit once or twice a year, and after any redesign, migration or big drop in traffic. Quick technical checks are worth running every month." },
  { q: "What is the difference between this audit and the free audit tool?", a: "The free audit tool checks one page instantly. The 40-point audit is a full review of your whole site, Google Business Profile, links and competitors by a strategist, with a video walkthrough." },
  { q: "Is the audit really free?", a: "Yes. There's no cost and no obligation. We send the findings whether or not you become a client." },
  { q: "What do I receive?", a: "A short written summary and a video walkthrough covering all 40 points, with your top five fixes ranked by impact and effort." },
  { q: "How long does it take?", a: "We aim to send it within 48 hours. For instant results on a single page, use our free SEO audit tool." },
  { q: "Do I need to give you access to my accounts?", a: "No. The audit uses public data. If you want us to include Search Console or Analytics data, we'll ask for read-only access." },
];

export default function FreeAuditPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Free SEO audit", path: "/free-seo-audit" }];
  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs), serviceSchema({ name: "Free 40-point SEO audit", description: metadata.description as string, path: "/free-seo-audit", serviceType: "SEO audit" })]} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Free · 40 points · no obligation"
        h1="Get a free 40-point SEO audit."
        intro="We review your technical health, content, local presence and links against your real competitors, then send you the five fixes that matter most."
        color="lime"
        wide
        actions={<><MagneticLink href="#audit" arrow>Request my audit</MagneticLink><Link href="/tools/seo-audit-tool" className="btn ghost">Try the instant tool</Link><WhatsAppCta placement="audit_page_hero" about="a free SEO audit" /></>}
      />
      <section className="block" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <Reveal className="loc-answer">
            <h2>What is a free SEO audit?</h2>
            <p>A free SEO audit is a review of your website by an SEO strategist at no cost. Ours covers 40 points across technical health, content, local and AI search, and links, compared with the competitors you face in Google. You get a short written summary and a video walkthrough with your top five fixes, usually within 48 hours, with no obligation.</p>
          </Reveal>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="sec-head"><SplitText parts={["What we check."]} /><Reveal as="p">Forty checks across four areas. Each one is something we've seen hold sites back.</Reveal></div>
          <div className="cards4">
            {groups.map((g, i) => (
              <Reveal key={g.title} delay={(i || undefined) as 1 | 2 | 3 | undefined} className="icard" style={{ ["--tc" as string]: g.tone }}>
                <h3>{g.title}</h3>
                <ol className="audit-list">{g.items.map((it) => <li key={it}>{it}</li>)}</ol>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head"><SplitText parts={["How the free audit works."]} /></div>
          <ol className="how3">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i || undefined) as 1 | 2 | undefined}>
                <span className="how-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sec-head"><SplitText parts={["Who the audit is for."]} /><Reveal as="p">Any business that wants more customers from Google. It is most useful for these four.</Reveal></div>
          <div className="cards4">
            {FOR_WHO.map((w, i) => (
              <Reveal key={w.title} delay={(i || undefined) as 1 | 2 | 3 | undefined} className="icard">
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <p><Link href={w.href}>{w.link}</Link></p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap contact-proof">
          <figure className="g-fig">
            <Link href="/results/client-website-28-days-15-percent-ctr">
              <img src="/gsc/14-client-site-28-days.webp" alt="Google Search Console performance report for a client website: 4.86K clicks, 32.2K impressions, 15.1% CTR, average position 7.5 in 28 days" width={1400} height={579} loading="lazy" />
            </Link>
            <figcaption><span>A real Search Console report from one of our <Link href="/results">published case studies</Link>.</span></figcaption>
          </figure>
          <div>
            <h2>After the audit</h2>
            <p>The audit is yours to keep, whether or not you work with us. Many owners fix the top items themselves with the walkthrough.</p>
            <p>If you want us to do the work, plans start at $1,500 a month with a 90-day start and month to month after that. <Link href="/pricing">Compare plans</Link> or <Link href="/contact">talk to a strategist</Link>.</p>
          </div>
        </div>
      </section>
      <LeadBand heading="Request your free audit." copy="Enter your website and email. We'll send your 40-point audit and video walkthrough." />
      <FaqAccordion faqs={faqs} heading="Audit questions." />
    </main>
  );
}
