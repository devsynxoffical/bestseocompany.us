import { site } from "@/lib/content";
import type { FAQ } from "./types";
import { plain } from "@/components/ui/Rich";

export const ORG_ID = `${site.url}/#organization`;

export const breadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
});

export const faqSchema = (faqs: FAQ[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
});

export type MonthlyOffer = { name: string; price: number };

export const serviceSchema = (opts: { name: string; description: string; path: string; serviceType: string; audience?: string; offers?: MonthlyOffer[] }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: opts.name,
  description: opts.description,
  url: `${site.url}${opts.path}`,
  serviceType: opts.serviceType,
  areaServed: { "@type": "Country", name: "United States" },
  provider: { "@type": "ProfessionalService", "@id": ORG_ID, name: site.name, url: site.url },
  ...(opts.audience ? { audience: { "@type": "BusinessAudience", audienceType: opts.audience } } : {}),
  ...(opts.offers?.length
    ? {
        offers: opts.offers.map((o) => ({
          "@type": "Offer",
          name: o.name,
          url: `${site.url}/pricing`,
          priceCurrency: "USD",
          price: o.price,
          priceSpecification: { "@type": "UnitPriceSpecification", price: o.price, priceCurrency: "USD", unitText: "MONTH", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } },
        })),
      }
    : {}),
});
