import { site, plans } from "@/lib/content";
import { guidePages, industryPages, servicePages, toolPages } from "@/lib/pages";
import { blogPosts } from "@/lib/pages/blog-index";
import { industryCategories } from "@/lib/pages/categories";
import type { GuideSection } from "@/lib/pages/types";
import { gscResults, RESULTS_DISCLOSURE } from "@/lib/results";
import { locationPages } from "@/data/locations";
import { intlPages } from "@/data/international";
import { intlPath } from "@/data/international-types";
import { caseStudies } from "@/lib/case-studies";

const u = (p: string) => `${site.url}${p}`;
const first = (s: string) => s.split(". ")[0].replace(/\.$/, "") + ".";
/** Turns [label](/path) markup into "label (absolute URL)" so the text reads cleanly. */
const clean = (s: string) => s.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, l, p) => `${l} (${u(p)})`).replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, "$1 ($2)");

/** llms.txt: a concise, link-first map of the site for AI assistants (llmstxt.org format). */
export function buildLlmsTxt() {
  const lines: string[] = [];
  lines.push(`# ${site.name}`, "", `> ${site.description}`, "");
  lines.push(
    "Key facts:",
    `- Name: ${site.name} (${site.domain})`,
    "- Type: US-based search engine optimization (SEO) agency serving US businesses",
    "- Services: technical SEO, local SEO and Google Business Profile, content, link building and digital PR, e-commerce and Shopify SEO, answer engine optimization (AEO) and generative engine optimization (GEO)",
    `- Pricing: ${plans.map((p) => `${p.name} ${p.monthly ? `$${p.monthly.toLocaleString("en-US")}/month` : "custom"}`).join(", ")}; month to month after a 90-day starting term; 15% off when billed yearly`,
    "- Free offers: 40-point SEO audit and a live single-page SEO audit tool",
    `- Published results: ${gscResults.length} Google Search Console reports (${u("/results")}). ${RESULTS_DISCLOSURE}`,
    `- Contact: email ${site.email}${site.whatsapp ? `, WhatsApp +${site.whatsapp} (https://wa.me/${site.whatsapp})` : ""}, or the form at ${u("/contact")}`,
    ...(site.sameAs.length ? [`- Official profiles: ${site.sameAs.join(", ")}`] : []),
    "",
  );
  lines.push("## Company", `- [About](${u("/about")}): who we are and how we work`, `- [Pricing](${u("/pricing")}): plans from $1,500 a month, what each includes, and how much SEO costs`, `- [Results](${u("/results")}): real Google Search Console reports from client projects`, `- [Free SEO audit](${u("/free-seo-audit")}): what the 40-point audit covers`, `- [Contact](${u("/contact")})`, `- [Editorial policy](${u("/editorial-policy")}): how we research and write`, "");
  lines.push(
    "## Common questions",
    `- [How much does SEO cost?](${u("/pricing")}): plans and typical budgets. Full breakdown: [SEO cost guide](${u("/guides/seo-cost")})`,
    `- [How long does SEO take?](${u("/blog/how-long-does-seo-take")})`,
    `- [Is SEO worth it for a small business?](${u("/services/small-business-seo")})`,
    `- [How much does local SEO cost?](${u("/services/local-seo")})`,
    `- [SEO for plumbers](${u("/industries/plumber-seo")}): with the [21-fix plumber SEO checklist](${u("/blog/plumber-seo-checklist")})`,
    `- [SEO for contractors](${u("/industries/contractor-seo")})`,
    `- [SEO vs PPC: which is better?](${u("/guides/seo-vs-ppc")})`,
    `- [Should I hire in-house SEO or an agency?](${u("/guides/in-house-seo-vs-agency")})`,
    `- [Is SEO worth it for my business? (ROI calculator)](${u("/tools/seo-roi-calculator")})`,
    `- [How to choose an SEO company](${u("/blog/how-to-choose-an-seo-company")})`,
    "",
  );
  lines.push("## Services", ...servicePages.map((p) => `- [${p.name}](${u(`/services/${p.slug}`)}): ${first(p.intro)}`), "");
  lines.push("## Industries");
  for (const c of industryCategories) {
    for (const s of c.slugs) {
      const p = industryPages.find((x) => x.slug === s);
      if (p) lines.push(`- [${p.name} SEO](${u(`/industries/${s}`)}): SEO for ${p.audience}. ${first(p.intro)}`);
    }
  }
  lines.push("", "## Case studies (Google Search Console reports)", ...caseStudies.map((c) => `- [${c.h1}](${u(`/results/${c.slug}`)}): ${c.r.clicks} clicks, ${c.r.impressions} impressions, ${c.r.ctr} CTR, position ${c.r.position} (${c.r.period}).`));
  lines.push("", "## Locations", `- [SEO services by state](${u("/locations")}): local SEO across the US (served remotely, no local offices)`, ...locationPages.map((p) => `- [${p.h1}](${u(`/locations/${p.slug}`)}): ${p.answer.split(". ")[0]}.`),
    `- [SEO services by country](${u("/international")}): the US is the main market; we also serve the UK, Germany, Australia, Canada, India, the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain (remotely, no local offices, prices in US dollars)`,
    ...intlPages.map((p) => `- [${p.h1}](${u(intlPath(p))}): ${p.answer.split(". ")[0]}.`));
  lines.push("", "## Free tools", ...toolPages.map((p) => `- [${p.name}](${u(`/tools/${p.slug}`)}): ${first(p.intro)}`), "");
  lines.push("## Guides", ...guidePages.map((p) => `- [${p.question}](${u(`/guides/${p.slug}`)}): ${p.answer}`), "");
  lines.push("## Blog", ...blogPosts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.excerpt}`), "");
  lines.push("## Optional", `- [Full content for LLMs](${u("/llms-full.txt")}): every guide, blog post, free tool, service and industry page as plain text`, `- [XML sitemap](${u("/sitemap.xml")})`, "");
  return lines.join("\n");
}

const sec = (s: GuideSection) =>
  [`### ${s.heading}`, ...s.paragraphs.map(clean), ...(s.bullets ?? []).map((b) => `- ${clean(b)}`),
    ...(s.table ? [`| ${s.table.head.join(" | ")} |`, `| ${s.table.head.map(() => "---").join(" | ")} |`, ...s.table.rows.map((r) => `| ${r.join(" | ")} |`)] : [])].join("\n\n");

/** llms-full.txt: the full text of the site's main content in Markdown. */
export function buildLlmsFullTxt() {
  const out: string[] = [buildLlmsTxt(), "---", ""];
  for (const g of guidePages) {
    out.push(`## ${g.question}`, `URL: ${u(`/guides/${g.slug}`)} (updated ${g.updated ?? g.published ?? "2026-11-18"})`, "", `**Short answer:** ${g.answer}`, "", ...g.keyTakeaways.map((t) => `- ${t}`), "", ...g.sections.map(sec), "", ...g.faqs.map((f) => `**${f.q}** ${clean(f.a)}`), "", "---", "");
  }
  for (const b of blogPosts) {
    out.push(`## ${b.title}`, `URL: ${u(`/blog/${b.slug}`)} (published ${b.date})`, "", `**In short:** ${b.answer}`, "", ...b.sections.map(sec), "", ...b.faqs.map((f) => `**${f.q}** ${clean(f.a)}`), "", "---", "");
  }
  for (const p of toolPages) {
    out.push(`## ${p.name}`, `URL: ${u(`/tools/${p.slug}`)}`, "", p.intro, "", ...(p.answer ? [`**${p.answer.q}** ${p.answer.a}`, ""] : []), ...p.explainer.flatMap((b) => [`### ${b.heading}`, ...b.paragraphs.map(clean)]), "", ...p.faqs.map((f) => `**${f.q}** ${clean(f.a)}`), "", "---", "");
  }
  for (const s of servicePages) {
    out.push(`## ${s.name}`, `URL: ${u(`/services/${s.slug}`)}`, "", s.intro, "", ...s.whatItIs, "", "Deliverables:", ...s.deliverables.map((d) => `- ${d.title}: ${d.body}`), "", ...s.faqs.map((f) => `**${f.q}** ${f.a}`), "", "---", "");
  }
  for (const p of industryPages) {
    out.push(`## ${p.name} SEO`, `URL: ${u(`/industries/${p.slug}`)}`, "", p.intro, "", ...(p.answer ? [`**${p.h1}:** ${p.answer}`, ""] : []), ...(p.extraSections ?? []).flatMap((s) => [`### ${s.heading.replace(/\.$/, "")}`, clean(s.body), ...(s.steps ?? []).map((x, i) => `${i + 1}. ${clean(x)}`), ""]), "Challenges:", ...p.challenges.map((c) => `- ${c.title}: ${c.body}`), "", "Approach:", ...p.playbook.map((c, i) => `${i + 1}. ${c.title}: ${c.body}`), "", ...(p.compliance ? [`Compliance note: ${p.compliance}`, ""] : []), ...p.faqs.map((f) => `**${f.q}** ${f.a}`), "", "---", "");
  }
  // Any remaining relative [label](/path) markup becomes "label (absolute URL)".
  return out.join("\n").replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, l, p) => `${l} (${u(p)})`);
}
