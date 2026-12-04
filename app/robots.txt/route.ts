import { site } from "@/lib/content";

/**
 * robots.txt, written by hand so it can carry a Content-Signal line (contentsignals.org),
 * which Next's MetadataRoute.Robots type cannot express.
 * Search engines and AI assistants are welcome: being crawlable and citable by AI search
 * (ChatGPT, Perplexity, Claude, Gemini, Copilot) is part of our GEO strategy, and the
 * training crawlers below (GPTBot, Google-Extended, CCBot...) are already allowed, so the
 * signal says yes to all three uses. Change ai-train to "no" here if that policy changes.
 */
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

const AI_AND_SEARCH_BOTS = [
  "Googlebot", "Bingbot", "Applebot", "DuckDuckBot",
  "Google-Extended", "Applebot-Extended",
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "CCBot", "Meta-ExternalAgent",
];

const group = (agents: string[]) =>
  [...agents.map((a) => `User-Agent: ${a}`), `Content-Signal: ${CONTENT_SIGNAL}`, "Allow: /", "Disallow: /api/"].join("\n");

export const dynamic = "force-static";

export function GET() {
  const body = [
    "# As a condition of accessing this website, you agree to abide by the following content signals:",
    "# search: building a search index and providing search results (links and short excerpts).",
    "# ai-input: inputting content into AI models for real-time answers (retrieval, grounding, citations).",
    "# ai-train: training or fine-tuning AI models.",
    "",
    group(["*"]),
    "",
    group(AI_AND_SEARCH_BOTS),
    "",
    `Host: ${site.url}`,
    `Sitemap: ${site.url}/sitemap.xml`,
    `Sitemap: ${site.url}/sitemap-locations.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
