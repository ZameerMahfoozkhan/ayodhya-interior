# Ayodhya Interiors & Exterior Studio

Static website for interior design, fit-outs, gates, railings, panels and exterior work in Ayodhya and Faizabad. The public origin is [www.ayodhyainteriors.com](https://www.ayodhyainteriors.com/). The December 2026 audit compares the previous public site with the pre-release build. Running the commands below only builds and tests the site locally.

## Local review

Use a recent Node.js version. Generation and verification use only Node built-ins. The current build was tested with Node 24.

```sh
npm test
npm run serve
```

Open [the preview](http://127.0.0.1:3000/). If that port is busy the server prints the next available address. It listens on the local computer only. Run `npm run build` again after an edit, then refresh the page. The build replaces the generated `dist/` tree. Keep source files and audit records outside that directory.

The test command builds the site and runs [static checks](scripts/check-site.js) on the 41 intended pages, error template, assets, internal destinations and service selections. See [browser results](ayodhyainteriors.com-audit/local-ui-tests.json) for the separate Chromium review.

## Site structure

| Source | What it controls |
| --- | --- |
| [Site configuration](src/config/site.js) | Brand, phone, service area, navigation, origin and home metadata |
| [Services](src/data/services.js) | 28 records in six files, each retaining its public slug, related links and enquiry draft |
| [Categories](src/data/categories.js) | Six buying categories, linked service groups, planning points and FAQs |
| [Guides](src/data/guides.js) | Six articles at stable fragment links under /guides/ |
| [Design ideas](src/data/projects.js) | Eight examples grouped by category. Treat these as concepts |
| [Build](build.js) | HTML, shared breadcrumbs, versioned asset references, sitemap, crawler summaries and manifest |
| [Layout](src/layout/BaseLayout.js) and [structured data](src/components/SchemaOrg.js) | Canonical, sharing, robots and JSON-LD metadata |
| [Styles](public/css/main.css) and [interactions](public/js/main.js) | Responsive layout, navigation, gallery, validation and contact actions |

The 41 pages comprise six primary navigation destinations, privacy policy, six categories and 28 service pages. The error template has no canonical and requests noindex. The Vercel configuration uses `dist/` with clean directory URLs. The existing HTTPS bare-domain redirect already points to www.

## Maintaining images and type

The original WebP images remain in [public/images](public/images). The mobile hero uses a 660 × 768 AVIF crop and the catalogue uses 780px WebP copies under `public/images/small/`. When changing an image, update its responsive copy and check the intrinsic width in [the thumbnail helper](src/components/Elements.js). The home hero has a matching preload and mobile source. Regenerate both when changing that photo. Add an accurate entry to [the service photo mapping](src/components/ServiceSections.js) when a matching image becomes available. Without one, that service displays its cost factors.

DM Sans and Cormorant Garamond are self-hosted with their open font licences in [public/fonts](public/fonts). The older image scripts are for the original assets. The current build does not run them.

## Enquiries

The form prepares a WhatsApp draft in the visitor's browser. It asks for a name and project area. The user sends it in WhatsApp. There is no enquiry backend. If JavaScript fails, direct call and WhatsApp links remain available. Contact events are queued in `window.dataLayer` with a path only. No external analytics provider is configured. The [measurement plan](ayodhyainteriors.com-audit/ACTION-PLAN.md) explains how to separate clicks from received enquiries.

## Review material

- [Full audit](ayodhyainteriors.com-audit/FULL-AUDIT-REPORT.md) and [local visibility review](ayodhyainteriors.com-audit/LOCAL-SEO-ANALYSIS-ayodhyainteriors.com.md)
- [Search terms by service](ayodhyainteriors.com-audit/SERVICE-MAP.md) and [action plan](ayodhyainteriors.com-audit/ACTION-PLAN.md)
- [Business information](BUSINESS_CHECKLIST.md) and [SEO validation](SEO_CHECKLIST.md)
