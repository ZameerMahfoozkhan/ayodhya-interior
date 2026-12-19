# Ayodhya lead and visibility plan

**18 December 2026 · Local review only.** The public website is unchanged. A top-three placement is a target for each search and location. The best business measure is the number of qualified enquiries that turn into paid work.

## Before approving a release

| Priority | Owner | Action | Evidence of completion |
| --- | --- | --- | --- |
| High | Studio owner | Verify +91 95806 59559, the WhatsApp name and the person answering calls. The same number appears on [Ayodhya Panel Wale](https://www.pvcpanelwale.online/full-interior-work-ayodhya) and [School Setup](https://www.school-setup.com/contact/). Confirm whether the businesses are related. | A customer asking for Ayodhya Interiors reaches the intended team. No test messages were sent during this review. |
| High | Studio owner | Review the six service groups, 28 service descriptions, service areas and site-visit process. Confirm the trading name. | Every promise can be fulfilled. No address, shop hours or credentials are advertised without evidence. |
| High | Reviewer | Try the [local preview](http://127.0.0.1:3000/), [kitchen page](http://127.0.0.1:3000/modular-kitchen-ayodhya/) and [gate page](http://127.0.0.1:3000/cnc-cut-gates-ayodhya/). Review the form wording and concept images. | Approve the design, content and route for handing over leads. |

## After approval only

1. **Release and recrawl.** Preserve the existing Vercel redirect to www. Check the homepage, all six groups, 28 detail pages and a missing URL. Verify the new stylesheet and script version, 200 status on canonical destinations and a real 404. Compare against [local pages](local-pages.json).
2. **Confirm discovery.** Verify ownership in [Search Console](https://search.google.com/search-console), submit the [www sitemap](https://www.ayodhyainteriors.com/sitemap.xml) after it is updated, and inspect one URL per group. Check Google's chosen canonical, last crawl and exclusion reasons. No URL submission has been made.
3. **Verify the local listing.** Locate the correct owner-managed [Business Profile](https://business.google.com/). Keep one accurate profile for the real business, add the services actually offered, indicate the real service area and publish correct staffed hours. Use a customer-facing address only if appropriate. See the [profile checklist](LOCAL-SEO-ANALYSIS-ayodhyainteriors.com.md).
4. **Check contact tracking.** The build emits `call_click`, `whatsapp_click`, `quote_click` and `quote_whatsapp_open` in the page’s dataLayer. Only the event and page path are supplied. There is no analytics destination connected. If one is authorised, send only those fields, disable automatic collection of form fields and outbound WhatsApp URLs, and review consent and privacy wording. Count a received call or message separately.
5. **Check speed on the public release.** Run three mobile and desktop Lighthouse tests per page and compare medians. Check 75th-percentile LCP, INP and CLS in Search Console or CrUX once field data is available.

## First month of local marketing

- **High priority.** Start with two approved case studies, one installation inside and one outside. Include the area, customer requirement, site constraint, material decision, scope, permitted photos and real result. Link each to the relevant service page and profile. Continue across all six categories. Never attach a locality or customer to a concept image.
- **High priority.** Ask every customer for an honest review using the verified profile link. Do not filter requests by satisfaction or offer incentives. Respond without revealing personal details. [Google review guidance](https://support.google.com/business/answer/3474122?hl=en)
- **Medium priority.** Check existing Justdial, IndiaMART, supplier and partner listings for correct details. Ask for genuine project credits where appropriate. Avoid buying links and creating cloned locality pages. [Authority review](findings/authority.md)
- **Medium priority.** Record the five most common customer questions each week. Add verified examples, quote inclusions and material alternatives where those questions arise. Consider Hindi copy only after reviewing actual demand and arranging a fluent review.

## Every 28 days

Use the [28-service search map](SERVICE-MAP.md) as the starting list. For each landing page, compare the same date ranges, location and device filters. Separate branded from non-branded traffic. A city-wide average position cannot establish a Maps top-three result across Ayodhya.

| Symptom | Next check |
| --- | --- |
| Few impressions | Inspect indexing, chosen canonical and query match before adding pages. |
| Impressions but few clicks | Compare titles, descriptions, competing results and local photos. |
| Clicks but few enquiries | Check mobile speed, relevance, photos, service selection and contact routing. |
| Many contacts but few visits | Review location fit, response time, quote expectations and service availability. |
| Visits but few wins | Record quoted scope, objections and follow-up outcomes. |

Keep a private log of date, lead source, service, locality, qualified status, site visit, quotation and outcome. Deduplicate calls and WhatsApp follow-ups from the same project. Track qualified enquiries per 100 relevant sessions, visit rate and win rate where denominators are available. Keep customer data out of analytics.
