# Loading speed, accessibility and images

**Live baseline, 18 December 2026** · Lighthouse 13.5.0 · Headless Chrome 159 · One simulated run per page and viewport.

The mobile homepage took **3.1 seconds** to display its largest element in this test. Loading the hero earlier, reducing blocking font requests and serving smaller card images offer the clearest opportunities.

## Lab results

| Page and viewport | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [Home, mobile](../live-lh-mobile.json) | 88 | 96 | 100 | 100 | 2.6 s | 3.1 s | 170 ms | 0 | 734 KiB |
| [Home, desktop](../live-lh-desktop.json) | 95 | 96 | 100 | 100 | 1.1 s | 1.1 s | 0 ms | 0.001 | 1,845 KiB |
| [Modular kitchen, mobile](../live-lh-kitchen-mobile.json) | 96 | 94 | 100 | 100 | 2.2 s | 2.2 s | 70 ms | 0 | 284 KiB |

FCP measures when content first appears. LCP measures when the largest visible content appears. TBT measures main-thread blocking in the lab. CLS measures layout movement. Lighthouse’s SEO checks passed even while canonicals pointed to a redirecting host.

The [PageSpeed API](../live-psi.json) returned a quota error. The scores above come from the local Lighthouse CLI loading production over HTTPS. Mobile used a 412 × 823 viewport with the default mobile simulation. Desktop used the 1350 × 940 desktop preset. Saved Lighthouse extracts omit screenshot payloads and ancillary diagnostics.

**Real-user data remains unknown.** There were no configured CrUX or Search Console credentials. A navigation run cannot establish Interaction to Next Paint (INP) or real-user pass rates. After publication, check the 75th percentile separately for mobile and desktop. The [Core Web Vitals goals](https://web.dev/articles/vitals) are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1.

## Highest-impact improvements

1. **Prioritize the first visible image.** Lighthouse identified the homepage hero section as the LCP element. Its background was discoverable only after the stylesheet. Use a sized image in the initial HTML with high fetch priority, or preload the exact matching resource. Reserve lazy loading for later images. See [LCP guidance](https://web.dev/articles/optimize-lcp).
2. **Reduce font dependencies.** The original stylesheet requested three Google font families. Lighthouse estimated about one second of render-blocking opportunity on the mobile homepage across first-party CSS and Google Fonts. Keep a small, locally hosted set with fallback fonts. An estimate is not a guaranteed time reduction.
3. **Serve images at the right size.** All 222 image tags in the 41 pages included dimensions and nonempty alt text, and all were lazy-loaded. None offered a responsive source set. Desktop downloaded 1,779,258 image bytes out of 1,889,734 total. Lighthouse estimated 1,551,873 image bytes could be saved on desktop and 403,107 on mobile. Add responsive image variants and match the sizes attribute to the actual card width.
4. **Use accurate examples.** SHA-256 grouping of the 42 WebP files in the [starting build](../baseline-local.json) found only 17 distinct images. Window grills and main gates shared one image, flooring and PVC panels another, and school interiors and aluminium doors another. Check that the depicted subject matches the service and alt text. Use owner-approved project photos with accurate captions where available. Identify concepts clearly.
5. **Make labels legible and consistent.** The mobile homepage contrast audit highlighted 31 elements, including the logo subtitle, section captions and service counts. The visible logo and estimate link differed from their accessible names. The kitchen page had five heading sequence issues. Verify contrast, keyboard navigation and heading structure across the shared templates.

Repeat the same runs on the deployed build, ideally taking the median of three per viewport. Compare production with production to account for server compression, caching and network latency.
