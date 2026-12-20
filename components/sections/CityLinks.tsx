import Link from "next/link";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { locationPages } from "@/data/locations";
import { countryPages, intlCities } from "@/data/international";
import { intlPath } from "@/data/international-types";

/**
 * Homepage section listing every location page (owner request, 20 Dec 2026), so search engines reach the
 * city pages from the page they crawl most. Built from the page data: new city pages appear here automatically.
 */
export function CityLinks() {
  const usStates = locationPages.filter((p) => p.kind === "state");
  const usCities = locationPages.filter((p) => p.kind === "city");
  const rows: { name: string; href: string; links: { href: string; label: string }[] }[] = [
    { name: "United States", href: "/locations", links: [...usStates, ...usCities].map((p) => ({ href: `/locations/${p.slug}`, label: p.name })) },
    ...countryPages().map((c) => ({ name: c.name, href: intlPath(c), links: intlCities(c.slug).map((x) => ({ href: intlPath(x), label: x.name })) })),
  ];
  return (
    <section className="block" id="cities" style={{ paddingTop: 24 }}>
      <div className="wrap">
        <div className="sec-head">
          <SplitText parts={["Cities we cover."]} />
          <Reveal as="p">The US is our home market. We also take on work abroad. Each page has local business data, search notes and our published prices.</Reveal>
        </div>
        <ul className="home-cities">
          {rows.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="home-cities-country">SEO in {r.name.replace(/^United States$/, "the US").replace(/^United Kingdom$/, "the UK").replace(/^United Arab Emirates$/, "the UAE")}</Link>
              {r.links.length > 0 && (
                <span className="home-cities-list">
                  {r.links.map((l, i) => (
                    <span key={l.href}>{i > 0 && ", "}<Link href={l.href}>{l.label}</Link></span>
                  ))}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
