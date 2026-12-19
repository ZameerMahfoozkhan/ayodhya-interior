import { siteConfig as site } from "../config/site.js";
import { categoriesData, getServicesForCategory } from "../data/categories.js";
import { icon, logo } from "./Elements.js";

export function renderHeader(currentPath, estimateHref) {
  const menu = site.navMenu.map(({ title, url }) => {
    const active = currentPath === url;
    const link = `<a href="${url}"${active ? ' aria-current="page"' : ""}>${title}</a>`;
    if (url !== "/services/") return link;

    const groups = categoriesData.map(cat => `
      <div>
        <a class="group-name" href="${cat.url}">${cat.name} ${icon("diagonal", 14)}</a>
        ${getServicesForCategory(cat.id).map(s => `<a href="/${s.slug}/">${s.title}</a>`).join("")}
      </div>`).join("");
    return `<details class="service-menu">
      <summary${active || currentPath.includes("-ayodhya/") || currentPath.startsWith(url) ? ' class="current"' : ""}>Services ${icon("chevron", 13)}</summary>
      <div class="menu-panel">
        <a href="/services/" class="text-link">View all services ${icon("right")}</a>
        <div class="menu-groups">${groups}</div>
      </div>
    </details>`;
  }).join("");

  return `<header class="site-header">
    <div class="container header-inner">
      ${logo()}
      <nav aria-label="Main" id="navigation">${menu}</nav>
      <div class="header-actions">
        <a class="phone" href="${site.telUrl}" aria-label="Call ${site.phone}">${icon("phone", 19)}<span>${site.phone}</span></a>
        <a class="btn" href="${estimateHref}">Get a quote ${icon("diagonal", 16)}</a>
        <button type="button" id="menu-button" aria-expanded="false" aria-controls="navigation" aria-label="Menu">${icon("menu", 25)}${icon("close", 25)}</button>
      </div>
    </div>
  </header>`;
}
