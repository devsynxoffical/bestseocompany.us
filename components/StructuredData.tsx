import { faqs, site } from "@/lib/content";
import { servicePages } from "@/lib/pages";

/** Organization + WebSite JSON-LD. Rendered once in the root layout, so every page names its publisher. */
export function OrgSchema() {
  const org = {
    "@context": "https://schema.org",
    // Organization first so agents and validators find it; ProfessionalService (a LocalBusiness type) keeps the service details valid.
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.domain,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
    image: `${site.url}/opengraph-image`,
    slogan: "Rank #1 with Best SEO Company.",
    areaServed: { "@type": "Country", name: "United States" },
    priceRange: "$1,500-$3,500+ per month",
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, telephone: site.phone, areaServed: "US", availableLanguage: ["English"] },
    knowsAbout: ["Search engine optimization", "Local SEO", "Technical SEO", "Google Business Profile", "Link building", "Answer engine optimization", "Generative engine optimization", "E-commerce SEO", "Schema markup"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "SEO services",
      itemListElement: servicePages.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.name, url: `${site.url}/services/${p.slug}` } })),
    },
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
    openingHours: "Mo-Fr 09:00-18:00",
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
  return (
    <script
      type="application/ld+json"
      // Static, built from our own content file
      dangerouslySetInnerHTML={{ __html: JSON.stringify([org, website]).replace(/</g, "\\u003c") }}
    />
  );
}

/** Homepage FAQ JSON-LD (the Organization and WebSite schema live in the layout). */
export function StructuredData() {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, "\\u003c") }}
    />
  );
}
