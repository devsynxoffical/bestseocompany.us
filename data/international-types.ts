/**
 * International location pages (owner request, 8 Dec 2026): country hubs and city pages
 * outside the US. The US stays the primary market; these pages follow the same rules as
 * data/locations.ts:
 * - Every number comes from a public, official source linked on the page.
 * - No offices, addresses, clients, reviews or local teams are claimed. Service schema with
 *   areaServed, never LocalBusiness.
 * - Published plans are in US dollars. Do not show converted prices.
 * - Copy stays at least 60 percent unique against sibling pages (npm run seo:uniq).
 */
import type { Fact, FAQ, IndustryMatch } from "./locations";

export type IntlPage = {
  slug: string;               // "uk" for a country, "london" for a city
  parent?: string;            // country slug, regions and cities only
  kind: "country" | "region" | "city"; // regions (states, provinces, emirates) and cities sit under their country
  name: string;               // "United Kingdom", "London"
  short: string;              // used in prose: "the UK", "London"
  country: string;            // "United Kingdom"
  keyword: string;            // primary keyword, one per page
  title: string;              // 60 characters or fewer
  metaDescription: string;    // 160 characters or fewer
  h1: string;
  answer: string;             // 60 to 100 word answer block
  marketIntro: string;
  facts: Fact[];              // 3 or more, each with a source URL
  industries: IndustryMatch[];// exactly 3 industry slugs
  industriesNote?: string;    // subhead for the industries section; defaults to "matched to the sectors with the most businesses"
  searchNotes: { title: string; body: string }[];
  offer: { title: string; body: string; href: string }[];
  areas: string[];            // text only
  areasNote: string;
  results: string[];          // 1 or 2 Search Console report ids (lib/results.ts), different on every page
  faqs: FAQ[];                // 4 to 6
  choose?: { title: string; body: string }[];       // optional "How to choose an SEO company in X"
  firstNinety?: { when: string; body: string }[];   // optional "Your first 90 days with us in X"
  updated: string;            // ISO date
};

/** Country slug to its ISO 3166 code, for hreflang (all pages are written in English). */
const ISO: Record<string, string> = { uk: "GB", australia: "AU", germany: "DE", canada: "CA", uae: "AE", "saudi-arabia": "SA", qatar: "QA", kuwait: "KW", oman: "OM", bahrain: "BH", india: "IN" };
export const intlHreflang = (p: IntlPage) => `en-${ISO[p.kind === "country" ? p.slug : p.parent ?? ""] ?? "US"}`;

export const intlPath = (p: IntlPage) => (p.kind === "country" ? `/${p.slug}` : `/${p.parent}/${p.slug}`);
