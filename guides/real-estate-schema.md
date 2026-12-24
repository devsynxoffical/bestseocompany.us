---
title: "Real Estate Schema for SEO: Types, Example, Mistakes"
description: "Real estate schema explained: which schema.org types fit agents, brokerages and listings, a JSON-LD example, how to validate it and the mistakes to avoid."
url: https://www.bestseocompany.us/guides/real-estate-schema
---

- [Home](https://www.bestseocompany.us/)
- [Guides](https://www.bestseocompany.us/guides)
- What is SEO schema for real estate?

Technical SEO 8 min read Updated Nov 18, 2026

# What is SEO schema for real estate?

Short answer

Real estate schema is structured data, usually in JSON-LD, that describes agents, brokerages, listings and events using schema.org types such as RealEstateAgent, Person, SingleFamilyResidence, Offer and Event. Google has no dedicated US listing rich result, so the value lies in clearer entity signals, eligibility for general features like breadcrumbs, and better understanding by AI systems.

[Get a free SEO audit](https://www.bestseocompany.us/free-seo-audit) Your top five fixes, sent within 48 hours.

On this page
- [Structured data basics and JSON-LD](#structured-data-basics-and-json-ld)
- [What schema can and cannot do for real estate](#what-schema-can-and-cannot-do-for-real-estate)
- [Useful schema.org types for agents and brokerages](#useful-schema-org-types-for-agents-and-brokerages)
- [Schema for listings, neighborhoods and open houses](#schema-for-listings-neighborhoods-and-open-houses)
- [JSON-LD example for a RealEstateAgent](#json-ld-example-for-a-realestateagent)
- [How to validate your markup](#how-to-validate-your-markup)
- [Common real estate schema mistakes](#common-real-estate-schema-mistakes)

**Free SEO audit**

See how your site scores in under a minute.

[Run the audit](https://www.bestseocompany.us/tools/seo-audit-tool)

**Key takeaways**
- Use JSON-LD and match every property to content visible on the page.
- RealEstateAgent, Person and Organization describe who you are.
- Residence types, Place and Offer describe listings; Event covers open houses.
- Validate with the Rich Results Test and the Schema Markup Validator.

## Structured data basics and JSON-LD

Structured data is code that labels the facts on a page in a format machines read reliably. It uses the schema.org vocabulary, which defines types such as Person, Organization and Place along with properties like name, address and telephone. Search engines use it to understand who a page is about and how the facts relate.

Google supports three formats, and it recommends JSON-LD. JSON-LD sits in a script tag, usually in the page head, and stays separate from the visible HTML. That makes it easier to add through a CMS, a plugin or a template without touching the page layout.

Structured data has to describe content that users can see on the page. If your markup lists a phone number, review rating or price that is not on the page, it is misleading, and Google can ignore it or take manual action. Treat schema as a description of what the page already shows.

## What schema can and cannot do for real estate

Google does not show a dedicated real estate listing rich result in US search. Adding listing markup will not create special property cards with price and photos in organic results. Be wary of anyone who promises that outcome.

The value is in clarity. Schema tells search engines and AI systems that your page belongs to a specific agent or brokerage, where you operate, who your agents are and which property a page describes. That entity clarity helps connect your website with your Google Business Profile, your agent bios and mentions of you around the web.

Schema also makes pages eligible for general features that Google does support, such as breadcrumbs and organization details like your logo. Google narrowed FAQ rich results to a small set of authoritative government and health sites, so FAQ markup rarely produces a visible feature for real estate. It can still help machines read your Q&A content accurately.

## Useful schema.org types for agents and brokerages

Start with the business entity. RealEstateAgent is a subtype of LocalBusiness on schema.org and fits an individual agent's business or a brokerage office. A larger brokerage can use Organization for the company and RealEstateAgent for each office, each with its own address, phone number and hours.

Use Person for individual agents on bio pages. Include name, jobTitle, image, telephone, email and worksFor to link the agent to the brokerage. Add sameAs links to official profiles, such as the agent's license lookup page or professional profiles, so engines can connect the entity across sites.

Use BreadcrumbList on every page with a clear hierarchy, such as Home, Neighborhoods, Riverside, then a listing. Breadcrumbs help Google show a cleaner URL path and help crawlers understand site structure.

| Schema type | Use it for | Key properties |
| --- | --- | --- |
| RealEstateAgent | Agent business or brokerage office | name, address, telephone, url, areaServed, openingHours |
| Organization / LocalBusiness | Parent brokerage or company | name, logo, url, sameAs, contactPoint |
| Person | Individual agent bio pages | name, jobTitle, image, telephone, worksFor, sameAs |
| SingleFamilyResidence / Apartment / Residence | The property on a listing page | name, address, numberOfRooms, floorSize, geo |
| Place | Neighborhood or area pages | name, geo, address, containedInPlace |
| Offer | Sale or rental terms on a listing | price, priceCurrency, availability, businessFunction |
| BreadcrumbList | Site hierarchy on all pages | itemListElement with position, name, item |
| FAQPage | Visible Q&A sections | mainEntity with Question and acceptedAnswer |
| Event | Open houses | name, startDate, endDate, location, organizer |

Done for you

## Rather have us do this for you?

Best SEO Company plans and does the work: technical fixes, content, local SEO and links, with one plain-English report every month. Plans start at $1,500 a month.

- [**Technical SEO** Crawling, indexing, speed and schema fixed at the source.](https://www.bestseocompany.us/services/technical-seo)
- [**Google SEO services** Pages built to rank on Google for the searches that pay.](https://www.bestseocompany.us/services/google-seo)
- [**SEO consulting** A senior strategist to audit, plan and guide your team.](https://www.bestseocompany.us/services/seo-consultant)

[Book a free consultation](https://www.bestseocompany.us/contact)[Chat on WhatsApp](https://wa.me/13312843670?text=Hello%20Best%20SEO%20Company%20(bestseocompany.us)%2C%20I'd%20like%20to%20talk%20about%20SEO%20help%20for%20my%20website.)[See pricing](https://www.bestseocompany.us/pricing)

[Google Search Console performance report: 4.86K clicks and 32.2K impressions in 28 days, 15.1% CTR, average position 7.5](https://www.bestseocompany.us/results/client-website-28-days-15-percent-ctr)

**Real result:** a client website earned 4.86K clicks from Google in 28 days at a 15.1% click-through rate. [See all case studies](https://www.bestseocompany.us/results)

## Schema for listings, neighborhoods and open houses

For a listing page, describe the property with the most specific residence type that fits. SingleFamilyResidence suits detached homes, Apartment suits a unit, and Residence is the general fallback. Add the address, geo coordinates, number of rooms and floor size as shown on the page.

Describe the sale or rental terms with an Offer that includes price, priceCurrency set to USD and availability. Many sites link the Offer to the property with itemOffered or wrap both in a parent node. Keep prices and status in sync with your listing feed, because stale markup on sold homes sends mixed signals.

Neighborhood and city guide pages can use Place with geo coordinates and a containedInPlace link to the city. Open houses can use Event with a startDate, endDate, location set to the property address and organizer set to the agent. Remove or update the Event once the date passes.

## JSON-LD example for a RealEstateAgent

The example below is for a fictional brokerage office. Replace every value with your own details and make sure each one also appears on the page. Place it inside a script tag with type="application/ld+json".

`{"@context": "https://schema.org", "@type": "RealEstateAgent", "name": "Example Realty Group", "url": "https://www.example.com/", "logo": "https://www.example.com/logo.png", "telephone": "+1-555-010-0199", "address": {"@type": "PostalAddress", "streetAddress": "100 Main Street", "addressLocality": "Springfield", "addressRegion": "IL", "postalCode": "62701", "addressCountry": "US"}, "areaServed": ["Springfield", "Chatham"], "openingHours": "Mo-Fr 09:00-18:00", "sameAs": ["https://www.facebook.com/example"]}`

This block names the business, gives its contact details and address, lists the areas it serves and links to an official profile. Add a Person block for each agent on their bio page, with worksFor pointing back to this business, and use the same name, address and phone number as your Google Business Profile.

## How to validate your markup

Test every template before you roll it out. Google's Rich Results Test shows whether a page is eligible for Google-supported rich results, such as breadcrumbs, and flags errors in those types. It can test a live URL or a pasted code snippet and renders the page the way Googlebot sees it.

The Schema Markup Validator at validator.schema.org checks all schema.org types, including ones Google does not use for rich results, such as RealEstateAgent and SingleFamilyResidence. Use it to catch syntax errors, misspelled properties and wrong nesting.

After launch, watch the Enhancements reports in Google Search Console for errors across many pages. Spot check listing pages after feed updates, since a template change can break markup on every listing at once.

- Rich Results Test: eligibility for Google features and Googlebot rendering
- Schema Markup Validator: full schema.org syntax and property checks
- Search Console Enhancements: sitewide errors and warnings over time

## Common real estate schema mistakes

The most common problems come from templates and plugins that add markup automatically without anyone checking it. A few small errors repeated across hundreds of listing pages can leave your markup ignored. Review a sample of pages from each template at least once a quarter.

Keep the markup honest and consistent. Your name, address and phone number should match across schema, the page, your Google Business Profile and major directories, which supports the entity clarity that makes schema worth doing.

- Marking up details that are not visible on the page, such as hidden prices
- Adding self-serving review or rating markup for your own business
- Leaving sold or expired listings with active Offer markup
- Using a generic type when a more specific one fits
- Inconsistent business name, address or phone across schema and listings
- Duplicate or conflicting blocks from a theme and a plugin at once
- Expecting a special listing rich result that Google does not offer in the US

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

## Follow-up questions.

Schema is not a direct ranking boost. It helps search engines and AI tools understand your business and pages, and it can make pages eligible for features like breadcrumbs. Rankings still depend on content, links, local signals and site quality.

Yes, if the pages are indexable and show unique, accurate listing details. Many IDX setups add basic markup automatically, so test a few pages to see what is there. Avoid adding markup to thin or duplicate listing pages you do not want indexed.

Use RealEstateAgent for the business on the homepage or contact page, and Person on the bio page. Link them with worksFor or by using the same name and details. If you work under a brokerage, reference it as the parent organization.

## Read next

[Industry **Real Estate SEO**](https://www.bestseocompany.us/industries/real-estate-seo)
[Service **Technical SEO**](https://www.bestseocompany.us/services/technical-seo)
[Service **Local SEO**](https://www.bestseocompany.us/services/local-seo)
[Free tool **Free SEO Audit Tool**](https://www.bestseocompany.us/tools/seo-audit-tool)

## Rather have experts handle it?

Send us your website. We'll audit it for free and tell you exactly what to fix first.
