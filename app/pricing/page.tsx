import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Pricing } from "@/components/sections/Pricing";
import { plans, yearlyDiscount, site } from "@/lib/content";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/pages/schema";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { LeadBand } from "@/components/pages/LeadBand";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";

export const metadata: Metadata = buildMetadata({
  title: "Affordable SEO Services and Pricing: From $1,500 a Month",
  description: "Affordable SEO services with published prices: Starter $1,500 a month, Growth $3,500 a month, custom Scale. Month to month after 90 days, 15% off yearly.",
  path: "/pricing",
});

const rows: Array<[string, string, string, string]> = [
  ["Price", "$1,500 / month", "$3,500 / month", "Custom"],
  ["Best for", "One location", "Several cities or a busy niche", "E-commerce, SaaS, multi-location"],
  ["Google Business Profile management", "✓", "✓", "✓"],
  ["Technical audit and fixes", "✓", "✓", "Unlimited"],
  ["New or optimized pages per month", "2", "6", "Custom"],
  ["Digital PR and link building", "Not included", "✓", "✓"],
  ["AI search (AEO/GEO) visibility tracking", "Not included", "Not included", "✓"],
  ["Strategy calls", "Monthly", "Every two weeks", "Dedicated team"],
  ["Reporting", "Monthly one-page report", "Monthly report", "Monthly + quarterly roadmap"],
];

const faqs = [
  { q: "How much does SEO cost?", a: "Most US businesses pay for SEO as a monthly retainer. Single-location local SEO commonly runs about $1,000 to $2,500 a month, and growing regional or online businesses about $2,500 to $5,000. Our plans are $1,500 a month (Starter), $3,500 a month (Growth) and custom pricing for Scale." },
  { q: "How much do SEO companies charge?", a: "Most SEO companies charge a monthly retainer rather than an hourly rate. Expect roughly $1,000 to $5,000 a month depending on competition, locations and how much content and link building is included. Ask every company for a written list of monthly deliverables so you can compare like for like." },
  { q: "What is included in each SEO plan?", a: "Starter ($1,500 a month) covers one location: Google Business Profile management, technical fixes, 2 optimized pages a month and a monthly report. Growth ($3,500 a month) adds 6 content pieces a month, digital PR and link building, and strategy calls every two weeks. Scale is custom, with a dedicated team." },
  { q: "Is there a contract?", a: "Every plan starts with a 90-day term so the work has time to show results. After that it's month to month, and you can cancel with 30 days' notice." },
  { q: "How does the yearly discount work?", a: `Pay yearly and the monthly rate drops by ${Math.round(yearlyDiscount * 100)}%. It's the same work and the same reporting, billed annually.` },
  { q: "Are there setup fees?", a: "No. The free audit and onboarding are included. If your site needs a large one-off project, like a migration or rebuild, we quote it separately before any work starts." },
  { q: "Do you guarantee rankings?", a: "No honest agency can, because Google controls the results. We agree on targets for traffic and leads up front and report on them every month." },
  { q: "Which plan should I choose?", a: "Most single-location businesses start on Starter. If you compete in several cities or a crowded niche, Growth adds the content and links you need. Book a free audit and we'll recommend one." },
];

export default function PricingPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }];
  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs), {
        "@context": "https://schema.org", "@type": "OfferCatalog", name: "SEO plans", url: `${site.url}/pricing`,
        itemListElement: plans.filter((p) => p.monthly).map((p) => ({
          "@type": "Offer", name: `${p.name} SEO plan`, description: p.blurb, seller: { "@id": ORG_ID },
          priceSpecification: { "@type": "UnitPriceSpecification", price: p.monthly, priceCurrency: "USD", unitText: "MONTH" },
        })),
      }]} />
      <PageHero crumbs={crumbs} eyebrow="Pricing" h1="Simple, transparent SEO pricing." intro="Affordable SEO services in three plans, with published prices and no setup fees. Month to month after your first 90 days." color="lime" wide actions={<WhatsAppCta placement="pricing_hero" about="your SEO plans and pricing" />} />
      <section className="block" style={{ paddingTop: 8, paddingBottom: 0 }}>
        <div className="wrap">
          <Reveal className="loc-answer">
            <h2>How much does SEO cost?</h2>
            <p>Most US businesses pay for SEO as a monthly retainer. Single-location local SEO commonly costs about $1,000 to $2,500 a month, growing regional or online businesses about $2,500 to $5,000, and multi-location or highly competitive programs $5,000 and up. Our plans are $1,500 a month (Starter), $3,500 a month (Growth) and custom pricing for Scale, all month to month after a 90-day start.</p>
            <span className="loc-updated">Updated December 2026</span>
          </Reveal>
        </div>
      </section>
      <Pricing />
      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="rel-h" style={{ marginBottom: 20 }}>Compare plans</h2>
          <Reveal className="g-table compare">
            <table>
              <thead><tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col">Growth</th><th scope="col">Scale</th></tr></thead>
              <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>)}</tbody>
            </table>
          </Reveal>
        </div>
      </section>
      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <h2 className="rel-h" style={{ marginBottom: 8 }}>What SEO costs by business size</h2>
          <p style={{ color: "var(--ink-2)", maxWidth: "60ch", marginTop: 0 }}>Typical US monthly ranges, from our guide to <Link href="/guides/seo-cost">how much SEO costs</Link>, and the plan that fits each.</p>
          <Reveal className="g-table compare">
            <table>
              <thead><tr><th scope="col">Business</th><th scope="col">Typical US range</th><th scope="col">What it usually covers</th><th scope="col">Our plan</th></tr></thead>
              <tbody>
                <tr><th scope="row">Single-location local business</th><td>$1,000 to $2,500 / month</td><td><Link href="/services/local-seo">Local SEO services</Link>, <Link href="/services/google-business-profile-seo">Google Business Profile optimization</Link>, on-page work, citations</td><td>Starter, $1,500</td></tr>
                <tr><th scope="row">Growing regional or online business</th><td>$2,500 to $5,000 / month</td><td>Regular content, technical SEO, link building, AI search visibility</td><td>Growth, $3,500</td></tr>
                <tr><th scope="row">Multi-location, e-commerce, competitive niche</th><td>$5,000 and up / month</td><td>Large content programs, digital PR, technical work at scale, <Link href="/services/ecommerce-seo">ecommerce SEO services</Link></td><td>Scale, custom</td></tr>
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>
      <FaqAccordion faqs={faqs} heading="Pricing questions." />
      <RelatedLinks heading="Before you decide" items={[
        { href: "/guides/seo-cost", label: "How much does SEO cost?", kind: "Guide" },
        { href: "/services/seo-packages", label: "SEO packages explained", kind: "Service" },
        { href: "/free-seo-audit", label: "Get a free 40-point audit", kind: "Free" },
      ]} />
      <LeadBand heading="Not sure which plan fits?" copy="Send your website. We'll audit it and recommend a plan based on your market and goals." />
    </main>
  );
}
