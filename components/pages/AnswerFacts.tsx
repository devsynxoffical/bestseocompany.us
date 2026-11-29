import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { rich } from "@/components/ui/Rich";

export type KeyFact = { k: string; v: string; href?: string };

/**
 * AEO answer block + GEO key facts. The question is an H2 that repeats how people search,
 * the answer is a 40 to 80 word direct answer, and the facts are short, quotable lines
 * (who it is for, price, timeline, what's included, where, proof).
 */
export function AnswerFacts({ q, a, facts, extra, updated = "November 2026" }: { q: string; a: string; facts: KeyFact[]; extra?: string; updated?: string }) {
  return (
    <section className="block" style={{ paddingTop: 8 }}>
      <div className="wrap af-grid">
        <Reveal className="loc-answer">
          <h2>{q}</h2>
          <p>{rich(a)}</p>
          {extra && <p className="af-extra">{rich(extra)}</p>}
          <span className="loc-updated">Updated {updated}</span>
        </Reveal>
        <Reveal className="af-facts" variant="right">
          <b>Key facts</b>
          <dl>
            {facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.href ? <Link href={f.href}>{f.v}</Link> : f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
