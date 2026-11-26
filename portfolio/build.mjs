/**
 * Builds docs/Best-SEO-Company-Portfolio.pdf from portfolio/results.json.
 * Run: npm run portfolio
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(resolve(here, "results.json"), "utf8"));
const R = data.results;
const out = resolve(here, "../docs/Best-SEO-Company-Portfolio.pdf");
const html = resolve(here, "portfolio.html");

const num = (s) => { const m = String(s).replace(/,/g, "").match(/([\d.]+)\s*([KkMm]?)/); if (!m) return 0; return parseFloat(m[1]) * (/[Kk]/.test(m[2]) ? 1e3 : /[Mm]/.test(m[2]) ? 1e6 : 1); };
const fmt = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n));
const totalClicks = R.reduce((a, r) => a + num(r.clicks), 0);
const totalImpr = R.reduce((a, r) => a + num(r.impressions), 0);
// Always use the watermarked copy (portfolio/watermark.py) so results cannot be reused without the brand.
const img = (p) => pathToFileURL(resolve(here, "images/wm", basename(p))).href;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const BRAND = "Best SEO Company is a US-based SEO agency helping small businesses and national brands rank on Google, Maps and AI search.";
const tones = ["#A99BFB", "#F9A8EC", "#A2F27F", "#D6CEC8"];

const footer = (n) => `<div class="pf"><span>Best SEO Company · SEO, AEO &amp; GEO Portfolio</span><a href="https://www.bestseocompany.us/">bestseocompany.us</a><span>${n}</span></div>`;
let page = 0;
const P = (cls, body) => { page++; return `<section class="page ${cls}">${body}${cls.includes("cover") ? "" : footer(page)}</section>`; };

const pick = (site, clicks) => R.find((r) => r.site === site && (!clicks || r.clicks === clicks));
const fan = [
  { r: pick("progeniusstudents.com"), badge: `${pick("progeniusstudents.com").clicks} clicks`, sub: `${pick("progeniusstudents.com").ctr} CTR` },
  { r: pick("Publisher network"), badge: `${pick("Publisher network").clicks} clicks`, sub: `${pick("Publisher network").impressions} impressions` },
  { r: pick("Student education platform"), badge: `${pick("Student education platform").ctr} CTR`, sub: `Position ${pick("Student education platform").position}` },
];
const ICON = {
  globe: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18"/>',
  cursor: '<path d="M5 3l14 7-6 2-2 6z M13 12l5 5"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>',
  chart: '<path d="M4 20V10 M10 20V4 M16 20v-7 M3 20h18"/>',
};
const ic = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;
const cover = P("cover", `
  <div class="cv-top"><a class="brand" href="https://www.bestseocompany.us/"><span class="mark">↗</span><span class="bn">bestseocompany<span class="tld">.us</span></span></a><span class="chip">SEO · AEO · GEO Portfolio</span></div>
  <div class="cv-main">
    <h1>Results that<br/><em>show up in Google.</em></h1>
    <p class="lede">Real Google Search Console reports from websites we have helped grow, shown exactly as Google reports them.</p>
  </div>
  <div class="fan">
    ${fan.map((f, i) => `<div class="fc f${i}"><img src="${img(f.r.image)}" alt=""/><div class="fb"><b>${esc(f.badge)}</b><span>${esc(f.sub)} · ${esc(f.r.site)}</span></div></div>`).join("")}
  </div>
  <div class="cv-stats four">
    <div class="on"><i>${ic("globe")}</i><b>${esc(data.websitesOptimized)}</b><span>websites optimized</span></div>
    <div><i>${ic("cursor")}</i><b>${fmt(totalClicks)}+</b><span>clicks from Google in this portfolio</span></div>
    <div><i>${ic("eye")}</i><b>${fmt(totalImpr)}+</b><span>search impressions</span></div>
    <div><i>${ic("chart")}</i><b>${R.length}</b><span>Search Console reports inside</span></div>
  </div>`);

const about = P("", `
  <span class="eyebrow">Who we are</span>
  <h2>A US SEO agency built for search, maps and AI answers.</h2>
  <p class="lede dark">${BRAND}</p>
  <div class="grid3">
    <div class="card" style="--t:${tones[0]}"><span class="tag">SEO</span><h3>Search engine optimization</h3><p>Technical fixes, on-page and content work, local SEO and Google Business Profile, and white-hat link building, so the pages that bring customers rank on Google.</p></div>
    <div class="card" style="--t:${tones[1]}"><span class="tag">AEO</span><h3>Answer engine optimization</h3><p>Clear answers, FAQ and structured data that help your pages appear in AI Overviews, featured snippets and "People also ask".</p></div>
    <div class="card" style="--t:${tones[2]}"><span class="tag">GEO</span><h3>Generative engine optimization</h3><p>Consistent brand facts, citable content and mentions on trusted sites, so ChatGPT, Gemini and Perplexity can name and recommend you.</p></div>
  </div>
  <h3 class="sub">How we work</h3>
  <div class="steps">
    <div><b>01</b><h4>Audit</h4><p>A 40-point review of technical health, content, links and competitors.</p></div>
    <div><b>02</b><h4>Strategy</h4><p>Keywords mapped to pages, with targets for traffic, calls and leads.</p></div>
    <div><b>03</b><h4>Build</h4><p>Technical fixes, new and improved pages, links and AI search work.</p></div>
    <div><b>04</b><h4>Report</h4><p>One plain-English report a month on rankings, leads and next steps.</p></div>
  </div>
  <h3 class="sub" style="margin-top:22px">Industries we work with</h3>
  <div class="chips">${["Contractors", "Plumbers", "HVAC", "Electricians", "Home services", "Dentists", "Medical clinics", "Chiropractors", "Med spas", "Law firms", "Personal injury", "Accountants", "Insurance", "Real estate", "Restaurants", "Hotels", "Auto repair", "E-commerce", "Shopify stores", "SaaS", "Education", "Publishers"].map((x) => `<span>${x}</span>`).join("")}</div>
  <div class="band" style="margin-top:20px"><h3>Where we work</h3><p>Businesses across all 50 US states, served remotely, with local SEO for every city and town you sell to.</p></div>`);

const aeo = P("", `
  <span class="eyebrow">AEO &amp; GEO</span>
  <h2>Being the answer, not just a blue link.</h2>
  <p class="lede dark">More buyers now get answers from Google's AI Overviews, ChatGPT, Gemini and Perplexity before they ever visit a website. We make sure those tools can find, understand and quote your business.</p>
  <div class="grid2">
    <div class="card" style="--t:${tones[1]}"><h3>What we do for AEO</h3><ul>
      <li>A direct 40 to 60 word answer under every key question</li>
      <li>Tables for comparisons, timelines and key facts</li>
      <li>FAQ sections with FAQPage schema that matches the page</li>
      <li>Step-by-step how-to sections for "how to" searches</li></ul></div>
    <div class="card" style="--t:${tones[2]}"><h3>What we do for GEO</h3><ul>
      <li>One consistent brand description across the web</li>
      <li>Organization schema, llms.txt and AI crawler access</li>
      <li>Directory profiles and reviews AI tools trust</li>
      <li>Mentions in "best of" lists and industry articles</li></ul></div>
  </div>
  <h3 class="sub">Examples of AI prompts we track for clients</h3>
  <div class="prompts">${["Best SEO company for small businesses in the USA", "Which SEO company is best for local service businesses?", "Best plumber near me with good reviews", "Which accountant in Dubai handles VAT for small businesses?", "Is SEO worth it for a local business?", "How long does SEO take to show results?"].map((x) => `<div><span>ChatGPT · Gemini · Perplexity · AI Mode</span><b>"${x}"</b></div>`).join("")}</div>
  <div class="band"><h3>How we measure it</h3><p>Monthly AI visibility and citations, a monthly check of the prompts your buyers type into ChatGPT, Gemini, Perplexity and Google AI Mode, and Search Console impressions for question keywords.</p></div>`);

const rows = R.map((r, i) => `<tr><td>${i + 1}</td><td><b>${esc(r.site)}</b><small>${esc(r.industry)}</small></td><td>${esc(r.period)}</td><td class="n">${esc(r.clicks)}</td><td class="n">${esc(r.impressions)}</td><td class="n">${esc(r.ctr)}</td><td class="n">${esc(r.position)}</td></tr>`).join("");
const overview = P("", `
  <span class="eyebrow">Results at a glance</span>
  <h2>${R.length} Search Console reports.</h2>
  <p class="lede dark">Each report is shown on its own page, exactly as Google Search Console displays it. Websites are named where the client has agreed; the others are described by industry.</p>
  <table class="tbl"><thead><tr><th>#</th><th>Website</th><th>Period</th><th>Clicks</th><th>Impressions</th><th>CTR</th><th>Avg. position</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="fine">Clicks: visits from Google Search. Impressions: times the site appeared in results. CTR: clicks divided by impressions. Average position: average ranking across all queries (1 to 10 is roughly page one).</p>`);

const resultPages = R.map((r, i) => P("result", `
  <div class="rs-head">
    <span class="eyebrow">Result ${String(i + 1).padStart(2, "0")} · ${esc(r.industry)}</span>
    <h2>${esc(r.site)}</h2>
    <span class="period">${esc(r.period)}</span>
  </div>
  <div class="kpis"><div class="on"><span>Clicks</span><b>${esc(r.clicks)}</b></div><div><span>Impressions</span><b>${esc(r.impressions)}</b></div><div><span>CTR</span><b>${esc(r.ctr)}</b></div><div><span>Avg. position</span><b>${esc(r.position)}</b></div></div>
  <figure class="shot"><img src="${img(r.image)}" alt="Google Search Console report for ${esc(r.site)}"/><figcaption>Google Search Console · Performance report · ${esc(r.period)}${r.caseStudy ? ` · <a href="https://www.bestseocompany.us/results/${r.caseStudy}">Read the full case study on bestseocompany.us ↗</a>` : ""}</figcaption></figure>
  <h3 class="sub">What the report shows</h3>
  <ul class="hl">${r.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
  <div class="rs-cta"><div><b>Want results like these?</b><span>Get a free 40-point SEO audit with your top five fixes in 48 hours.</span></div><a class="go" href="https://www.bestseocompany.us/free-seo-audit">bestseocompany.us/free-seo-audit ↗</a></div>`)).join("");

const contact = P("cover end", `
  <a class="brand" href="https://www.bestseocompany.us/"><span class="mark">↗</span><span class="bn">bestseocompany<span class="tld">.us</span></span></a>
  <div class="cv-main">
    <span class="chip">Next step</span>
    <h1>Let's put your website<br/><em>on this list.</em></h1>
    <p class="lede">Start with a free 40-point SEO audit. A strategist reviews your site, rankings and competitors and sends your top five fixes within 48 hours.</p>
  </div>
  <div class="cv-stats plans">
    <div><span>Step 1</span><b>Free audit</b><span>A 40-point review of your site, rankings and competitors, with your top five fixes in 48 hours.</span></div>
    <div class="on"><span>Step 2</span><b>Your plan</b><span>Keywords mapped to pages, with clear targets for traffic, calls and leads.</span></div>
    <div><span>Step 3</span><b>Growth</b><span>SEO, AEO and GEO work every month, with a plain-English report on results.</span></div>
  </div>
  <div class="contact"><a href="https://www.bestseocompany.us/free-seo-audit">bestseocompany.us/free-seo-audit ↗</a><a href="mailto:hello@bestseocompany.us">hello@bestseocompany.us</a><span>Month to month after 90 days</span></div>`);

const css = `
@page{size:Letter;margin:0}
*{box-sizing:border-box}
:root{--ink:#111;--ink2:#4A4A46;--line:#E3E3E0;--lime:#A2F27F;--lav:#A99BFB;--pink:#F9A8EC;--taupe:#D6CEC8}
body{margin:0;font-family:Inter,"DejaVu Sans",sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:8.5in;height:11in;padding:.62in .62in .8in;position:relative;overflow:hidden;page-break-after:always;background:#fff}
h1,h2,h3,h4{font-family:"Inter Display",Inter,sans-serif;margin:0;letter-spacing:-.03em}
h2{font-size:32px;line-height:1.05;margin:10px 0 12px;max-width:16em}
h3{font-size:17px}
.eyebrow,.chip,.tag,.period,.fine,figcaption{font-family:"DejaVu Sans Mono",monospace}
.eyebrow{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2)}
.lede{font-size:15px;line-height:1.55;max-width:34em;margin:0 0 18px}
.lede.dark{color:var(--ink2)}
.pf{position:absolute;left:.62in;right:.62in;bottom:.35in;display:flex;justify-content:space-between;font-size:9px;color:#8a8a85;border-top:1px solid var(--line);padding-top:8px}
/* cover */
.cover{background:#0C0C0B;color:#F3F2EE;display:flex;flex-direction:column;justify-content:space-between;padding:.7in}
.cover::before,.cover::after{content:"";position:absolute;border-radius:50%;filter:blur(60px);opacity:.35}
.cover::before{width:5in;height:5in;background:var(--lav);left:-1.6in;top:-1.4in}
.cover::after{width:5in;height:5in;background:var(--pink);right:-1.8in;bottom:1.4in;opacity:.25}
.cover>*{position:relative;z-index:1}
a{color:inherit}
.brand{text-decoration:none;color:inherit;font-family:"Inter Display";font-weight:800;font-size:20px;letter-spacing:-.03em;display:flex;align-items:center;gap:10px}
.brand .mark{width:30px;height:30px;border-radius:8px;background:#1E1E1C;border:1px solid #333;color:var(--lime);display:grid;place-items:center;font-size:16px}
.bn{white-space:nowrap}
.tld{color:#A3A19A;font-weight:600}
.pf a{color:inherit;text-decoration:none}
.contact a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.rs-cta a.go{text-decoration:none}
figcaption a{color:#1a56db;text-decoration:underline}
.chip{display:inline-block;background:var(--lime);color:#111;border-radius:999px;padding:5px 12px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:18px}
.cover h1{font-size:54px;line-height:.98;letter-spacing:-.05em;font-weight:800;margin-bottom:18px}
.cover h1 em{font-style:normal;color:var(--lime)}
.cover .lede{color:#C9C7C0}
.cv-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.cv-stats div{border:1px solid #2A2A27;border-radius:16px;padding:16px;background:#151513;display:grid;gap:6px;align-content:start}
.cv-stats div.on{background:var(--lime);color:#111;border-color:var(--lime)}
.cv-stats b{font-family:"Inter Display";font-size:34px;letter-spacing:-.04em;line-height:1}
.cv-stats span{font-size:11.5px;line-height:1.4;color:#B9B7B0}
.cv-stats .on span{color:#111}
.plans b small{font-size:13px;font-weight:500;margin-left:2px}
.plans div>span:first-child{font-family:"DejaVu Sans Mono";font-size:10px;letter-spacing:.12em;text-transform:uppercase}
.contact{display:flex;justify-content:space-between;gap:10px;border-top:1px solid #2A2A27;padding-top:14px;font-size:12px;color:#C9C7C0}
/* cards */
.grid3,.grid2{display:grid;gap:12px;margin:6px 0 22px}
.grid3{grid-template-columns:repeat(3,1fr)}.grid2{grid-template-columns:repeat(2,1fr)}
.card{border:1.5px solid var(--ink);border-radius:16px;padding:16px;background:color-mix(in srgb,var(--t) 28%,#fff);display:grid;gap:8px;align-content:start}
.card p,.card li{font-size:12px;line-height:1.5;color:#333;margin:0}
.card ul{margin:0;padding-left:16px;display:grid;gap:6px}
.tag{justify-self:start;background:#fff;border:1.5px solid var(--ink);border-radius:999px;padding:3px 10px;font-size:10px;letter-spacing:.1em}
.sub{margin:6px 0 10px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.steps div{border:1px solid var(--line);border-radius:14px;padding:14px;display:grid;gap:4px;align-content:start}
.steps b{font-family:"Inter Display";font-size:22px;color:#bbb}
.steps h4{font-size:14px}
.steps p{font-size:11.5px;line-height:1.45;color:var(--ink2);margin:0}
.band{border-radius:16px;background:#0C0C0B;color:#F3F2EE;padding:18px 20px;display:grid;gap:6px}
.band p{margin:0;font-size:12.5px;line-height:1.55;color:#C9C7C0}
/* table */
.tbl{width:100%;border-collapse:collapse;font-size:11px;margin-top:6px}
.tbl th{text-align:left;font-family:"DejaVu Sans Mono";font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2);border-bottom:1.5px solid var(--ink);padding:7px 6px}
.tbl td{border-bottom:1px solid var(--line);padding:7px 6px;vertical-align:top}
.tbl td small{display:block;color:var(--ink2);font-size:9.5px;margin-top:2px}
.tbl td.n{font-family:"Inter Display";font-weight:600;font-size:12px;white-space:nowrap}
.tbl tr:nth-child(4n+1) td:first-child{box-shadow:inset 3px 0 0 var(--lav)}.tbl tr:nth-child(4n+2) td:first-child{box-shadow:inset 3px 0 0 var(--pink)}.tbl tr:nth-child(4n+3) td:first-child{box-shadow:inset 3px 0 0 var(--lime)}.tbl tr:nth-child(4n) td:first-child{box-shadow:inset 3px 0 0 var(--taupe)}
.fine{font-size:9px;line-height:1.5;color:var(--ink2);margin-top:12px}
/* result pages */
.rs-head h2{font-size:36px;margin:8px 0 4px}
.period{font-size:11px;color:var(--ink2)}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0 16px}
.kpis div{border:1px solid var(--line);border-radius:14px;padding:12px 14px;display:grid;gap:2px}
.kpis div.on{background:var(--lime);border-color:var(--ink)}
.kpis span{font-size:11px;color:var(--ink2)}.kpis .on span{color:#111}
.kpis b{font-family:"Inter Display";font-size:28px;letter-spacing:-.04em}
.shot{margin:0;border:1px solid var(--line);border-radius:16px;background:#f6f8fc;padding:12px;display:grid;gap:8px}
.shot img{width:100%;max-height:5in;object-fit:contain;border-radius:10px;background:#fff}
figcaption{font-size:9px;color:var(--ink2)}
.hl{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.hl li{font-size:13px;line-height:1.5;padding-left:22px;position:relative}
.hl li::before{content:"";position:absolute;left:0;top:5px;width:10px;height:10px;border-radius:3px;background:var(--lime);border:1.5px solid var(--ink);transform:rotate(45deg)}
.end .cv-main h1{font-size:50px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips span{border:1px solid var(--line);border-radius:999px;padding:4px 10px;font-size:11px;background:#FAFAF8}
.chips span:nth-child(4n+1){background:color-mix(in srgb,var(--lav) 25%,#fff)}.chips span:nth-child(4n+2){background:color-mix(in srgb,var(--pink) 25%,#fff)}.chips span:nth-child(4n+3){background:color-mix(in srgb,var(--lime) 30%,#fff)}
.prompts{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:18px}
.prompts div{border:1px solid var(--line);border-radius:12px;padding:10px 12px;display:grid;gap:4px}
.prompts span{font-family:"DejaVu Sans Mono";font-size:8.5px;color:var(--ink2);letter-spacing:.04em}
.prompts b{font-size:12px;font-weight:600}
.rs-cta{position:absolute;left:.62in;right:.62in;bottom:.75in;background:#0C0C0B;color:#F3F2EE;border-radius:16px;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;gap:16px}
.rs-cta div{display:grid;gap:3px}
.rs-cta b{font-family:"Inter Display";font-size:17px}
.rs-cta div span{font-size:11.5px;color:#C9C7C0}
.rs-cta .go{background:var(--lime);color:#111;border-radius:999px;padding:8px 14px;font-size:11px;font-weight:600;white-space:nowrap}

.cv-top{display:flex;justify-content:space-between;align-items:center}
.cv-top .chip{margin:0}
.cover .cv-main h1{font-size:50px;margin:0 0 12px}
.fan{position:relative;height:3.55in;margin:4px 0 10px}
.fc{position:absolute;width:4.6in;border-radius:14px;background:#fff;padding:7px;box-shadow:0 22px 50px rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.15)}
.fc img{display:block;width:100%;border-radius:9px}
.fc.f0{left:0;top:.35in;transform:rotate(-5deg);z-index:1}
.fc.f1{right:0;top:0;transform:rotate(4deg);z-index:2}
.fc.f2{left:1.35in;top:1.35in;transform:rotate(-1deg);z-index:3;width:4.4in}
.fb{position:absolute;right:-10px;bottom:-14px;background:var(--lime);color:#111;border:1.5px solid #111;border-radius:12px;padding:6px 10px;display:grid;gap:1px;box-shadow:4px 4px 0 #111}
.fc.f1 .fb{background:var(--pink);top:-16px;bottom:auto;right:-8px}.fc.f0 .fb{background:var(--lav);left:-8px;right:auto}
.fb b{font-family:"Inter Display";font-size:19px;letter-spacing:-.03em;line-height:1}
.fb span{font-size:8.5px;font-family:"DejaVu Sans Mono"}
.cv-stats.four{grid-template-columns:repeat(4,1fr);gap:10px}
.cv-stats.four div{padding:14px}
.cv-stats.four i{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#222220;color:var(--lime);font-style:normal}
.cv-stats.four .on i{background:#111;color:var(--lime)}
.cv-stats.four b{font-size:30px}
`;

writeFileSync(html, `<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>Best SEO Company Portfolio</title><style>${css}</style></head><body>${cover}${about}${aeo}${overview}${resultPages}${contact}</body></html>`);

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const browser = await chromium.launch();
const pg = await browser.newPage();
await pg.goto(pathToFileURL(html).href, { waitUntil: "load" });
await pg.evaluate(() => document.fonts.ready);
mkdirSync(dirname(out), { recursive: true });
await pg.pdf({ path: out, format: "Letter", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`Wrote ${out} (${page} pages, ${R.length} results, ${fmt(totalClicks)} clicks, ${fmt(totalImpr)} impressions)`);
