---
title: "Core Web Vitals and INP Explained in Plain English"
description: "Core Web Vitals explained simply, with a focus on INP. Learn what LCP, INP and CLS measure, how to check them in Search Console and fix common issues."
url: https://www.bestseocompany.us/blog/core-web-vitals-inp
---

- [Home](https://www.bestseocompany.us/)
- [Blog](https://www.bestseocompany.us/blog)
- Core Web Vitals in Plain English, With a Focus on INP

Technical SEO Page Speed Core Web Vitals 8 min read Nov 18, 2026 By the Best SEO Company team

# Core Web Vitals in Plain English, With a Focus on INP

In short

Core Web Vitals are three Google metrics for real user experience. LCP measures loading, INP measures how quickly a page responds to taps and clicks, and CLS measures visual stability. INP replaced FID in March 2024. A good INP is 200 milliseconds or less. Check field data in PageSpeed Insights and Search Console, then reduce heavy JavaScript.

On this page
- [What Core Web Vitals measure](#what-core-web-vitals-measure)
- [INP explained](#inp-explained)
- [How to measure in PageSpeed Insights and Search Console](#how-to-measure-in-pagespeed-insights-and-search-console)
- [Common INP fixes](#common-inp-fixes)
- [Quick wins for LCP and CLS](#quick-wins-for-lcp-and-cls)
- [Where to start on a small business site](#where-to-start-on-a-small-business-site)

**Free SEO audit**

See how your site scores in under a minute.

[Run the audit](https://www.bestseocompany.us/tools/seo-audit-tool)

**Key takeaways**
- The three Core Web Vitals are LCP for loading, INP for responsiveness and CLS for visual stability.
- INP replaced First Input Delay in March 2024 and looks at interactions across the whole visit.
- Field data from real Chrome users is what Search Console reports, not a single lab test.
- Most INP problems come from too much JavaScript running on the main thread.

## What Core Web Vitals measure

Core Web Vitals are part of Google's page experience signals. They try to capture how a page feels to a real visitor. Each metric has a "good", "needs improvement" and "poor" range, and Google assesses them at the 75th percentile of visits.

Good scores alone will not make a weak page rank. They work more like a baseline for user experience, and they matter most when competing pages are similar in relevance. They also affect conversions, because slow or jumpy pages lose visitors.

| Metric | What it measures | Good | Poor |
| --- | --- | --- | --- |
| LCP (Largest Contentful Paint) | How fast the main content appears | 2.5 seconds or less | Over 4 seconds |
| INP (Interaction to Next Paint) | How fast the page responds to input | 200 ms or less | Over 500 ms |
| CLS (Cumulative Layout Shift) | How much the layout jumps around | 0.1 or less | Over 0.25 |

## INP explained

Interaction to Next Paint measures the delay between a user action and the next visual update on screen. Actions include clicks, taps and key presses. The page records interactions during the visit and reports a value close to the slowest one.

INP replaced First Input Delay as a Core Web Vital in March 2024. FID only measured the delay before the browser began handling the first interaction. INP covers the full response time for interactions throughout the visit, so it catches sluggish menus, filters and forms that FID missed.

- Input delay is the time spent waiting for the main thread to be free.
- Processing time is how long your event handlers take to run.
- Presentation delay is the time to calculate layout and paint the update.

## How to measure in PageSpeed Insights and Search Console

PageSpeed Insights shows two kinds of data. The top section shows field data from the Chrome User Experience Report when enough real visits exist. The lower Lighthouse section is a lab test, which cannot measure INP directly and uses Total Blocking Time as a rough stand-in.

Search Console's Core Web Vitals report groups similar URLs and shows which groups are good, need improvement or are poor. It uses the same field data, collected over a rolling 28-day window. After you fix an issue, you can start validation in the report and watch it update as new data arrives.

- Use PageSpeed Insights to check a single important URL.
- Use Search Console to find patterns across templates.
- Use Chrome DevTools Performance panel to find slow interactions on your own device.
- Add the web-vitals JavaScript library if you want your own real-user data.

Done for you

## Rather have us do this for you?

Best SEO Company plans and does the work: technical fixes, content, local SEO and links, with one plain-English report every month. Plans start at $1,500 a month.

- [**Technical SEO** Crawling, indexing, speed and schema fixed at the source.](https://www.bestseocompany.us/services/technical-seo)
- [**Google SEO services** Pages built to rank on Google for the searches that pay.](https://www.bestseocompany.us/services/google-seo)
- [**SEO consulting** A senior strategist to audit, plan and guide your team.](https://www.bestseocompany.us/services/seo-consultant)

[Book a free consultation](https://www.bestseocompany.us/contact)[Chat on WhatsApp](https://wa.me/13312843670?text=Hello%20Best%20SEO%20Company%20(bestseocompany.us)%2C%20I'd%20like%20to%20talk%20about%20SEO%20help%20for%20my%20website.)[See pricing](https://www.bestseocompany.us/pricing)

[Google Search Console performance report: 4.86K clicks and 32.2K impressions in 28 days, 15.1% CTR, average position 7.5](https://www.bestseocompany.us/results/client-website-28-days-15-percent-ctr)

**Real result:** a client website earned 4.86K clicks from Google in 28 days at a 15.1% click-through rate. [See all case studies](https://www.bestseocompany.us/results)

## Common INP fixes

Most INP problems trace back to JavaScript blocking the main thread. Third-party scripts such as chat widgets, tag managers, ad scripts and heatmap tools are frequent causes. Large single-page app bundles and heavy page builder themes are others.

Start by removing what you do not need, then make the rest do less work at once. Break long tasks into smaller pieces so the browser can respond between them. Show immediate visual feedback when a user clicks, even if the full result takes a moment longer.

- Audit third-party scripts and remove unused ones.
- Load non-critical scripts with defer or after user interaction.
- Split long tasks and yield to the main thread.
- Avoid large DOM sizes, especially on mobile.
- Debounce input handlers on search boxes and filters.

## Quick wins for LCP and CLS

LCP is usually limited by a large hero image, slow server response or render-blocking resources. Compress and properly size the hero image, serve modern formats like WebP or AVIF, and do not lazy-load the main image. A CDN and good caching often help server response time.

CLS comes from content that moves after it first appears. Set width and height on images and video, reserve space for ads and embeds, and avoid inserting banners above existing content. Web fonts can also cause shifts, so use font-display settings and preload key fonts.

## Where to start on a small business site

Focus on the templates that bring in leads, such as the home page, service pages and location pages. Fix issues at the template level so one change improves many URLs. Retest on a mid-range phone on mobile data, since that is closer to what many visitors use.

If your site runs on WordPress or a page builder, check plugins first. Each plugin can add scripts and styles to every page. Removing a few unused plugins and switching to a lighter theme often improves all three metrics at once.

- Check Search Console to see which page groups fail.
- Fix the slowest lead-generating template first.
- Remove or delay third-party scripts that are not essential.
- Retest after each change so you know what helped.

Free consultation

## Talk to an SEO strategist

Tell us about your website and goals. A strategist replies by email within one business day with what to fix first and how we can help.

- Ask for a free 40-point SEO audit of your site
- Published prices, from $1,500 a month
- One plain-English report every month

Prefer email? [info@bestseocompany.us](mailto:info@bestseocompany.us)

[Chat on WhatsApp](https://wa.me/13312843670?text=Hello%20Best%20SEO%20Company%20(bestseocompany.us)%2C%20I'd%20like%20to%20talk%20about%20SEO%20help%20for%20my%20website.)

**Found this useful?**

Add Best SEO Company as a preferred source and Google will show you more of our articles in Top Stories.

[Make us a preferred source on Google](https://www.google.com/preferences/source?q=bestseocompany.us)

FAQ

## Questions about this post.

Google made Interaction to Next Paint a Core Web Vital in March 2024, replacing First Input Delay. FID was then retired from Search Console and other Google tools.

INP needs field data from real Chrome users. If a page or site has too little traffic, the Chrome User Experience Report has no data to show. Lab tests use Total Blocking Time as a rough proxy instead.

It can help at the margins, especially against similar competitors, but relevance and content quality matter much more. Passing scores mainly improve user experience and conversions.

## Read next

[Service **Technical SEO**](https://www.bestseocompany.us/services/technical-seo)
[Free tool **Free SEO Audit Tool**](https://www.bestseocompany.us/tools/seo-audit-tool)
[Guide **How can SEO be improved?**](https://www.bestseocompany.us/guides/how-to-improve-seo)
[Blog **The Website Redesign and Migration SEO Checklist**](https://www.bestseocompany.us/blog/seo-site-migration-checklist)
[Latest post **Real Estate SEO: 12 Tips for Agents and Brokers**](https://www.bestseocompany.us/blog/real-estate-seo-tips)
[Latest post **Restaurant SEO Checklist: Get Found on Google Maps**](https://www.bestseocompany.us/blog/restaurant-seo-checklist)
[Latest post **Local SEO for Law Firms: How to Win the Map Pack**](https://www.bestseocompany.us/blog/law-firm-local-seo)

## Want an expert to look at your site?

Send your website and we'll audit it for free, then tell you what to fix first.
