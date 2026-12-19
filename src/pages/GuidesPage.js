import { guidesData } from "../data/guides.js";
import { getServiceBySlug } from "../data/services.js";
import { icon, pageIntro, thumbnail } from "../components/Elements.js";

export function renderGuidesPage() {
  return `${pageIntro("Buying guides", "Compare options for your project in Ayodhya before choosing a finish or requesting a quote.")}
    <nav class="container jumps" aria-label="Jump to guide">${guidesData.map(g => `<a href="#${g.slug}">${g.category}</a>`).join("")}</nav>
    ${guidesData.map(g => `<article id="${g.slug}" class="container section split ruled">
      <div>
        <span class="eyebrow">${g.category} · ${g.readTime}</span>
        <h2>${g.title}</h2>
        <img class="category-thumb" ${thumbnail(g.image)} alt="" width="540" height="340">
      </div>
      <div class="prose">
        <p class="lead">${g.excerpt}</p>
        ${g.content}
        <a class="text-link" href="/${g.relatedServiceSlug}/">Explore ${getServiceBySlug(g.relatedServiceSlug).title} ${icon("diagonal")}</a>
      </div>
    </article>`).join("")}`;
}
