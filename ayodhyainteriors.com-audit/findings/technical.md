# Technical SEO and sitemap

**Live baseline, 18 December 2026** · [Ayodhya Interiors](https://www.ayodhyainteriors.com/) · **76/100** on the checklist below.

The working address is already **https://www.ayodhyainteriors.com/**. Every live page points search engines at a different version that immediately redirects back. Fixing that conflict is the first priority. Keep the current domain routing and page paths.

## What the crawl found

The crawler followed internal links from the homepage, obeyed the public robots rules and spaced requests at least one second apart. It allowed up to three redirects, 30 seconds per request and 500 pages. All 41 HTML responses matched the initial local build byte for byte. This establishes a common baseline for the code review and live checks.

| Check | Measured result |
| --- | --- |
| Pages | 41 successful HTML responses on www, including 28 services and six service groups |
| Discovery | All 40 inner pages linked directly from the homepage. No unresolved internal fragments or missing sitemap paths |
| Static assets | All 42 checked www assets returned HTTP 200, including all distinct sitemap images |
| Search signals | 41 unique titles, descriptions and H1 headings. One of each per page. All 41 allowed indexing |
| Canonicals and sharing | 41 of 41 canonical URLs and 41 of 41 Open Graph page URLs used the non-www domain |
| JSON-LD | 36 pages had parseable JSON-LD. All 28 service pages included Service and BreadcrumbList. The directory, gallery, about, contact and privacy pages had none |
| HTML weight | 43,353 to 124,894 bytes uncompressed. Static HTML contains the primary text and ordinary links |
| Error handling | A deliberately missing path returned HTTP 404. The local error template included generic index directives and a self-canonical. Its direct public URL was excluded by robots and was left untested |

## Host and sitemap

| Starting address | Observed response | Destination |
| --- | --- | --- |
| HTTPS www | 200 | Homepage served directly |
| HTTPS without www | 308 | HTTPS www at the same path |
| HTTP www | 308 | HTTPS www |
| HTTP without www | 308 then 308 | HTTPS without www, then HTTPS www |
| Kitchen and home-interior hub paths without trailing slash on HTTPS www | 308 | Same path with trailing slash |

The [robots file](https://www.ayodhyainteriors.com/robots.txt) declared the non-www sitemap. After one redirect, the [XML sitemap](https://www.ayodhyainteriors.com/sitemap.xml) returned a valid 15,182-byte URL set. Each of the 41 page URLs and all 30 distinct image URLs across 36 image entries returned a 308 to the equivalent www address. No URLs were missing after normalizing the host.

## Priorities

1. **High · Canonicals.** Generate absolute URLs from the HTTPS www origin in HTML, social metadata, structured data, robots, the sitemap and crawler summaries. Keep the existing permanent redirect. [Google recommends consistent canonical signals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Retest that each canonical itself returns 200. Search Console URL Inspection is needed to check which URL Google selects.
2. **High · Enquiries.** All 30 forms defaulted to GET with no destination and disabled native validation. A failed script could put contact details in the page URL. The script also delayed opening WhatsApp by 400 ms, which risks a blocked popup. Keep the form unavailable until its handler attaches, expose ordinary call and chat links at all times, validate inline and provide a visible way to reopen a prepared message. No customer data was submitted.
3. **High · Returning visitors.** The original unversioned stylesheet and script used one-year immutable cache headers. Change their URLs with the content so a redesign loads correctly for returning users. Check the published HTML in a browser with an older cached copy.
4. **Medium · Mobile access.** At 390 pixels, opening the menu left keyboard focus behind it. Shift+Tab moved to the logo, and Escape left focus there. At 320 pixels the body extended to 343 pixels despite clipping at the document edge. Check narrow screens, the menu focus cycle and focus restoration in the updated design.
5. **Medium · Search snippets.** The homepage title was 93 characters. In total 39 titles exceeded 60 characters and eight descriptions exceeded 160. These are editorial checks. Actual display space varies. Put the service and Ayodhya first, eliminate repeated qualifiers and review actual query snippets.
6. **Low · Sitemap maintenance.** Every modification date read 28 October 2026 because the generator used the build date. Omit it unless a reliable content-change date exists. Remove redundant priority, change frequency and image title fields. See [Google’s sitemap rules](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [image sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps).
7. **Low · Hosting.** HTTP without www takes two hops. Use HTTPS www directly in directory listings and campaigns. The live responses have HSTS, frame restrictions, MIME sniffing protection and a referrer policy. No Content Security Policy was seen. If adding one, test it in report-only mode with the fonts, page scripts and WhatsApp links.

## How the technical score was calculated

Each check has equal weight within this diagnostic. It does not estimate ranking probability or prove that a page is indexed.

| Category | Passed | Evidence |
| --- | ---: | --- |
| Crawlability | 4/5 | Robots reachable, valid XML, full path coverage and shallow link depth. Sitemap URLs redirect |
| Indexing signals | 3/4 | Permissive page metadata, no blocking response headers and a real 404. Self-canonicals fail on www |
| Transport and headers | 6/7 | HTTPS and four protective headers present. No insecure HTTP page resources detected. CSP absent |
| URLs | 4/5 | Clean descriptive paths, no content query strings, slash consistency and path-preserving redirects. Two hops from HTTP without www |
| Mobile | 2/5 | Viewport tag and responsive navigation present. Narrow width, focus management and contrast need work |
| Structured data | 3/4 | Parseable blocks, service coverage and breadcrumbs. Entity identifiers point to the redirecting host |
| Rendering | 3/3 | Primary HTML, meaningful links and matching raw and rendered homepage canonical values |
| Total | **25/33** | **76/100** rounded |

Field Core Web Vitals and actual search index coverage were unavailable. IndexNow submission was outside this measurement. See [performance](performance.md), [crawl results](../live-crawl.json), [host probes](../live-redirects.json), [sitemap discovery](../live-sitemap.json), [keyboard checks](../live-interactions.json) and [starting build](../baseline-local.json).
