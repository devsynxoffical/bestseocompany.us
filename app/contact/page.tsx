import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { site } from "@/lib/content";
import { breadcrumbSchema, faqSchema, ORG_ID } from "@/lib/pages/schema";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import type { FAQ } from "@/lib/pages/types";
import { JsonLd } from "@/components/pages/JsonLd";
import { PageHero } from "@/components/pages/PageHero";
import { ContactForm } from "@/components/pages/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { WhatsAppCta } from "@/components/pages/WhatsAppCta";

export const metadata: Metadata = buildMetadata({
  title: "Contact an SEO Strategist | Best SEO Company",
  description: "Talk to a Best SEO Company strategist about local, technical or AI search SEO. Send a message or request a free 40-point SEO audit of your website.",
  path: "/contact",
});

const STEPS = [
  { title: "Send us a message", body: "Use the form, email or WhatsApp. Tell us your website, the area you serve and what you want more of: calls, leads or sales." },
  { title: "A strategist reads it", body: "A senior strategist reads every message and replies by email. No sales script and no call center." },
  { title: "Free 40-point audit", body: "On request we review your site for free and send your top five fixes with a video walkthrough, usually within 48 hours." },
  { title: "You decide", body: "If you want help, you get a written plan with published prices. If not, you keep the audit." },
];

const FAQS: FAQ[] = [
  { q: "What should I include in my message?", a: "Your website address, the city or area you serve, your main services and what you want more of, such as calls, leads or online sales. If you have worked with an SEO agency before, tell us what was done." },
  { q: "Is the first conversation free?", a: "Yes. Talking to us is free and so is the 40-point SEO audit. There is no obligation to sign up afterwards." },
  { q: "How much does SEO with you cost?", a: "Plans start at $1,500 a month for Starter and $3,500 a month for Growth. Scale is priced to your project. Every plan has a 90-day starting term and is month to month after that. See the [pricing page](/pricing) for what each plan includes." },
  { q: "How long does the free audit take?", a: "We aim to send it within 48 hours. For an instant check of a single page, use our [free SEO audit tool](/tools/seo-audit-tool)." },
  { q: "Do you work with businesses outside the United States?", a: "Yes. We work with businesses across the United States and in other countries, remotely. See our [international SEO services](/international)." },
  { q: "Can I contact you on WhatsApp?", a: "Yes. Use the WhatsApp link on this page. Email works too, and every message is read by a strategist." },
];

export default function ContactPage() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];
  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact Best SEO Company", url: `${site.url}/contact`, about: { "@id": ORG_ID } }, faqSchema(FAQS)]} />
      <PageHero crumbs={crumbs} eyebrow="Contact" h1="Talk to a strategist." intro="Tell us about your business and goals. A senior strategist reads every message and replies by email." color="lime" wide />
      <section className="block" style={{ paddingTop: 10 }}>
        <div className="wrap contact-grid">
          <Reveal className="tool-box" style={{ ["--pc" as string]: "var(--lime)" }}><ContactForm /></Reveal>
          <Reveal variant="right" className="contact-side">
            <div><span className="label">Email</span><p><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
            <div><span className="label">Phone</span><p><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a> (US)<br /><a href={`tel:${site.phoneIntl}`}>{site.phoneIntlDisplay}</a> (also on WhatsApp)</p></div>
            {site.whatsapp && <div><span className="label">WhatsApp</span><p><WhatsAppCta placement="contact_details" label="Chat with us on WhatsApp" className="wa-link" /></p></div>}
            <div><span className="label">Hours</span><p>{site.hours}</p></div>
            <div><span className="label">Prefer a quick answer?</span><p><Link href="/tools/seo-audit-tool">Run our free audit tool</Link> or <Link href="/free-seo-audit">request a full 40-point audit</Link>.</p></div>
            <div><span className="label">Where we work</span><p>We work with businesses across the United States and <Link href="/international">in other countries</Link>, remotely.</p></div>
          </Reveal>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <div className="sec-head"><SplitText parts={["What happens after you send a message."]} /></div>
          <ol className="how3">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={((i % 3) || undefined) as 1 | 2 | undefined}>
                <span className="how-n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 24 }}>
        <div className="wrap contact-proof">
          <figure className="g-fig">
            <Link href="/results/client-website-28-days-15-percent-ctr">
              <img src="/gsc/14-client-site-28-days.webp" alt="Google Search Console performance report for a client website: 4.86K clicks, 32.2K impressions, 15.1% CTR, average position 7.5 in 28 days" width={1400} height={579} loading="lazy" />
            </Link>
            <figcaption><span>A real Search Console report from one of our <Link href="/results">published case studies</Link>: 4.86K clicks and 32.2K impressions in 28 days.</span></figcaption>
          </figure>
          <div>
            <h2>Real results, published prices</h2>
            <p>Every case study on this site shows a real Google Search Console report, with figures exactly as Google shows them. Plans start at $1,500 a month, with a 90-day starting term and month to month after that.</p>
            <p><Link href="/results">See the case studies</Link> or <Link href="/pricing">compare plans</Link>.</p>
          </div>
        </div>
      </section>

      <FaqAccordion faqs={FAQS} heading="Questions before you get in touch" idPrefix="cfaq" />
    </main>
  );
}
