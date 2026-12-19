import { projectsData } from "../data/projects.js";
import { categoriesData } from "../data/categories.js";
import { getServiceBySlug } from "../data/services.js";
import { pageIntro, icon, thumbnail } from "../components/Elements.js";
import { renderEnquiryForm } from "../components/EnquiryForm.js";

export function projectGallery(compact = false) {
  return `<div class="gallery">
    <div class="filters" hidden>
      <button type="button" data-filter="all" aria-pressed="true">All</button>
      ${categoriesData.map(c => `<button type="button" data-filter="${c.id}" aria-pressed="false">${c.name}</button>`).join("")}
    </div>
    <div class="photos${compact ? "" : " large"}">
      ${projectsData.map((p, i) => `<article data-category="${p.category}"${compact && i >= 3 ? " hidden" : ""}>
        <a href="/${p.relatedSlug}/">
          <img ${thumbnail(p.image, compact ? 3 : 2)} alt="${p.alt}" width="600" height="420">
          ${compact ? `<h3>${p.title}</h3>` : `<h2>${p.title}</h2>`}
          ${compact ? "" : `<p>${p.description}</p>`}
          <span class="text-link">${getServiceBySlug(p.relatedSlug).title} ${icon("diagonal", 16)}</span>
        </a>
      </article>`).join("")}
    </div>
  </div>`;
}

export function renderProjectsPage() {
  return `${pageIntro("Project ideas", "Browse design concepts for your home or business in Ayodhya. These images illustrate possible layouts and finishes. Ask us how a design could work on your site.")}
    <section class="container gallery-section" aria-label="Design concepts">${projectGallery()}</section>
    ${renderEnquiryForm()}`;
}
