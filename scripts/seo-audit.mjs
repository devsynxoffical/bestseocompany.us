/**
 * Full on-page audit of every sitemap URL (titles, descriptions, slugs, H1, canonical,
 * OG/Twitter, JSON-LD, image alt, internal links). Run against a running server:
 *   BASE=http://localhost:3000 node scripts/seo-audit.mjs
 */
const BASE = process.env.BASE || "http://localhost:3000";
const SITE = "https://www.bestseocompany.us";
const urls = new Set();
for (const sm of ["/sitemap.xml", "/sitemap-locations.xml"]) {
  const x = await (await fetch(BASE + sm)).text();
  for (const m of x.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(m[1].replace(SITE, "") || "/");
}
const get = (h, re) => (h.match(re) || [])[1];
const dec = (s = "") => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const issues = [], titles = new Map(), descs = new Map(), h1s = new Map();
const internal = new Set();
const rows = [];
for (const path of urls) {
  const r = await fetch(BASE + path, { redirect: "manual" });
  const h = await r.text();
  const title = dec(get(h, /<title>([^<]*)<\/title>/));
  const desc = dec(get(h, /<meta name="description" content="([^"]*)"/));
  const canon = get(h, /<link rel="canonical" href="([^"]*)"/);
  const ogT = get(h, /<meta property="og:title" content="([^"]*)"/), ogD = get(h, /<meta property="og:description" content="([^"]*)"/), ogU = get(h, /<meta property="og:url" content="([^"]*)"/), ogI = get(h, /<meta property="og:image" content="([^"]*)"/);
  const tw = get(h, /<meta name="twitter:card" content="([^"]*)"/);
  const h1 = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => dec(m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()));
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
  const imgsNoAlt = [...h.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((t) => !/\balt=/.test(t)).length;
  const robots = get(h, /<meta name="robots" content="([^"]*)"/) || "";
  for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) if (!m[1].startsWith("/_next") && !/\.(png|svg|ico|xml|txt|webp|webmanifest)$/.test(m[1])) internal.add(m[1].replace(/\/$/, "") || "/");
  const p = (msg) => issues.push(`${path}: ${msg}`);
  if (r.status !== 200) p(`status ${r.status}`);
  if (!title) p("no title"); else if (title.length > 60) p(`title ${title.length} chars: "${title}"`); else if (title.length < 25) p(`title short ${title.length}: "${title}"`);
  if (!desc) p("no description"); else if (desc.length > 160) p(`description ${desc.length} chars`); else if (desc.length < 110 && !/privacy|terms|site-map/.test(path)) p(`description short ${desc.length}`);
  if (canon !== SITE + (path === "/" ? "" : path) && !(path === "/" && canon === SITE)) p(`canonical ${canon}`);
  if (h1.length !== 1) p(`${h1.length} H1`);
  if (!ogT || !ogD || !ogI) p(`og missing ${[!ogT && "title", !ogD && "description", !ogI && "image"].filter(Boolean).join(",")}`);
  if (ogU && ogU !== SITE + (path === "/" ? "" : path) && ogU !== SITE + "/") p(`og:url ${ogU}`);
  if (!tw) p("no twitter card");
  if (ld.includes(null)) p("invalid JSON-LD"); if (!ld.length) p("no JSON-LD");
  if (imgsNoAlt) p(`${imgsNoAlt} img without alt`);
  if (/noindex/.test(robots)) p("noindex");
  if (!/^\/[a-z0-9\-/]*$/.test(path) || /--|\/$/.test(path.slice(1)) || path.length > 60) p(`slug format "${path}"`);
  if (/—/.test(h.replace(/<script[\s\S]*?<\/script>/g, ""))) p("em dash in page");
  for (const [map, v] of [[titles, title], [descs, desc], [h1s, h1[0]]]) if (v) map.set(v, [...(map.get(v) || []), path]);
  rows.push({ path, tl: title?.length, dl: desc?.length, title, desc, h1: h1[0], ld: ld.flat().map((x) => x?.["@type"]).join("+") });
}
for (const [label, map] of [["title", titles], ["description", descs], ["H1", h1s]]) for (const [v, ps] of map) if (ps.length > 1) issues.push(`duplicate ${label}: ${ps.join(", ")} -> "${v.slice(0, 70)}"`);
// broken internal links
for (const l of internal) {
  if (urls.has(l)) continue;
  const r = await fetch(BASE + l, { redirect: "manual" });
  if (r.status >= 400) issues.push(`broken internal link -> ${l} (${r.status})`);
}
if (process.env.ROWS) for (const r of rows) console.log(JSON.stringify(r));
console.log(`Audited ${urls.size} URLs, ${internal.size} internal link targets. Issues: ${issues.length}`);
for (const i of issues) console.log("  " + i);
