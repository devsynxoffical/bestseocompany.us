import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/pages/schema";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { LeadBand } from "@/components/pages/LeadBand";
import { GscResults } from "@/components/sections/GscResults";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { caseStudies } from "@/lib/case-studies";
import { gscResults } from "@/lib/results";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";

const METRICS = [
  { k: "Clicks", d: "How many times someone clicked through to the site from Google Search." },
  { k: "Impressions", d: "How many times the site appeared in a searcher's results, even if they didn't scroll to it." },
  { k: "CTR", d: "Click-through rate: clicks divided by impressions. It shows how often people chose this site when they saw it." },
  { k: "Avg. position", d: "The site's average ranking across every query it appeared for. 1 to 10 is roughly page one." },
];

export const metadata: Metadata = buildMetadata({
  title: "SEO Case Studies: Real Search Console Results",
  description: `${caseStudies.length} SEO case studies from ${gscResults.length} real Google Search Console reports: clicks, impressions, CTR and average position, exactly as Google shows them.`,
  path: "/results",
  keywords: ["seo results", "seo case studies", "google search console results"],
});

export default function ResultsPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Results", path: "/results" }];
  return (
    <main>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero crumbs={crumbs} eyebrow="Results" h1="SEO results, straight from Search Console." intro="No mock-ups and no rounded-up claims. These are Google Search Console performance reports from real client projects, with the period each one covers." color="lime" wide actions={<WhatsAppCta placement="results_hero" about="getting results like these for my business" />} />
      <RelatedLinks
        heading={`${caseStudies.length} case studies.`}
        items={caseStudies.map((c) => ({ href: `/results/${c.slug}`, label: c.h1, kind: c.r.own ? "Our own site" : "Case study", blurb: `${c.r.clicks} clicks, ${c.r.impressions} impressions, ${c.r.ctr} CTR, position ${c.r.position}. ${c.r.period}.` }))}
      />
      <section className="block" id="how-to-read" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Reveal className="cs-read">
            <h2>How to read these reports</h2>
            <dl>{METRICS.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.d}</dd></div>)}</dl>
          </Reveal>
        </div>
      </section>
      <GscResults heading={`All ${gscResults.length} reports.`} id="all-results" />
      <LeadBand heading="Want to see what's possible for your site?" copy="Send us your website. We'll audit it for free and show you where your search traffic can grow." />
    </main>
  );
}
