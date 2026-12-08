# Surffaces local SEO review

Status: completed (on-site changes live) · Date: 2026-12-08 · Site: https://www.surffaces.com/
Owner of off-site actions: Surffaces (Patrick / Erickson)

## Starting point (measured 2026-12-08, before changes)

| Check | Finding |
|---|---|
| Duplicate hosts | `surffaces.com` and `www.surffaces.com` both served the full site (200). Canonicals pointed to www. |
| Structured data | None on any page. |
| Share previews | No Open Graph / Twitter tags. |
| Pages | Homepage + 3 guides. No page per service. |
| Guide dates | No visible or structured date. |
| Speed (iPhone 13, live) | ~340 KB, 12 requests, LCP ≈ 1.9 s. Not a problem. |
| Headings | One H1 with service + location. Good. |
| Google Business Profile | Verified, visible in Google Search, **not yet returned by the Places API** (searched by name, phone and with service-area businesses included). |
| Reviews | 2 customer reviews (5.0) + 1 partner review (kept off the site; should be removed on Google). Local competitors have 80–570 reviews. |

## Changes made (live)

1. **One address:** `.htaccess` 301-redirects `surffaces.com/*` to `https://www.surffaces.com/*`.
2. **Four service pages** (unique content, FAQs, internal links, no invented claims):
   - /services/tile-installation-myrtle-beach.html
   - /services/flooring-installation-myrtle-beach.html
   - /services/kitchen-cabinets-myrtle-beach.html
   - /services/countertops-myrtle-beach.html
   Linked from each service on the homepage ("More about …") and from the footer sitemap.
3. **Structured data (JSON-LD):** homepage `GeneralContractor` (name, phone, email, logo, 24 served towns, Instagram + Google Maps listing, service catalog) + `WebSite` + `FAQPage`; service pages `Service` + `FAQPage` + `BreadcrumbList`; guides `Article` + `BreadcrumbList`.
4. **Open Graph / Twitter tags** on homepage, service pages and guides.
5. **Guide dates:** "November 19, 2026" shown and in `Article` markup.
6. **sitemap.xml** now lists 8 URLs; **llms.txt** added (plain summary of services, guides and service area).

Verified live: redirect, 200s for all new URLs, valid JSON-LD on all 8 pages, no console errors, no horizontal scroll on phone, form handler intact.

## Not done, and why

- **No street address or hours in markup:** not provided; never invented. Add both if you have a public address/hours (must match Google).
- **No location pages per town:** would be thin doorway pages. Add a town page only with real local content (a job done there, photos).
- **Places API Place ID:** listing not available yet; reviews stay manual until then.
- **Full Markdown mirror of every page:** skipped as low value for a 8-page site; llms.txt covers the summary.

## Off-site plan (biggest remaining levers), in order

1. **Reviews:** ask every finished customer the same week, with the review link. Goal: 10 reviews in 60 days, then steady. Reply to every review. Remove the partner review.
2. **Google Business Profile:** primary category "Countertop contractor" or "Flooring contractor" (pick the main revenue line), add the other services, list served towns, add 15+ real job photos, weekly Google posts, the website link `https://www.surffaces.com/`.
3. **Google Search Console + Bing Webmaster Tools:** verify www.surffaces.com, submit sitemap.xml.
4. **Matching listings (same name, phone, website):** Bing Places, Apple Business Connect, Facebook page, Yelp, Houzz, Angi, Nextdoor, BBB.
5. **Local links:** suppliers/showrooms you buy from, builders and designers you work with, Myrtle Beach Area Chamber of Commerce.
6. **Content:** one real project post per month (before/after, town, materials), linked to the matching service page.

## Measure (check monthly)

Search Console: impressions and clicks for "tile / flooring / countertops / cabinets + Myrtle Beach", pages indexed. GBP: calls, website clicks, direction/search views. Form requests and calls.
