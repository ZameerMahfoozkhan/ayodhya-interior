# Structured data and business identity

**18 December 2026 · Before the website changes**

The HTML hashes for all 41 [live pages](../live-crawl.json) match the [original local build](../baseline-local.json). The checks below parsed each JSON-LD block, inspected its graph and compared key claims with the corresponding HTML outside scripts. They assess syntax and consistency. Google’s own result eligibility still requires validation after the production release.

| Check | Evidence | Priority |
| --- | --- | --- |
| JSON syntax | All 36 JSON-LD blocks parsed. Five pages had no block, including Contact, About and the main services directory. Markup is optional on those pages. | Pass |
| Domain consistency | All 36 blocks used the apex domain while the live destination used `www`. This affected provider identifiers, images, collection and breadcrumb URLs. | High |
| Business identity | Home page `HomeAndConstructionBusiness` and `WebSite` share an identifier through the publisher reference. The phone matches visible contact details. The street field “Civil Lines / Ram Path Corridor” does not appear in the visible home page. A precise pin, postal code, extra business aliases and a `$$` price range lack support. The original checklist marks address and hours as pending. | High |
| Individual services | All 28 `Service` nodes include service area, provider and a unique identifier. None has an explicit `url`. A direct canonical URL would make the service-to-page relationship clearer. | Medium |
| Categories and navigation | Six category pages include an `ItemList`. All 34 breadcrumb lists had named items and sequential positions. Keep the names and routes consistent with the visible navigation. | Maintain |
| Buying guides | The guides collection describes four articles. None of the four article fragment URLs had a matching HTML `id` in the original guides page. | Medium |
| FAQs | All 136 question and answer pairs in the 34 `FAQPage` nodes also appeared in the corresponding page HTML. Keep useful answers accessible to readers. Google retired the FAQ search feature in 2026. [Search Central change log](https://developers.google.com/search/updates) | Low |

## Recommended implementation

Use a single public business identity and the preferred **https://www.ayodhyainteriors.com/** origin. With only a service area established, publish [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization) information and [Service](https://schema.org/Service) nodes with `areaServed`. The example below illustrates the minimum relationship for one service. The production generator should supply these fields from site configuration and page data.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.ayodhyainteriors.com/#organization",
      "name": "Ayodhya Interiors & Exterior Studio",
      "url": "https://www.ayodhyainteriors.com/",
      "telephone": "+919580659559",
      "areaServed": ["Ayodhya, Uttar Pradesh", "Faizabad, Uttar Pradesh"]
    },
    {
      "@type": "Service",
      "@id": "https://www.ayodhyainteriors.com/modular-kitchen-ayodhya/#service",
      "name": "Modular kitchens in Ayodhya",
      "url": "https://www.ayodhyainteriors.com/modular-kitchen-ayodhya/",
      "provider": { "@id": "https://www.ayodhyainteriors.com/#organization" },
      "areaServed": ["Ayodhya, Uttar Pradesh", "Faizabad, Uttar Pradesh"]
    }
  ]
}
```

Google’s [LocalBusiness specification](https://developers.google.com/search/docs/appearance/structured-data/local-business) requires a physical address for that feature. Do not invent a location to qualify. If a customer-facing location is confirmed, reflect its real address on the site before adding a relevant subtype such as `HomeAndConstructionBusiness`, verified location data and actual hours. Add profile URLs only after confirming ownership. Keep self-awarded ratings and unrelated review counts out of the markup.

## Checks on the revised generator

The revised schema generator passed a local parse and consistency check for all 41 routes, including the 28 services and six categories. The check verified the shared business identifier and phone, page URLs, breadcrumb names and positions, and the absence of the original street, PIN, coordinates, price range and opening hours. Each service links to its own canonical page and identifies its provider and service area. The four original article fragments and both new ones now have matching HTML IDs. The final build uses Organization with areaServed. This test ran against the source modules without publishing them.

## Release checks

- Confirm that every canonical, `@id`, page URL and local image URL agrees with the final HTTPS host. Check that article fragments point to visible sections and service provider identifiers resolve to the intended business.
- Use the [Schema.org validator](https://validator.schema.org/) for vocabulary checks. Use [Google’s Rich Results Test](https://search.google.com/test/rich-results) for supported features and inspect the deployed homepage, a category, an interior service, an exterior service and the guides page in Search Console.
- Confirm which profile and phone belong to the business before publishing external identity references. See [local identity findings](../LOCAL-SEO-ANALYSIS-ayodhyainteriors.com.md).
