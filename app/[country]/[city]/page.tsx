import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { intlPages, getIntl } from "@/data/international";
import { intlPath, intlHreflang } from "@/data/international-types";
import { IntlView } from "@/components/pages/IntlView";

type Params = { params: Promise<{ country: string; city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return intlPages.filter((p) => p.parent).map((p) => ({ country: p.parent!, city: p.slug }));
}

async function load(params: Params["params"]) {
  const { country, city } = await params;
  const p = getIntl(city, country);
  return p && p.parent === country ? p : undefined;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await load(params);
  if (!p) return {};
  return buildMetadata({ hreflang: intlHreflang(p), title: p.title, description: p.metaDescription, path: intlPath(p), keywords: [p.keyword, `seo agency ${p.name.toLowerCase()}`, `${p.name.toLowerCase()} seo services`] });
}

export default async function IntlCityPage({ params }: Params) {
  const p = await load(params);
  if (!p) notFound();
  return <IntlView p={p} />;
}
