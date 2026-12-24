---
title: "Local Business Schema Markup: A Practical Guide"
description: "How to add LocalBusiness schema markup, choose the right subtype, use sameAs, openingHours and areaServed for service-area businesses, and validate it."
url: https://www.bestseocompany.us/blog/local-business-schema
---

- [Home](https://www.bestseocompany.us/)
- [Blog](https://www.bestseocompany.us/blog)
- Schema Markup for Local Businesses: A Practical Guide

Schema Technical SEO Local SEO 8 min read Nov 18, 2026 By the Best SEO Company team

# Schema Markup for Local Businesses: A Practical Guide

In short

Local business schema is structured data, usually in JSON-LD, that describes your business to search engines. Use the most specific LocalBusiness subtype, include name and address, then add telephone, url, opening hours, geo coordinates, sameAs links and areaServed for service-area businesses. Make sure it matches visible page content, then validate it with Google's Rich Results Test.

On this page
- [What LocalBusiness schema does](#what-localbusiness-schema-does)
- [Choose the right subtype](#choose-the-right-subtype)
- [Required and recommended properties](#required-and-recommended-properties)
- [sameAs, hours and areaServed](#sameas-hours-and-areaserved)
- [A short JSON-LD example](#a-short-json-ld-example)
- [Validate and maintain](#validate-and-maintain)
- [Common schema mistakes to avoid](#common-schema-mistakes-to-avoid)

**Free SEO audit**

See how your site scores in under a minute.

[Run the audit](https://www.bestseocompany.us/tools/seo-audit-tool)

**Key takeaways**
- Use the most specific schema.org subtype, such as Plumber or Dentist, instead of the generic LocalBusiness type.
- Google requires name and address and recommends telephone, url, geo, opening hours and priceRange.
- Use sameAs to connect your website to your official profiles on other platforms.
- Always validate the markup and keep it in sync with what visitors see on the page.

## What LocalBusiness schema does

Schema markup is code that labels facts on your page so machines can read them. LocalBusiness schema describes your business name, address, phone, hours and more. It helps Google, Bing and AI tools connect your website with your business entity.

Schema does not guarantee a rich result or a ranking boost. It removes ambiguity and supports eligibility for some search features. Google recommends JSON-LD, which sits in a script tag and does not change how the page looks.

## Choose the right subtype

Schema.org has many subtypes of LocalBusiness. Using the most specific one gives a clearer signal about what you do. If no subtype fits exactly, use the closest parent type.

Some subtypes sit under more than one branch. Dentist, for example, is both a LocalBusiness and a MedicalOrganization type. Check schema.org for the full list before you choose.

| Business | Schema type |
| --- | --- |
| Plumber | Plumber |
| Electrician | Electrician |
| HVAC company | HVACBusiness |
| Roofing company | RoofingContractor |
| Dental practice | Dentist |
| Law firm | LegalService or Attorney |
| Real estate office | RealEstateAgent |

## Required and recommended properties

Google's local business documentation lists name and address as required. Recommended properties include telephone, url, geo, openingHoursSpecification, priceRange and aggregateRating where appropriate. Fill in as many as you can support with accurate, visible information.

Keep in mind that Google does not show review stars for a business based on reviews it publishes about itself. You can still mark up genuine reviews on pages where they appear. Just do not expect star snippets from self-serving reviews on your own site.

- name: your real business name.
- address: a PostalAddress with street, city, state and ZIP.
- telephone: your main local number.
- url: the page for this location.
- geo: latitude and longitude of the location.
- openingHoursSpecification: days and hours you are open.
- image and logo: real photos and your logo.

Done for you

## Rather have us do this for you?

Best SEO Company plans and does the work: technical fixes, content, local SEO and links, with one plain-English report every month. Plans start at $1,500 a month.

- [**Local SEO** Rank in Google Maps and the local pack for the towns you serve.](https://www.bestseocompany.us/services/local-seo)
- [**Google Business Profile optimization** Categories, services, photos and reviews set up to win calls.](https://www.bestseocompany.us/services/google-business-profile-seo)
- [**Small business SEO** A full monthly plan with the paid tools included.](https://www.bestseocompany.us/services/small-business-seo)

[Book a free consultation](https://www.bestseocompany.us/contact)[Chat on WhatsApp](https://wa.me/13312843670?text=Hello%20Best%20SEO%20Company%20(bestseocompany.us)%2C%20I'd%20like%20to%20talk%20about%20SEO%20help%20for%20my%20website.)[See pricing](https://www.bestseocompany.us/pricing)

[Google Search Console performance report: 4.86K clicks and 32.2K impressions in 28 days, 15.1% CTR, average position 7.5](https://www.bestseocompany.us/results/client-website-28-days-15-percent-ctr)

**Real result:** a client website earned 4.86K clicks from Google in 28 days at a 15.1% click-through rate. [See all case studies](https://www.bestseocompany.us/results)

## sameAs, hours and areaServed

The sameAs property lists URLs of your official profiles elsewhere, such as Facebook, LinkedIn, Yelp and your Google Business Profile. It helps search engines confirm that these profiles belong to the same entity. Only include profiles you control.

Use openingHoursSpecification for structured hours, including separate entries for different days. Service-area businesses that do not serve customers at their address can use areaServed to list the cities, counties or regions they cover. Keep the area consistent with your Google Business Profile.

## A short JSON-LD example

`Here is a minimal example for a plumber. Replace every value with your own details. Place the code in a script tag with type application/ld+json. {"@context": "https://schema.org", "@type": "Plumber", "name": "Example Plumbing Co.", "url": "https://www.example.com/", "telephone": "+1-555-555-0100", "address": {"@type": "PostalAddress", "streetAddress": "123 Main St", "addressLocality": "Austin", "addressRegion": "TX", "postalCode": "78701", "addressCountry": "US"}, "openingHoursSpecification": [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "08:00", "closes": "17:00"}], "areaServed": ["Austin", "Round Rock", "Cedar Park"], "sameAs": ["https://www.facebook.com/exampleplumbing"]}`

For multiple locations, give each location page its own block with that location's details. Link each one to the main brand with the parentOrganization property. Do not put every location's address on every page.

## Validate and maintain

Test every template with Google's Rich Results Test and the Schema Markup Validator at validator.schema.org. Fix errors first, then review warnings to see which ones are worth addressing. Recheck after site updates, since theme or plugin changes can break markup.

Make sure structured data matches the visible page. If your hours change on the page and your Google profile, update the schema too. Markup that contradicts the page can be ignored or treated as spam.

- Run the Rich Results Test on each template.
- Check the Enhancements reports in Search Console.
- Update schema whenever hours, phone or address change.
- Avoid marking up content that visitors cannot see.

## Common schema mistakes to avoid

Most schema problems come from templates and plugins that add markup automatically. Two plugins can output conflicting blocks for the same business. Old hours or phone numbers can also sit in markup long after the page was updated.

Another common issue is using the wrong type or the wrong page. A generic Organization block on every page is fine, but LocalBusiness details belong on the page that describes that location. Review your markup in the page source to see what is actually being output.

- Duplicate or conflicting LocalBusiness blocks from several plugins.
- Hours or phone numbers that differ from the visible page.
- Marking up reviews that are not shown on the page.
- Using a vague type when a specific subtype exists.
- Listing every location's address on a single page.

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

Google has not described it as a direct ranking factor. It helps search engines understand your business and can support eligibility for some search features, which makes it worth adding.

Include your address if it is public and matches your Google profile. If you hide your address, use areaServed to describe where you work and keep the markup consistent with what your site shows.

Put it on the home page for a single-location business, or on each location page for multi-location businesses. Use JSON-LD in the page head or body.

## Read next

[Service **Technical SEO**](https://www.bestseocompany.us/services/technical-seo)
[Guide **What is SEO schema for real estate?**](https://www.bestseocompany.us/guides/real-estate-schema)
[Blog **How to Write Service Pages That Rank and Convert**](https://www.bestseocompany.us/blog/service-pages-that-rank)
[Latest post **Real Estate SEO: 12 Tips for Agents and Brokers**](https://www.bestseocompany.us/blog/real-estate-seo-tips)
[Latest post **Restaurant SEO Checklist: Get Found on Google Maps**](https://www.bestseocompany.us/blog/restaurant-seo-checklist)
[Latest post **Local SEO for Law Firms: How to Win the Map Pack**](https://www.bestseocompany.us/blog/law-firm-local-seo)

## Want an expert to look at your site?

Send your website and we'll audit it for free, then tell you what to fix first.
