/**
 * Logos for SEO tools named in guide and blog headings.
 * SVG marks come from the Simple Icons set (public/logos). Tools without a published icon get a
 * neutral monogram, so we never imitate a brand mark. Order matters: the first match wins.
 */
export type ToolLogo = { name: string; test: RegExp; src?: string; mono?: string };

export const TOOL_LOGOS: ToolLogo[] = [
  { name: "Google Search Console", test: /search console/i, src: "/logos/googlesearchconsole.svg" },
  { name: "Google Analytics", test: /google analytics|\bGA4\b/i, src: "/logos/googleanalytics.svg" },
  { name: "PageSpeed Insights", test: /pagespeed/i, src: "/logos/pagespeedinsights.svg" },
  { name: "Lighthouse", test: /lighthouse/i, src: "/logos/lighthouse.svg" },
  { name: "Google Keyword Planner", test: /keyword planner/i, src: "/logos/googleads.svg" },
  { name: "Google Business Profile", test: /google business profile|\bGBP\b/i, src: "/logos/google.svg" },
  { name: "Google Rich Results Test", test: /rich results test/i, src: "/logos/google.svg" },
  { name: "Semrush", test: /semrush/i, src: "/logos/semrush.svg" },
  { name: "Perplexity", test: /perplexity/i, src: "/logos/perplexity.svg" },
  { name: "Yoast", test: /yoast/i, src: "/logos/yoast.svg" },
  { name: "Bing Webmaster Tools", test: /bing webmaster/i, mono: "B" },
  { name: "Screaming Frog", test: /screaming frog/i, mono: "SF" },
  { name: "Ahrefs", test: /ahrefs/i, mono: "A" },
  { name: "Moz", test: /\bmoz\b/i, mono: "M" },
  { name: "Best SEO Company free tools", test: /our free seo|our seo audit tool/i, mono: "BS" },
];

export const logoForHeading = (heading: string) => TOOL_LOGOS.find((t) => t.test.test(heading));
