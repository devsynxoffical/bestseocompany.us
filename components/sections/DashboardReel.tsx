"use client";

import { useRef } from "react";
import { dashboard } from "@/lib/content";
import { CountUp } from "@/components/ui/CountUp";
import { useRafLoop } from "@/hooks/useRafLoop";
import { useReveal } from "@/hooks/useReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clamp } from "@/lib/utils";

/** Dark reporting dashboard that grows to full size as it scrolls in; bars rise when visible. */
export function DashboardReel() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useRafLoop(() => {
    const s = section.current, b = box.current;
    if (!s || !b) return;
    const r = s.getBoundingClientRect();
    b.style.setProperty("--p", clamp((window.innerHeight - r.top) / (window.innerHeight * 0.8), 0, 1).toFixed(3));
  }, !reduced);

  return (
    <section className="reel" ref={section}>
      <div className="wrap">
        <div className="reel-box" ref={box}>
          <div className="reel-top">
            <h2>Your growth, <em>reported</em> every month.</h2>
            <span className="label" style={{ color: "#9C9A93" }}>Real client report: <a href="/results/education-website-6-months" style={{ color: "inherit" }}>education website</a></span>
          </div>
          <div className="kpis">
            {dashboard.kpis.map((k) => (
              <div className="kpi" key={k.label}>
                <span>{k.label}</span>
                <b><CountUp to={k.value} separator={k.separator} decimals={k.decimals} /></b>
                <small>{k.delta}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
