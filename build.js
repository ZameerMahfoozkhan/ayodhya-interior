// Generate clean, crawlable URLs and discovery files from a single route registry.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { siteConfig as site } from "./src/config/site.js";
import { allServices } from "./src/data/services.js";
import { categoriesData, getCategoryBySlug, getServicesForCategory } from "./src/data/categories.js";
import { guidesData } from "./src/data/guides.js";
import { projectsData } from "./src/data/projects.js";
import { concept } from "./src/components/ServiceSections.js";
import { renderBaseLayout } from "./src/layout/BaseLayout.js";
import { renderHomePage } from "./src/pages/HomePage.js";
import { renderServicesPage } from "./src/pages/ServicesPage.js";
import { renderCategoryPage } from "./src/pages/CategoryPage.js";
import { renderAboutPage } from "./src/pages/AboutPage.js";
import { renderContactPage } from "./src/pages/ContactPage.js";
import { renderProjectsPage } from "./src/pages/ProjectsPage.js";
import { renderGuidesPage } from "./src/pages/GuidesPage.js";
import { renderPrivacyPolicyPage } from "./src/pages/PrivacyPolicyPage.js";
import { renderNotFoundPage } from "./src/pages/NotFoundPage.js";
import { renderServiceDetailPage } from "./src/pages/ServiceDetailPage.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const publicDir = path.join(root, "public");
const routes = [];
const home = { name: "Home", url: "/" };
const directory = { name: "Services", url: "/services/" };

function write(file, content) {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, "utf8");
}

function version(file) {
  const hash = createHash("sha256").update(fs.readFileSync(path.join(publicDir, file))).digest("hex").slice(0, 10);
  return `${file}?v=${hash}`;
}
const assets = { css: version("/css/main.css"), js: version("/js/main.js"), icon: "/favicon.png" };

function page(currentPath, name, title, description, content, options = {}) {
  const breadcrumbs = currentPath === "/" || options.noindex ? [] :
    [home, ...(options.parents || []), {name, url: currentPath}];
  const html = renderBaseLayout({ currentPath, title, description, content, breadcrumbs, ...options }, assets);
  write(options.noindex ? "404.html" : currentPath + "index.html", html);
  if (!options.noindex) routes.push({ currentPath, name, images: options.images || (options.image ? [options.image] : []) });
}

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(publicDir, dist, { recursive: true });

page("/", "Home", site.defaultTitle, site.defaultMetaDescription, renderHomePage(),
  { image: site.defaultOgImage, priorityImage: true });
page(directory.url, directory.name, "Interior & Exterior Services in Ayodhya | Full Directory",
  "Find a local service for your home, shop or office in Ayodhya. Compare kitchens, wall panels, furniture, gates, railings, glazing and exterior work.",
  renderServicesPage(), { collection: categoriesData });
for (const category of categoriesData) {
  page(category.url, category.name, category.metaTitle, category.metaDescription, renderCategoryPage(category), {
    parents: [directory], image: category.heroImage, priorityImage: true,
    collection: getServicesForCategory(category.id), category
  });
}
for (const service of allServices) {
  const category = getCategoryBySlug(service.category);
  const image = concept(service)?.src;
  page(`/${service.slug}/`, service.title, service.metaTitle, service.metaDescription, renderServiceDetailPage(service), {
    parents: [directory, category], image, priorityImage: Boolean(image), service
  });
}
page("/projects/", "Projects", "Interior & Exterior Design Ideas | Ayodhya Interiors",
  "Browse kitchen, TV wall, wardrobe, gate and railing design concepts. Pick a style to discuss with our team for your Ayodhya home or business.",
  renderProjectsPage(), { image: projectsData[0].image, images: projectsData.map(p => p.image) });
page("/guides/", "Guides", "Interior & Exterior Buying Guides | Ayodhya Interiors",
  "Compare kitchen layouts, wall panels, gates, railings, exterior cladding and commercial fit-out quotes in Ayodhya. Learn what to check before ordering.",
  renderGuidesPage(), { guides: guidesData, image: guidesData[0].image, images: guidesData.map(g => g.image) });
page("/about/", "About", "About Ayodhya Interiors & Exterior Studio",
  "Meet the Ayodhya studio coordinating furniture, wall finishes, gates and railings. Learn how we plan around your space, existing fittings and daily routine.",
  renderAboutPage(), { image: "/images/services/fluted-louvers.webp", priorityImage: true });
page("/contact/", "Contact", "Contact Ayodhya Interiors | Request a Site Estimate",
  `Call or WhatsApp ${site.phone} for a kitchen, furniture, gate, railing or exterior estimate. Arrange a site visit in Ayodhya or Faizabad.`, renderContactPage());
page("/privacy-policy/", "Privacy policy", "Privacy Policy | Ayodhya Interiors",
  "How Ayodhya Interiors handles project details, WhatsApp enquiries, website visits and requests to update or remove your information.", renderPrivacyPolicyPage());
page("/404.html", "Page not found", "Page Not Found | Ayodhya Interiors",
  "Find the service directory or contact Ayodhya Interiors for help with your project.", renderNotFoundPage(), { noindex: true });

// An automatic build date is not a reliable page modification date.
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routes.map(({ currentPath, images }) => `  <url>
    <loc>${site.siteUrl}${currentPath}</loc>${images.map(src => `
    <image:image><image:loc>${site.siteUrl}${src}</image:loc></image:image>`).join("")}
  </url>`).join("\n")}
</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`);
write("llms.txt", `# ${site.brandName}

> ${site.supportingLine}

Call ${site.phone} or contact the studio on [WhatsApp](${site.whatsappUrl}).
The gallery contains design concepts.

## Pages and services
${routes.map(({ name, currentPath }) => `- [${name}](${site.siteUrl}${currentPath})`).join("\n")}
`);
write("site.webmanifest", JSON.stringify({
  name: site.brandName, short_name: site.brandShortName, start_url: "/", display: "standalone",
  background_color: "#faf8f3", theme_color: "#26221c",
  icons: [
    { src: assets.icon, sizes: "96x96", type: "image/png" },
    { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }
  ]
}, null, 2));
console.log(`Built ${routes.length} pages and a custom 404 for ${site.siteUrl}`);
