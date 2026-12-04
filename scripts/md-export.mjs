// Post-build step for the static (Hostinger) export.
// 1) Writes a Markdown copy of every page next to its HTML (out/pricing.html -> out/pricing.md, home -> out/index.md),
//    served by .htaccess when an agent sends "Accept: text/markdown".
// 2) Writes out/api/site-index.json (path, title, description) used by the MCP endpoint (api/mcp.php).
// No dependencies: a small converter for the site's own, predictable markup.
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = process.argv[2] || "out";
const ORIGIN = "https://www.bestseocompany.us";
const SKIP = /^(404|_not-found|500)\.html$/;

const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { if (n !== "_next" && n !== "api") walk(p); }
    else if (n.endsWith(".html") && !SKIP.test(n)) files.push(p);
  }
})(OUT);

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', hellip: "...", middot: "·", times: "×", copy: "©" };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
  e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e.toLowerCase()] ?? m);
const abs = (h) => (h.startsWith("/") ? ORIGIN + h : h);
const meta = (html, re) => decode((html.match(re) || [])[1] || "").trim();

function toMd(h) {
  h = h
    .replace(/<(script|style|svg|noscript|form|button|template|canvas|video|iframe)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(b|i|em|span|strong)\b[^>]*aria-hidden="true"[^>]*>[^<]*<\/\1>/gi, "")
    .replace(/<(input|select|textarea|img)\b[^>]*>/gi, (m) => {
      if (!/^<img/i.test(m)) return "";
      const alt = (m.match(/alt="([^"]*)"/) || [])[1];
      return alt ? ` ${alt} ` : "";
    });
  // block elements
  h = h.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n\n${"#".repeat(+n)} ${inline(t.replace(/<\/span>/gi, " ").replace(/<\/?(em|i|strong|b|span)\b[^>]*>/gi, ""))}\n\n`);
  h = h.replace(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, (_, tb) => {
    let first = true;
    return "\n\n" + tb.replace(/<\/?(thead|tbody|tfoot|caption)\b[^>]*>/gi, "").replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (__, r) => {
      const cells = [...r.matchAll(/<(t[hd])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((c) => inline(c[2]).replace(/\|/g, "/"));
      const sep = first ? `\n|${cells.map(() => " --- |").join("")}` : "";
      first = false;
      return `\n| ${cells.join(" | ")} |${sep}`;
    }).replace(/>\s+</g, "><") + "\n\n";
  });
  h = h.replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_, r) => {
    const cells = [...r.matchAll(/<(t[hd])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((c) => inline(c[2]).replace(/\|/g, "/"));
    const head = /<th\b/i.test(r);
    return `\n| ${cells.join(" | ")} |${head ? `\n|${cells.map(() => " --- |").join("")}` : ""}`;
  });
  h = h.replace(/<\/(table|thead|tbody)>/gi, "\n\n");
  h = h.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${inline(t)}`);
  h = h.replace(/<\/(ul|ol)>/gi, "\n\n");
  h = h.replace(/<(dt)\b[^>]*>([\s\S]*?)<\/dt>/gi, (_, __, t) => `\n\n**${inline(t)}**`);
  h = h.replace(/<(p|dd|blockquote|summary|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `\n\n${inline(t)}\n\n`);
  h = h.replace(/<br\s*\/?>/gi, "\n");
  h = h.replace(/<\/(div|section|article|details|header|aside|nav)>/gi, "\n");
  return inline(h, true)
    .split("\n").map((l) => l.replace(/[ \t]+/g, " ").trim()).join("\n")
    .replace(/\n{3,}/g, "\n\n").trim();
}
function inline(t, keepNl = false) {
  t = t
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, txt) => {
      const label = inline(txt).trim();
      return label ? `[${label}](${abs(decode(href))})` : "";
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, x) => (x.trim() ? `**${x.trim()}**` : ""))
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, x) => (x.trim() ? `*${x.trim()}*` : ""))
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, "`$1`")
    .replace(/<[^>]+>/g, " ");
  t = decode(t);
  return keepNl ? t : t.replace(/\s+/g, " ").trim();
}

const index = [];
for (const f of files) {
  const html = readFileSync(f, "utf8");
  const rel = relative(OUT, f).replace(/\\/g, "/").replace(/\.html$/, "");
  const path = rel === "index" ? "/" : `/${rel}`;
  const title = meta(html, /<title>([\s\S]*?)<\/title>/i);
  const description = meta(html, /<meta name="description" content="([^"]*)"/i);
  const robots = meta(html, /<meta name="robots" content="([^"]*)"/i);
  const main = (html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i) || [])[1];
  if (!main) continue;
  const body = toMd(main);
  const md = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nurl: ${ORIGIN}${path === "/" ? "/" : path}\n---\n\n${body}\n`;
  writeFileSync(f.replace(/\.html$/, ".md"), md);
  if (!/noindex/i.test(robots)) index.push({ path, title, description });
}
index.sort((a, b) => a.path.localeCompare(b.path));
mkdirSync(join(OUT, "api"), { recursive: true });
writeFileSync(join(OUT, "api", "site-index.json"), JSON.stringify(index));
console.log(`Markdown: ${files.length} pages converted, ${index.length} indexed for MCP`);
