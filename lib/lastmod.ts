import { execSync } from "node:child_process";

/**
 * Real last-modified dates for the sitemap, taken from the git history of each page's
 * source files at build time. Falls back to the build date if git is unavailable.
 */
const cache = new Map<string, Date>();
export function lastModified(...files: string[]): Date {
  const key = files.join("|");
  const hit = cache.get(key);
  if (hit) return hit;
  let latest = 0;
  for (const f of files) {
    try {
      const iso = execSync(`git log -1 --format=%cI -- "${f}"`, { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
      if (iso) latest = Math.max(latest, Date.parse(iso));
    } catch {
      /* ignore */
    }
  }
  const d = latest ? new Date(latest) : new Date();
  cache.set(key, d);
  return d;
}

/**
 * Per-page last-modified dates from seo-ops/lastmod.json. Each page keeps the date of its
 * own last content change: the ledger stores a hash of the page's data and the date it
 * last changed. When the data changes, the date moves to today and the ledger is updated
 * (commit the file after the build). A page with an `updated` date uses that date.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
type Ledger = Record<string, { date: string; hash: string | null }>;
const LEDGER = "seo-ops/lastmod.json";
let ledger: Ledger | null = null;
function load(): Ledger {
  if (!ledger) {
    try { ledger = JSON.parse(readFileSync(LEDGER, "utf8")) as Ledger; } catch { ledger = {}; }
  }
  return ledger;
}
export function pageLastModified(path: string, data: unknown, fallback: Date): Date {
  const updated = (data as { updated?: string })?.updated;
  const l = load();
  const hash = createHash("sha1").update(JSON.stringify(data)).digest("hex");
  const e = l[path];
  let date: Date;
  if (e && (e.hash === null || e.hash === hash)) {
    date = new Date(e.date);
    if (e.hash === null) { l[path] = { date: e.date, hash }; save(); }
  } else if (e) {
    date = new Date();
    l[path] = { date: date.toISOString(), hash };
    save();
  } else {
    date = fallback;
    l[path] = { date: fallback.toISOString(), hash };
    save();
  }
  if (updated) {
    const u = new Date(`${updated}T12:00:00Z`);
    if (u > date) return u;
  }
  return date;
}
function save() {
  try {
    const sorted = Object.fromEntries(Object.entries(load()).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(LEDGER, JSON.stringify(sorted, null, 1) + "\n");
  } catch { /* read-only build: keep in-memory dates */ }
}
