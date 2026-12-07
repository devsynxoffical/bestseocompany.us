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
      <PageHero crumbs={crumbs} eyebrow="Results" h1="SEO results, straight from Search Console." intro="No mock-ups and no rounded-up claims. These are Google Search Console performance reports from real client projects, plus our own website, with the period each one covers." color="lime" wide />
      <RelatedLinks
        heading={`${caseStudies.length} case studies.`}
        items={caseStudies.map((c) => ({ href: `/results/${c.slug}`, label: c.h1, kind: c.r.own ? "Our own site" : "Case study", blurb: `${c.r.clicks} clicks, ${c.r.impressions} impressions, ${c.r.ctr} CTR, position ${c.r.position}. ${c.r.period}.` }))}
      />
      <GscResults heading={`All ${gscResults.length} reports.`} id="all-results" />
      <LeadBand heading="Want to see what's possible for your site?" copy="Send us your website. We'll audit it for free and show you where your search traffic can grow." />
    </main>
  );
}
