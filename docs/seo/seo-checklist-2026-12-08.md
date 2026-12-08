# SEO checklist: surffaces.com

Based on Rafael Coltro's "Por que meu site não aparece no Google?" guide + checklist. Run on 2026-12-08 for every page in sitemap.xml (home, 4 service pages, 3 guides).
✅ done and verified · 👤 needs the owner's account · — not applicable

## Discovery and indexing

| Item | Status | Evidence |
|---|---|---|
| Site verified in Google Search Console | ✅ | Verified 2026-12-08 (URL-prefix property https://www.surffaces.com/, HTML tag on the homepage, keep it in place). |
| Inspected each service URL and requested indexing | ✅ | 2026-12-08: indexing requested for the 4 service pages in Search Console. Check their status again in a week. |
| Declared canonical vs. Google's chosen canonical | ✅ / 👤 | All 8 pages declare themselves as canonical (www, HTTPS). Google's choice is visible in Search Console. |
| Live test after fixes | ✅ | Done with the indexing requests on 2026-12-08. |
| Page opens on HTTPS and returns 200 | ✅ | All 8 URLs: 200, no redirect. |

## Crawling and sitemap

| Item | Status | Evidence |
|---|---|---|
| robots.txt rules | ✅ | Allows everything except /private/, the form handler and the thank-you page. Lists the sitemap. |
| noindex in HTML and HTTP header | ✅ | No `noindex` meta tag and no `X-Robots-Tag` header on any page. |
| Internal link to each service | ✅ | "More about …" in each service on the homepage + footer sitemap + links between service pages. |
| Final URLs in sitemap | ✅ | 8 URLs, all final HTTPS www addresses returning 200. sitemap.xml submitted in Search Console 2026-12-08. |
| Old addresses redirect | ✅ | `surffaces.com/*` → 301 → `https://www.surffaces.com/*`; http → https. |

## Bing and updates

| Item | Status | Evidence |
|---|---|---|
| Bing Webmaster Tools verified | ✅ | 2026-12-08: imported from Google Search Console. |
| Sitemap submitted in Bing | ✅ | Came across with the Search Console import (2026-12-08). |
| IndexNow integration | ✅ | Key file `/160eb0294753251fb2f6329e5b9a61b5.txt` live (public by design). |
| IndexNow submission confirmed | ✅ | 2026-12-08: all 8 URLs sent to api.indexnow.org, response **202 Accepted**. Resubmit whenever a page is added or changed. |

## Content and sharing

| Item | Status | Evidence |
|---|---|---|
| Queries that show each service page | 👤 | Search Console → Performance → filter by page → Queries (needs a few weeks of data). |
| Title, H1 and description match search intent | ✅ | e.g. title/H1 "Tile Installation in Myrtle Beach, SC"; description names the service, area and next step. |
| Service, area served and how to get a quote | ✅ | Each service page: what we install, process, FAQs, towns served, call + quote button. |
| Open Graph title, description and image | ✅ | og:title, og:type, og:url, og:image (absolute, returns 200), og:description on all 8 pages. Test by sending a link in WhatsApp. |

## Mobile and results

| Item | Status | Evidence |
|---|---|---|
| Browsed on a phone, tested form and call button | ✅ | Form delivers to contact@surffaces.com (tested earlier, with photos); call button dials (854) 226-7060. |
| LCP, INP, CLS | ✅ (lab) / 👤 (real users) | Lab, iPhone on throttled 4G + slow CPU: LCP 0.9–2.1 s (target ≤ 2.5 s), CLS 0–0.017 (target ≤ 0.1). Real-user data appears in PageSpeed Insights / Search Console once there is enough traffic. |
| Fixed the main experience problem and retested | — | No problem over the thresholds. |
| Impressions, clicks, CTR, position by URL and query | 👤 | Search Console, compare month over month. |
| Events validated and contacts received | 👤 | No analytics installed yet. Optional: Google Analytics 4 with an event for form sends and call taps. Count real requests from the inbox. |
| Logged change, date and metric for next review | ✅ | This file + local-review.md. Next review: 2027-01-08 (indexing of the 4 service pages, first queries). |
