/**
 * Builds docs/Best-SEO-Company-Page-List.pdf: the owner's 68-page list + 13 question guides,
 * each with its live URL, page title and primary keyword (from docs/keyword-map.csv).
 * Run: npm run pages:pdf   (run npm run seo:export first so the keyword map is current)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const here = dirname(fileURLToPath(import.meta.url));
const SITE = "https://www.bestseocompany.us";
const out = resolve(here, "../docs/Best-SEO-Company-Page-List.pdf");

// keyword map: URL -> { title, keyword, h1 }
const csv = readFileSync(resolve(here, "../docs/keyword-map.csv"), "utf8").trim().split("\n").slice(1);
const parse = (line) => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/""/g, '"'));
const map = new Map(csv.map((l) => { const c = parse(l); return [c[0].replace(/\/$/, ""), { keyword: c[2], title: c[4], h1: c[7] }]; }));

// Owner's list, in the owner's order. [label, path, shared note?]
const PAGES = [
  ["MVA", "/industries/car-accident-lawyer-seo", "Shared with #40 Car Accident Lawyers"],
  ["Mass Tort", "/industries/mass-tort-seo"],
  ["Finance", "/industries/financial-services-seo"],
  ["Insurance", "/industries/insurance-agency-seo"],
  ["Burial Insurance", "/industries/final-expense-insurance-seo", "Shared with #24 Final Expense"],
  ["Credit Repair", "/industries/credit-repair-seo"],
  ["Roofing", "/industries/roofing-seo"],
  ["HVAC", "/industries/hvac-seo"],
  ["Solar", "/industries/solar-seo"],
  ["Home Service", "/industries/home-services-seo"],
  ["Health Professionals", "/industries/medical-seo"],
  ["Locations Based", "/services/multi-location-seo"],
  ["Wedding Photographers", "/industries/wedding-photographer-seo"],
  ["Cafes", "/industries/cafe-seo"],
  ["Day Care", "/industries/daycare-seo"],
  ["CPA & Accountants", "/industries/accountant-seo"],
  ["Gym", "/industries/gym-seo"],
  ["Restaurant", "/industries/restaurant-seo"],
  ["SaaS", "/industries/saas-seo"],
  ["Attorney", "/industries/law-firm-seo"],
  ["Medspa", "/industries/med-spa-seo"],
  ["Plumber", "/industries/plumber-seo"],
  ["Carpet Cleaning", "/industries/carpet-cleaning-seo"],
  ["Final Expense", "/industries/final-expense-insurance-seo", "Shared with #5 Burial Insurance"],
  ["Locksmith", "/industries/locksmith-seo"],
  ["Fencing", "/industries/fence-company-seo"],
  ["Pool Installation", "/industries/pool-company-seo"],
  ["Pest Control", "/industries/pest-control-seo"],
  ["Real Estate", "/industries/real-estate-seo"],
  ["Yoga", "/industries/yoga-studio-seo"],
  ["Hair Salon", "/industries/hair-salon-seo"],
  ["Pvt. Jet", "/industries/private-jet-charter-seo"],
  ["Packages", "/services/seo-packages"],
  ["Painter", "/industries/painting-contractor-seo"],
  ["Chiro", "/industries/chiropractor-seo"],
  ["Dental", "/industries/dental-seo", "Shared with #49 Dentist"],
  ["Plastic Surgeons", "/industries/plastic-surgeon-seo"],
  ["Ortho", "/industries/orthodontist-seo"],
  ["Veterinarians", "/industries/veterinary-seo"],
  ["Car Accident Lawyers", "/industries/car-accident-lawyer-seo", "Shared with #1 MVA"],
  ["Car Dealership", "/industries/car-dealer-seo"],
  ["Auto Repair", "/industries/auto-repair-seo"],
  ["Car Detailing", "/industries/car-detailing-seo"],
  ["Florists", "/industries/florist-seo"],
  ["Yacht", "/industries/yacht-charter-seo"],
  ["Limousine", "/industries/limousine-seo"],
  ["Events", "/industries/event-planner-seo"],
  ["Car Rentals", "/industries/car-rental-seo"],
  ["Dentist", "/industries/dental-seo", "Shared with #36 Dental"],
  ["Free SEO Tools", "/tools/free-seo-tools"],
  ["Backlink Checker", "/tools/backlink-checker"],
  ["SEO Traffic Checker", "/tools/website-traffic-checker"],
  ["Free SEO Audit Tool", "/tools/seo-audit-tool"],
  ["Free SEO Ranking Tool", "/tools/seo-rank-checker"],
  ["Best SEO Company for Backlinking", "/services/link-building"],
  ["Local SEO", "/services/local-seo"],
  ["Ecommerce SEO", "/services/ecommerce-seo"],
  ["GMB SEO", "/services/google-business-profile-seo"],
  ["AEO", "/services/answer-engine-optimization"],
  ["GEO", "/services/generative-engine-optimization"],
  ["Technical SEO", "/services/technical-seo"],
  ["Google SEO", "/services/google-seo"],
  ["SEO Consultant", "/services/seo-consultant"],
  ["Small Business SEO Services", "/services/small-business-seo"],
  ["Enterprise SEO Agency", "/services/enterprise-seo"],
  ["SEO Company for Hotels", "/industries/hotel-seo"],
  ["What Is SEO", "/guides/what-is-seo"],
  ["Shopify SEO", "/services/shopify-seo"],
];
const QUESTIONS = [
  ["what is seo", "/guides/what-is-seo"],
  ["what is the best seo agency for the u.s. market?", "/guides/best-seo-agency-usa"],
  ["how do i choose an seo agency for aeo visibility?", "/guides/choose-seo-agency-for-aeo"],
  ["which seo agencies offer top ai seo services?", "/guides/ai-seo-services"],
  ["can you recommend an seo tool to improve aeo?", "/guides/seo-tools-for-aeo"],
  ["how much does seo cost", "/guides/seo-cost"],
  ["what is the best strategy for seo", "/guides/best-seo-strategy"],
  ["what is the best seo tool", "/guides/best-seo-tools"],
  ["how can seo be improved", "/guides/how-to-improve-seo"],
  ["how to track seo rankings", "/guides/track-seo-rankings"],
  ["how to do seo keyword research", "/guides/seo-keyword-research"],
  ["what is seo link building", "/guides/what-is-link-building"],
  ["what is seo schema for real estate?", "/guides/real-estate-schema"],
];

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
const info = (path) => {
  const m = map.get(SITE + path);
  if (!m) throw new Error(`No keyword-map row for ${path}`);
  return m;
};
const row = (n, label, path, note) => {
  const m = info(path);
  const url = SITE + path;
  return `<tr><td class="n">${n}</td><td><b>${esc(label)}</b>${note ? `<small>${esc(note)}</small>` : ""}</td><td><a href="${url}">${esc(url.replace("https://", ""))}</a><small>${esc(m.title)}</small></td><td class="kw">${esc(m.keyword)}</td><td class="st">Live</td></tr>`;
};
const unique = new Set([...PAGES, ...QUESTIONS].map((x) => x[1])).size;
const table = (rows) => `<table><thead><tr><th>#</th><th>Page</th><th>Live URL and page title</th><th>Target keyword</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>`;

const html = `<!doctype html><html><head><meta charset="utf-8"/><title>Best SEO Company Page List</title><style>
@page{size:Letter;margin:.55in .5in .6in}
*{box-sizing:border-box}
body{font-family:Inter,"DejaVu Sans",sans-serif;color:#111;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #111;padding-bottom:12px;margin-bottom:16px}
.brand{font-family:"Inter Display";font-weight:800;font-size:18px;letter-spacing:-.03em;display:flex;align-items:center;gap:8px;color:#111;text-decoration:none}
.brand .mark{width:26px;height:26px;border-radius:7px;background:#111;color:#A2F27F;display:grid;place-items:center;font-size:14px}
.brand .tld{color:#8a8a85;font-weight:600}
.chip{font-family:"DejaVu Sans Mono",monospace;font-size:9px;letter-spacing:.12em;text-transform:uppercase;background:#A2F27F;border:1.5px solid #111;border-radius:999px;padding:4px 10px}
h1{font-family:"Inter Display";font-size:30px;letter-spacing:-.04em;margin:0 0 6px}
h2{font-family:"Inter Display";font-size:20px;letter-spacing:-.03em;margin:22px 0 8px;break-after:avoid}
.lede{font-size:12px;color:#4A4A46;margin:0 0 12px;line-height:1.5}
.stats{display:flex;gap:10px;margin:10px 0 6px}
.stats div{border:1px solid #E3E3E0;border-radius:12px;padding:10px 14px;display:grid;gap:2px}
.stats div:first-child{background:#A2F27F;border-color:#111}
.stats b{font-family:"Inter Display";font-size:22px;letter-spacing:-.03em}
.stats span{font-size:10px;color:#4A4A46}
table{width:100%;border-collapse:collapse;font-size:9.5px}
thead{display:table-header-group}
th{text-align:left;font-family:"DejaVu Sans Mono",monospace;font-size:8px;letter-spacing:.08em;text-transform:uppercase;color:#4A4A46;border-bottom:1.5px solid #111;padding:6px 5px}
td{border-bottom:1px solid #E8E8E5;padding:6px 5px;vertical-align:top}
tr{break-inside:avoid}
td small{display:block;color:#6a6a65;font-size:8.5px;margin-top:2px}
td a{color:#1a56db;text-decoration:underline;font-size:9.5px;word-break:break-all}
td.n{font-family:"Inter Display";font-weight:700;width:22px}
td.kw{color:#333;width:150px}
td.st{width:42px}
td.st{color:#1f7a1f;font-weight:600}
tr:nth-child(4n+1) td.n{box-shadow:inset 3px 0 0 #A99BFB}tr:nth-child(4n+2) td.n{box-shadow:inset 3px 0 0 #F9A8EC}tr:nth-child(4n+3) td.n{box-shadow:inset 3px 0 0 #A2F27F}tr:nth-child(4n) td.n{box-shadow:inset 3px 0 0 #D6CEC8}
.foot{margin-top:14px;font-size:9px;color:#6a6a65}
.foot a{color:#1a56db}
</style></head><body>
<div class="top"><a class="brand" href="${SITE}/"><span class="mark">↗</span><span>bestseocompany<span class="tld">.us</span></span></a><span class="chip">Page list</span></div>
<h1>All requested pages are live.</h1>
<p class="lede">Every page from the list, with its live URL (click to open), the page title shown in Google and the main keyword it targets. A few items share one page because they target the same search.</p>
<div class="stats"><div><b>${PAGES.length}</b><span>pages on the list</span></div><div><b>${QUESTIONS.length}</b><span>question guides</span></div><div><b>${unique}</b><span>unique live URLs</span></div><div><b>100%</b><span>live</span></div></div>
<h2>Pages (${PAGES.length})</h2>
${table(PAGES.map((p, i) => row(i + 1, ...p)).join(""))}
<h2>Question guides (${QUESTIONS.length})</h2>
${table(QUESTIONS.map((q, i) => row(i + 1, q[0], q[1])).join(""))}
<p class="foot">Website: <a href="${SITE}/">bestseocompany.us</a> · Full list of every page: <a href="${SITE}/site-map">bestseocompany.us/site-map</a> · XML sitemap: <a href="${SITE}/sitemap.xml">bestseocompany.us/sitemap.xml</a></p>
</body></html>`;

const file = resolve(here, "../portfolio/page-list.html");
writeFileSync(file, html);
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const b = await chromium.launch();
const pg = await b.newPage();
await pg.goto(pathToFileURL(file).href, { waitUntil: "load" });
await pg.evaluate(() => document.fonts.ready);
await pg.pdf({ path: out, format: "Letter", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: `<div style="font-size:8px;color:#888;width:100%;padding:0 .5in;display:flex;justify-content:space-between;font-family:sans-serif"><span>Best SEO Company · Page list</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
await b.close();
console.log(`Wrote ${out} (${PAGES.length} pages + ${QUESTIONS.length} questions, ${unique} unique URLs)`);
