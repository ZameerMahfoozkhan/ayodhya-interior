import { siteConfig as site } from "../config/site.js";
import { renderHeader } from "../components/Header.js";
import { renderFooter } from "../components/Footer.js";
import { renderMobileBar } from "../components/MobileBar.js";
import { renderBreadcrumb } from "../components/Breadcrumb.js";
import { buildSchema } from "../components/SchemaOrg.js";

function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function renderBaseLayout(page, assets) {
  const { currentPath, breadcrumbs, content, service, category, noindex } = page;
  const title = escape(page.title);
  const description = escape(page.description);
  const url = site.siteUrl + currentPath;
  const image = site.siteUrl + (page.image || site.defaultOgImage);
  const estimateHref = content.includes('id="estimate"') ? "#estimate" : "/contact/";
  const prompt = service?.whatsappPrompt || (category && `Hello, I’d like to discuss ${category.name} in Ayodhya.`);

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
  ${noindex ? "" : `<link rel="canonical" href="${url}">`}
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${image}">
  <meta property="og:site_name" content="${escape(site.brandName)}">
  <meta property="og:locale" content="${site.defaultLocale}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="theme-color" content="#26221c">
  <link rel="icon" type="image/png" sizes="96x96" href="${assets.icon}">
  <link rel="manifest" href="/site.webmanifest">
  ${currentPath === "/" ? `<link rel="preload" as="image" type="image/avif" media="(max-width: 560px)" href="${site.mobileHero}" fetchpriority="high">
  <link rel="preload" as="image" media="(min-width: 561px)" href="${page.image}" fetchpriority="high">` :
    page.priorityImage ? `<link rel="preload" as="image" href="${page.image}" fetchpriority="high">` : ""}
  <link rel="preload" as="font" type="font/woff2" href="/fonts/cormorant.woff2" crossorigin>
  <link rel="stylesheet" href="${assets.css}">
  ${noindex ? "" : buildSchema(page)}
</head>
<body class="${currentPath === "/" ? "home" : "inside"}">
  <a class="skip" href="#main-content">Skip to content</a>
  ${renderHeader(currentPath, estimateHref)}
  <main id="main-content">
    ${renderBreadcrumb(breadcrumbs)}
    ${content}
  </main>
  ${renderFooter()}
  ${renderMobileBar(prompt, estimateHref)}
  <script src="${assets.js}" defer></script>
</body>
</html>`;
}
