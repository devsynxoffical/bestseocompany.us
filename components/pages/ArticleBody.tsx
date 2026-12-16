import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { rich } from "@/components/ui/Rich";
import type { GuideSection } from "@/lib/pages/types";
import { TocSpy } from "./TocSpy";
import { Reveal } from "@/components/ui/Reveal";
import { PreferredSourceCallout } from "@/components/ui/PreferredSource";
import { logoForHeading } from "@/lib/tool-logos";
import type { ReactNode } from "react";
import { Fragment } from "react";

/** Phones get a 700px copy of wide figures when one exists next to the original (name-700.webp). */
const figSrcSet = (src: string, width?: number) => {
  if (!width || width <= 900 || !src.endsWith(".webp")) return {};
  const small = src.replace(/\.webp$/, "-700.webp");
  return existsSync(join(process.cwd(), "public", small)) ? { srcSet: `${small} 700w, ${src} ${width}w`, sizes: "(max-width: 760px) 100vw, 760px" } : {};
};

export const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Two-column article layout: sticky table of contents + takeaways, sections, tables and code. */
function HeadingLogo({ heading }: { heading: string }) {
  const l = logoForHeading(heading);
  if (!l) return null;
  return l.src ? (
    <span className="g-logo"><img src={l.src} alt="" width={28} height={28} loading="lazy" /></span>
  ) : (
    <span className="g-logo g-logo--mono" aria-hidden="true">{l.mono}</span>
  );
}

export function ArticleBody({ takeaways, sections, followCta = true, midSlot, endSlot, logos = false }: { takeaways: string[]; sections: GuideSection[]; followCta?: boolean; midSlot?: ReactNode; endSlot?: ReactNode; logos?: boolean }) {
  const mid = Math.max(1, Math.floor(sections.length / 2));
  const toc = sections.map((s) => ({ id: anchor(s.heading), label: s.heading }));
  return (
    <div className="wrap g-body">
      <aside className="g-side">
        <TocSpy items={toc} />
        <div className="g-side-cta">
          <b>Free SEO audit</b>
          <p>See how your site scores in under a minute.</p>
          <Link href="/tools/seo-audit-tool" className="btn">Run the audit <span className="arrow" aria-hidden="true">↗</span></Link>
        </div>
      </aside>
      <article className="g-article">
        <Reveal className="g-takeaways">
          <b>Key takeaways</b>
          <ul>{takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
        </Reveal>
        {sections.map((s, si) => (
          <Fragment key={s.heading}>
          {midSlot && si === mid && midSlot}
          <section id={anchor(s.heading)} className="g-sec">
            <h2>{logos && <HeadingLogo heading={s.heading} />}{s.heading}</h2>
            {s.paragraphs.map((t, i) =>
              t.trim().startsWith("{") || t.includes('"@context"') ? (
                <pre key={i} className="g-code"><code>{t}</code></pre>
              ) : (
                <p key={i}>{rich(t)}</p>
              ),
            )}
            {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{rich(b)}</li>)}</ul>}
            {s.table && (
              <div className="g-table">
                <table>
                  <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => (ci === 0 ? <th key={ci} scope="row">{c}</th> : <td key={ci}>{c}</td>))}</tr>)}</tbody>
                </table>
              </div>
            )}
            {s.figure && (
              <figure className="g-fig">
                {s.figure.href ? (
                  <Link href={s.figure.href}><img src={s.figure.src} {...figSrcSet(s.figure.src, s.figure.width)} alt={s.figure.alt} width={s.figure.width} height={s.figure.height} loading="lazy" decoding="async" /></Link>
                ) : (
                  <img src={s.figure.src} {...figSrcSet(s.figure.src, s.figure.width)} alt={s.figure.alt} width={s.figure.width} height={s.figure.height} loading="lazy" decoding="async" />
                )}
                <figcaption>{rich(s.figure.caption)}</figcaption>
              </figure>
            )}
          </section>
          </Fragment>
        ))}
        {endSlot}
        {followCta && <PreferredSourceCallout />}
      </article>
    </div>
  );
}
