# Ayodhya Interiors | Search and enquiry audit

**18 December 2026 · [Public website](https://www.ayodhyainteriors.com/) · Changes are local for review.** No publication, DNS edit, listing change, customer message or search submission took place.

## Executive summary

**72/100 for the original site** on the diagnostic below. The studio sells interior design and installation, metalwork, glass and exterior services in Ayodhya and Faizabad. Its 28 individual service pages were already reachable. The strongest immediate opportunities were correcting the website address in search metadata, simplifying contact and grounding claims in verified business facts.

The public site still serves the baseline. The build in this workspace includes the fixes. Neither a crawl nor an automated score establishes the site's Google position. No current top-three position or increase in qualified leads can be claimed.

| Priority | Key finding | Local response | Remaining action |
| --- | --- | --- | --- |
| High | All 41 canonicals pointed back to a redirect | Standardised on HTTPS www and retained routes | Inspect the chosen canonical after release |
| High | Two other brands show the same phone and a namesake uses another | Retained the number provided, omitted unverified office data | Confirm ownership and who answers |
| High | Subject selection and popup behaviour made enquiries unreliable | Exact preselection, shorter form, direct WhatsApp navigation and call links | Check actual receipt from an authorised test |
| High | Specific promises and project locations had no evidence | Removed unsupported assurances, identified concepts | Add real local jobs and genuine review links |
| Medium | A crowded first screen and slow mobile hero | Local fonts, responsive images, earlier hero load and fewer controls | Recheck after release with production caching |

No crawl-wide indexing block was observed. See the [prioritised action plan](ACTION-PLAN.md), [service map](SERVICE-MAP.md), [local search assessment](LOCAL-SEO-ANALYSIS-ayodhyainteriors.com.md) and [competitive examples](findings/authority.md).

## What was measured

The public crawl checked robots, followed internal links and compared each HTML response with the original local build. All 41 matched by SHA-256. The crawler also checked 42 public assets, domain variants and sitemap entries. The revision was tested as rendered static files, then measured through a loopback web server. The local host has different caching, compression, network and server timing from production.

| Diagnostic | Weight | Baseline | Basis |
| --- | ---: | ---: | --- |
| [Technical SEO](findings/technical.md) | 22% | 76 | 25 of 33 checks passed |
| [Content quality](findings/content.md) | 23% | 65 | 13 of 20 editorial checks passed |
| On-page SEO | 20% | 75 | 6 of 8. Passed unique titles, descriptions and headings, single H1, local service relevance and reachable links. Missed concise titles and descriptions across the catalogue |
| [Structured data](findings/schema.md) | 10% | 60 | 3 of 5. Valid syntax, service coverage and ordered breadcrumbs. Missed consistent canonical identifiers and supported business facts |
| [Performance](findings/performance.md) | 10% | 88 | Public mobile homepage Lighthouse score |
| [AI search readiness](findings/ai.md) | 10% | 80 | 8 of 10. Three Lighthouse agent checks, static copy, allowed crawlers, service labels, contact links and structured services passed. Discovery URLs and local evidence need attention |
| Images | 5% | 60 | 3 of 5. WebP, dimensions and alt coverage passed. Responsive delivery and subject matching failed |

The weighted sum is 72.47 before rounding. This is an editorial diagnostic with some overlapping checks. It is independent of Google’s own tools. Public results do not reveal reliable local rankings, volume, conversions, review ownership or a full backlink profile. [Structured results](audit-data.json)

## Discovery and page quality

| Check | Public baseline | Local build |
| --- | --- | --- |
| Indexable routes | 41 reachable | 41 preserved, separate noindex error page |
| HTTPS www canonical and matching share URL | 0 of 41 | 41 of 41 |
| Sitemap | 41 page URLs and 36 image references redirect | 41 pages and 44 image references use www directly |
| Unique titles, descriptions and H1s | 41 of each | 41 of each |
| Titles over 60 characters / descriptions over 160 | 39 / 8 | 0 / 0, ranges 34–58 and 132–159 |
| Schema | 36 pages, all using apex identifiers | 41 pages, 28 linked services and 40 breadcrumb trails |
| Service pages receiving contextual related links | 26 of 28 | 28 of 28, 142 links |
| Buying guides | 4 with unresolved structured URLs | 6 with matching fragment IDs |
| HTML size range | 43,353–124,894 bytes | 15,784–41,155 bytes |
| Estimate forms | 30 | 38 including category pages |

Title lengths are editorial checks. Search result display varies. The existing HTTPS apex already redirects to www with 308. No second redirect rule is needed. The sitemap omits automatic build dates. The new crawler summary uses the same routes as the HTML. See [Google’s canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) and [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

The local site describes a service-area business with Organization and Service data. Public street, hours, coordinates, accreditation, prices and customer ratings need independent evidence. Google requires an address for its [LocalBusiness feature](https://developers.google.com/search/docs/appearance/structured-data/local-business). The new copy explains costs through site-specific decisions instead of unsupported rates.

## Speed and usability

One simulated Lighthouse 13.5.0 run per environment and surface. Each pair is public baseline / local revision. LCP is the time to display the largest element. CLS measures layout movement. TBT measures blocking during load.

| Test | Performance | Accessibility | LCP seconds | TBT ms | CLS | KiB transferred |
| --- | --- | --- | --- | --- | --- | --- |
| Homepage, mobile | 88 / 97 | 96 / 100 | 3.12 / 2.49 | 168 / 0 | 0 / 0.017 | 734 / 465 |
| Homepage, desktop | 95 / 100 | 96 / 100 | 1.12 / 0.73 | 0 / 0 | 0.001 / 0.046 | 1,845 / 669 |
| Kitchen, mobile | 96 / 98 | 94 / 100 | 2.19 / 2.26 | 68 / 0 | 0 / <0.001 | 284 / 215 |

All three local runs scored 100 for best practices and SEO. Kitchen LCP and homepage layout shift were slightly higher in the local lab. Review font swaps and image rendering again on production. The public PageSpeed API returned 429. CrUX, real-user INP, Search Console, GA4 and Maps profile reports were unavailable. No verified field comparison is possible. [Raw comparison](lighthouse-comparison.json) · [Visual review](findings/visual.md)

## Lead quality and local visibility

The revised enquiry records intent in a local browser event queue only. No analytics provider was connected. The browser test intercepted the WhatsApp destination before any transmission. Confirmed calls, messages, site visits and won projects need separate measurement. Preserve the existing phone until the studio can resolve the [shared-number evidence](LOCAL-SEO-ANALYSIS-ayodhyainteriors.com.md).

For the top-three objective, track organic results and Maps separately for each service. Google describes [relevance, distance and prominence](https://support.google.com/business/answer/7091?hl=en) as central to local visibility. A verified listing, real installation evidence and consistent follow-up are priorities alongside these website changes. There is no guarantee of a particular placement across Ayodhya.

## Validation files

- [Public crawl](live-crawl.json), [original build](baseline-local.json), [redirect evidence](live-redirects.json), [sitemap evidence](live-sitemap.json)
- [Revised page inventory](local-pages.json), [browser and form tests](local-ui-tests.json), [before and after images](findings/visual.md)
- Run `npm test` to regenerate and check the local canonical set, links, fragments, assets, business references and service selections. The Vercel configuration serves only the resulting dist directory.
