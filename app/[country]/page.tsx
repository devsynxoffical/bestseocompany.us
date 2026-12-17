import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { intlHreflang } from "@/data/international-types";
import { countryPages, getIntl } from "@/data/international";
import { IntlView } from "@/components/pages/IntlView";

type Params = { params: Promise<{ country: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return countryPages().map((p) => ({ country: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getIntl((await params).country);
  if (!p || p.kind !== "country") return {};
  return buildMetadata({ hreflang: intlHreflang(p), title: p.title, description: p.metaDescription, path: `/${p.slug}`, keywords: [p.keyword, `seo agency ${p.short.replace(/^the /, "").toLowerCase()}`, `seo services ${p.short.replace(/^the /, "").toLowerCase()}`] });
}

export default async function CountryPage({ params }: Params) {
  const p = getIntl((await params).country);
  if (!p || p.kind !== "country") notFound();
  return <IntlView p={p} />;
}
