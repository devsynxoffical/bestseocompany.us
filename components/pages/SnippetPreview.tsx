"use client";
import { useEffect, useMemo, useState } from "react";

/** Approximate pixel width using the same fonts Google uses on desktop results. */
function width(text: string, font: string) {
  if (typeof document === "undefined") return text.length * 9;
  const c = document.createElement("canvas").getContext("2d");
  if (!c) return text.length * 9;
  c.font = font;
  return c.measureText(text).width;
}
function cut(text: string, font: string, max: number) {
  if (width(text, font) <= max) return text;
  let out = text;
  while (out.length > 0 && width(`${out} ...`, font) > max) out = out.slice(0, out.lastIndexOf(" ") > 0 ? out.lastIndexOf(" ") : out.length - 1);
  return `${out} ...`;
}

const TITLE_FONT = "20px arial";
const DESC_FONT = "14px arial";
const TITLE_PX = 600;
const DESC_PX = 920;

/** Google search snippet preview: title and meta description length by characters and pixels. */
export function SnippetPreview() {
  const [url, setUrl] = useState("https://www.example.com/services/plumbing");
  const [title, setTitle] = useState("Emergency Plumber in Austin, TX | Example Plumbing Co.");
  const [desc, setDesc] = useState("Licensed Austin plumbers for leaks, clogs and water heaters. Upfront pricing and same-day service. Call now or book online in two minutes.");
  // Measure only in the browser, so the server HTML and the first client render match.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const r = useMemo(() => {
    if (!ready) return { tw: 0, dw: 0, t: title, d: desc };
    const tw = width(title, TITLE_FONT);
    const dw = width(desc, DESC_FONT);
    return { tw, dw, t: cut(title, TITLE_FONT, TITLE_PX), d: cut(desc, DESC_FONT, DESC_PX) };
  }, [title, desc, ready]);
  let host = url;
  try { const u = new URL(url); host = `${u.hostname}${u.pathname.replace(/\/$/, "").split("/").filter(Boolean).map((s) => ` › ${s}`).join("")}`; } catch { /* keep raw */ }
  const px = (n: number, max: number) => (ready ? `, about ${Math.round(n)} px of ${max}` : "");
  const status = (chars: number, px: number, maxC: number, maxPx: number) =>
    px > maxPx ? <span className="warn">Likely cut off in Google</span> : chars > maxC ? <span className="warn">Over {maxC} characters</span> : <span className="ok">Fits</span>;
  return (
    <div className="calc">
      <div className="calc-in">
        <label>Page URL<input value={url} onChange={(e) => setUrl(e.target.value)} /></label>
        <label>Title tag<input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <label>Meta description<textarea value={desc} onChange={(e) => setDesc(e.target.value)} /></label>
      </div>
      <div className="calc-out" aria-live="polite">
        <span className="label">Desktop preview</span>
        <div className="snip">
          <div className="snip-url">{host}</div>
          <div className="snip-t">{r.t}</div>
          <div className="snip-d">{r.d}</div>
        </div>
        <dl>
          <div><dt>Title: {title.length} characters{px(r.tw, TITLE_PX)}</dt><dd>{status(title.length, r.tw, 60, TITLE_PX)}</dd></div>
          <div><dt>Description: {desc.length} characters{px(r.dw, DESC_PX)}</dt><dd>{status(desc.length, r.dw, 155, DESC_PX)}</dd></div>
        </dl>
        <p className="calc-note">Pixel widths are estimates. Google may also rewrite titles and descriptions it thinks do not match the page.</p>
      </div>
    </div>
  );
}
