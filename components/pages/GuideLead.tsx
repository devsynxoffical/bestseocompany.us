import Link from "next/link";
import { site } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";

type Svc = { href: string; name: string; line: string };
const S: Record<string, Svc> = {
  local: { href: "/services/local-seo", name: "Local SEO", line: "Rank in Google Maps and the local pack for the towns you serve." },
  gbp: { href: "/services/google-business-profile-seo", name: "Google Business Profile optimization", line: "Categories, services, photos and reviews set up to win calls." },
  small: { href: "/services/small-business-seo", name: "Small business SEO", line: "A full monthly plan with the paid tools included." },
  tech: { href: "/services/technical-seo", name: "Technical SEO", line: "Crawling, indexing, speed and schema fixed at the source." },
  links: { href: "/services/link-building", name: "Link building", line: "Relevant, white-hat links that build trust with Google." },
  aeo: { href: "/services/answer-engine-optimization", name: "Answer engine optimization", line: "Get your business quoted in AI answers and featured snippets." },
  geo: { href: "/services/generative-engine-optimization", name: "Generative engine optimization", line: "Visibility in ChatGPT, Gemini, Perplexity and AI Overviews." },
  ecom: { href: "/services/ecommerce-seo", name: "Ecommerce SEO", line: "Category and product pages that rank and sell." },
  shopify: { href: "/services/shopify-seo", name: "Shopify SEO", line: "Theme, collections and product SEO for Shopify stores." },
  packages: { href: "/services/seo-packages", name: "SEO packages", line: "Clear monthly plans with published prices." },
  consult: { href: "/services/seo-consultant", name: "SEO consulting", line: "A senior strategist to audit, plan and guide your team." },
  google: { href: "/services/google-seo", name: "Google SEO services", line: "Pages built to rank on Google for the searches that pay." },
};

/** Picks three relevant services from the article's slug, keyword and category. */
export function servicesFor(topic: string): Svc[] {
  const t = topic.toLowerCase();
  const pick = (...k: string[]) => k.map((x) => S[x]);
  if (/local|map|near me|google business|gbp|review/.test(t)) return pick("local", "gbp", "small");
  if (/\bai\b|aeo|geo|chatgpt|answer engine|generative|perplexity|llm|overview/.test(t)) return pick("aeo", "geo", "google");
  if (/link|backlink/.test(t)) return pick("links", "consult", "small");
  if (/technical|speed|schema|crawl|index|core web/.test(t)) return pick("tech", "google", "consult");
  if (/shopify/.test(t)) return pick("shopify", "ecom", "tech");
  if (/ecommerce|e-commerce|store|product/.test(t)) return pick("ecom", "shopify", "tech");
  if (/cost|price|pricing|agency|hire|package|consult|choose/.test(t)) return pick("packages", "small", "consult");
  if (/tool/.test(t)) return pick("small", "tech", "local");
  return pick("small", "local", "tech");
}

/** Mid-article "done for you" block with real proof from a published case study. */
export function ServicePromo({ topic }: { topic: string }) {
  const svcs = servicesFor(topic);
  return (
    <aside className="g-promo" aria-label="Our SEO services">
      <div className="g-promo-copy">
        <span className="label">Done for you</span>
        <h2 className="g-promo-h">Rather have us do this for you?</h2>
        <p>Best SEO Company plans and does the work: technical fixes, content, local SEO and links, with one plain-English report every month. Plans start at $1,500 a month.</p>
        <ul className="g-promo-svcs">
          {svcs.map((s) => (
            <li key={s.href}><Link href={s.href}><b>{s.name}</b><span>{s.line}</span></Link></li>
          ))}
        </ul>
        <div className="g-promo-cta">
          <Link href="/contact" className="btn">Book a free consultation <span className="arrow" aria-hidden="true">↗</span></Link>
          <WhatsAppCta placement="article_promo" about="SEO help for my website" />
          <Link href="/pricing" className="g-cta-2">See pricing</Link>
        </div>
      </div>
      <figure className="g-promo-proof">
        <Link href="/results/client-website-28-days-15-percent-ctr">
          <img src="/gsc/14-client-site-28-days.webp" width={1400} height={579} loading="lazy" decoding="async" alt="Google Search Console performance report: 4.86K clicks and 32.2K impressions in 28 days, 15.1% CTR, average position 7.5" />
        </Link>
        <figcaption><b>Real result:</b> a client website earned 4.86K clicks from Google in 28 days at a 15.1% click-through rate. <Link href="/results">See all case studies</Link></figcaption>
      </figure>
    </aside>
  );
}

/** End-of-article contact block with the site's lead form. */
export function InlineContact() {
  return (
    <section className="g-contact" id="talk-to-us" aria-label="Contact Best SEO Company">
      <div className="g-contact-copy">
        <span className="label">Free consultation</span>
        <h2 className="g-promo-h">Talk to an SEO strategist</h2>
        <p>Tell us about your website and goals. A strategist replies by email within one business day with what to fix first and how we can help.</p>
        <ul>
          <li>Ask for a free 40-point SEO audit of your site</li>
          <li>Published prices, from $1,500 a month</li>
          <li>One plain-English report every month</li>
        </ul>
        <p className="g-contact-mail">Prefer email? <a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p className="g-contact-mail"><WhatsAppCta placement="article_contact" about="SEO help for my website" /></p>
      </div>
      <div className="g-contact-form"><ContactForm idp="g" /></div>
    </section>
  );
}
