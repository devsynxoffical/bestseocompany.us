import type { MetadataRoute } from "next";
import { site } from "@/lib/content";
import { guidePages, industryPages, servicePages, toolPages } from "@/lib/pages";
import { blogPosts } from "@/lib/pages/blog-index";
import { locationPages } from "@/data/locations";
import { intlPages } from "@/data/international";
import { intlPath } from "@/data/international-types";
import { caseStudies } from "@/lib/case-studies";
import { lastModified as lm } from "@/lib/lastmod";


export default function sitemap(): MetadataRoute.Sitemap {
  type Freq = "weekly" | "monthly" | "yearly";
  const e = (path: string, priority: number, changeFrequency: Freq = "monthly", lastModified: Date = lm("app")) => ({ url: `${site.url}${path}`, lastModified, changeFrequency, priority });
  return [
    e("", 1, "weekly", lm("app/page.tsx", "lib/content.ts", "components/sections")),
    e("/free-seo-audit", 0.9, "monthly", lm("app/free-seo-audit")), e("/pricing", 0.9, "monthly", lm("app/pricing", "lib/content.ts")), e("/services", 0.9, "monthly", lm("app/services/page.tsx")), e("/industries", 0.9, "monthly", lm("app/industries/page.tsx")),
    e("/results", 0.8, "monthly", lm("app/results", "lib/results.ts", "lib/case-studies.ts")), ...caseStudies.map((c) => e(`/results/${c.slug}`, 0.6, "monthly", lm("lib/case-studies.ts", "app/results/[slug]/page.tsx"))), e("/about", 0.7, "monthly", lm("app/about")), e("/contact", 0.7, "monthly", lm("app/contact")), e("/guides", 0.8, "monthly", lm("app/guides/page.tsx")), e("/blog", 0.8, "weekly", lm("app/blog/page.tsx", "lib/pages/blog.ts")),
    ...servicePages.map((p) => e(`/services/${p.slug}`, 0.9, "monthly", lm("lib/pages/services.ts", "lib/pages/services-b.ts", "app/services/[slug]/page.tsx"))),
    ...industryPages.map((p) => e(`/industries/${p.slug}`, 0.8, "monthly", lm("lib/pages/industries-a.ts", "lib/pages/industries-b.ts", "lib/pages/industries-c.ts", "lib/pages/industries-d.ts", "app/industries/[slug]/page.tsx"))),
    ...toolPages.map((p) => e(`/tools/${p.slug}`, p.slug === "seo-audit-tool" ? 0.9 : 0.7, "monthly", lm("lib/pages/tools.ts", "app/tools/[slug]/page.tsx"))),
    ...guidePages.map((p) => e(`/guides/${p.slug}`, 0.7, "monthly", lm("lib/pages/guides-1.ts", "lib/pages/guides-2.ts", "lib/pages/guides-3.ts", "lib/pages/guides-4.ts", "lib/pages/guide-upgrades.ts", "app/guides/[slug]/page.tsx"))),
    ...blogPosts.map((p) => e(`/blog/${p.slug}`, 0.6, "monthly", new Date(`${p.date}T12:00:00Z`))),
    e("/locations", 0.8, "monthly", new Date("2026-11-25T12:00:00Z")),
    ...locationPages.map((p) => e(`/locations/${p.slug}`, 0.7, "monthly", new Date(`${p.updated}T12:00:00Z`))),
    e("/international", 0.7, "monthly", new Date("2026-12-08T12:00:00Z")),
    ...intlPages.map((p) => e(intlPath(p), 0.6, "monthly", new Date(`${p.updated}T12:00:00Z`))),
    e("/site-map", 0.3, "monthly", lm("app/site-map")), e("/editorial-policy", 0.3, "yearly", lm("lib/pages/policies.ts")), e("/privacy", 0.2, "yearly", lm("lib/pages/policies.ts")), e("/terms", 0.2, "yearly", lm("lib/pages/policies.ts")),
  ];
}

export const dynamic = "force-static";
