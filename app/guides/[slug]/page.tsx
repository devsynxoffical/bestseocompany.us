import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getGuide, guidePages, titleForPath } from "@/lib/pages";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/pages/schema";
import { site } from "@/lib/content";
import { JsonLd } from "@/components/pages/JsonLd";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedLinks } from "@/components/pages/RelatedLinks";
import { LeadBand } from "@/components/pages/LeadBand";
import { ArticleBody } from "@/components/pages/ArticleBody";
import { ServicePromo, InlineContact } from "@/components/pages/GuideLead";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { SplitText } from "@/components/ui/SplitText";
import Link from "next/link";

type Params = { params: Promise<{ slug: string }> };

const PUBLISHED = "2026-11-18";
const fmt = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export const dynamicParams = false;
export function generateStaticParams() {
  return guidePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getGuide((await params).slug);
  if (!p) return {};
  return buildMetadata({ defaultImage: false, title: p.title, description: p.metaDescription, path: `/guides/${p.slug}`, type: "article", publishedTime: p.published ?? PUBLISHED, modifiedTime: p.updated ?? p.published ?? PUBLISHED, keywords: [p.primaryKeyword] });
}


export default async function GuidePageView({ params }: Params) {
  const p = getGuide((await params).slug);
  if (!p) notFound();
  const path = `/guides/${p.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: p.question, path }];
  const published = p.published ?? PUBLISHED;
  const updated = p.updated ?? published;
  const related = p.related.map(titleForPath).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.question,
            description: p.metaDescription,
            url: `${site.url}${path}`,
            mainEntityOfPage: `${site.url}${path}`,
            datePublished: published,
            dateModified: updated,
            author: { "@type": "Organization", "@id": ORG_ID, name: site.name },
            publisher: { "@id": ORG_ID },
            image: `${site.url}${path}/opengraph-image`,
            inLanguage: "en-US",
            speakable: { "@type": "SpeakableSpecification", cssSelector: [".g-answer p", ".g-h1"] },
          },
          faqSchema(p.faqs),
        ]}
      />

      <header className={p.hero ? "g-head g-head--hero" : "g-head"}>
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <div className={p.hero ? "g-hero-grid" : undefined}>
            <div className="g-hero-main">
              <div className="g-meta"><span className="g-cat">{p.category}</span><span>{p.readMinutes} min read</span><span>Updated <time dateTime={updated}>{fmt(updated)}</time></span></div>
              <SplitText as="h1" parts={[p.question]} className="g-h1" />
              <Reveal className="g-answer">
                <span className="label">Short answer</span>
                <p>{p.answer}</p>
              </Reveal>
              <div className="g-cta">
                <MagneticLink href="/free-seo-audit" arrow>Get a free SEO audit</MagneticLink>
                {p.hero?.secondaryCta ? (
                  <Link href={p.hero.secondaryCta.href} className="g-cta-2">{p.hero.secondaryCta.label} <span aria-hidden="true">→</span></Link>
                ) : (
                  <span>Your top five fixes, sent within 48 hours.</span>
                )}
              </div>
            </div>
            {p.hero && (
              <Reveal className="g-picks">
                <span className="label">{p.hero.picksHeading}</span>
                <ol>
                  {p.hero.picks.map((k) => (
                    <li key={k.name}>
                      <small>{k.label}</small>
                      {k.href ? <a href={k.href}><b>{k.name}</b></a> : <b>{k.name}</b>}
                      <span>{k.note}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}
          </div>
          {p.hero?.stats && (
            <dl className="g-stats">
              {p.hero.stats.map((x) => (
                <div key={x.label}><dt>{x.value}</dt><dd>{x.label}</dd></div>
              ))}
            </dl>
          )}
        </div>
      </header>

      <ArticleBody logos takeaways={p.keyTakeaways} sections={p.sections} midSlot={<ServicePromo topic={`${p.slug} ${p.primaryKeyword} ${p.category}`} />} endSlot={<InlineContact />} />

      <FaqAccordion faqs={p.faqs} heading="Follow-up questions." />
      <RelatedLinks heading="Read next" items={related} />
      <LeadBand heading="Rather have experts handle it?" copy="Send us your website. We'll audit it for free and tell you exactly what to fix first." />
    </main>
  );
}
