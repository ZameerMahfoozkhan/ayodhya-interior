import { siteConfig as site } from "../config/site.js";
import { categoriesData } from "../data/categories.js";

const root = site.siteUrl + "/";
const organization = { "@id": root + "#organization" };
const website = { "@id": root + "#website" };
const areaServed = site.serviceCities.map(name => ({
  "@type": "City", name, containedInPlace: { "@type": "State", name: "Uttar Pradesh" }
}));

export function buildSchema({ currentPath, title, description, breadcrumbs, image, service, collection, guides }) {
  const url = site.siteUrl + currentPath;
  const business = {
    "@type": "Organization", ...organization,
    name: site.brandName, alternateName: site.brandShortName, url: root,
    telephone: site.phoneRaw, areaServed, description: site.supportingLine,
    image: site.siteUrl + site.defaultOgImage
  };
  if (currentPath === "/") {
    business.hasOfferCatalog = {
      "@type": "OfferCatalog", name: "Interior and exterior services",
      itemListElement: categoriesData.map(c => ({
        "@type": "OfferCatalog", name: c.name, url: site.siteUrl + c.url
      }))
    };
  }
  const type = { "/contact/": "ContactPage", "/about/": "AboutPage", "/projects/": "ImageGallery" };
  const page = {
    "@type": collection || guides ? "CollectionPage" : type[currentPath] || "WebPage",
    "@id": url + "#page", url, name: title, description, inLanguage: "en-IN",
    isPartOf: website, publisher: organization, image: image && site.siteUrl + image
  };
  const graph = [business, {
    "@type": "WebSite", ...website, url: root, name: site.brandShortName, publisher: organization
  }, page];
  if (breadcrumbs.length) {
    page.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(({ name, url }, i) => ({
        "@type": "ListItem", position: i + 1, name, item: site.siteUrl + url
      }))
    };
  }
  if (service) {
    page.mainEntity = {
      "@type": "Service", "@id": url + "#service", url, name: service.h1,
      serviceType: service.title, description, image: page.image, provider: organization, areaServed
    };
  }
  if (collection) {
    page.mainEntity = {
      "@type": "ItemList",
      itemListElement: collection.map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: item.title || item.name,
        url: site.siteUrl + (item.url || "/" + item.slug + "/")
      }))
    };
  }
  if (guides) {
    page.hasPart = guides.map(g => ({
      "@type": "Article", headline: g.title, description: g.excerpt, url: url + "#" + g.slug,
      image: site.siteUrl + g.image, author: organization, publisher: organization
    }));
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return `<script type="application/ld+json">${json.replaceAll("<", "\\u003c")}</script>`;
}
