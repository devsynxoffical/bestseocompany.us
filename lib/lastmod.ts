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
