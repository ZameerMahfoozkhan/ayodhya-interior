import { getRelatedServices } from "../data/services.js";
import { getCategoryBySlug } from "../data/categories.js";
import { guidesData } from "../data/guides.js";
import { renderFAQAccordion } from "../components/FAQAccordion.js";
import { renderEnquiryForm } from "../components/EnquiryForm.js";
import { concept, serviceIntro, serviceList, list } from "../components/ServiceSections.js";
import { icon } from "../components/Elements.js";

function options(items) {
  return items.map(({name, description}) => `<h3>${name}</h3><p>${description}</p>`).join("");
}

export function renderServiceDetailPage(s) {
  const category = getCategoryBySlug(s.category);
  const guide = guidesData.find(g => category.serviceSlugs.includes(g.relatedServiceSlug));
  return `${serviceIntro(s, category.name, "#estimate", s.whatsappPrompt)}
    <div class="tint section">
      <div class="container split">
        <section class="options"><h2>Design options</h2>${options(s.types)}</section>
        <section class="options"><h2>Materials &amp; finishes</h2>${options(s.materials)}</section>
      </div>
    </div>
    <section class="container section split">
      <div>
        <span class="eyebrow">Project planning</span>
        <h2>Before you get a quote</h2>
        <p>${s.siteAssessment}</p>
        <a class="text-link" href="#estimate">Request an estimate ${icon("down", 16)}</a>
      </div>
      <div class="faq">
        ${concept(s) ? `<details open><summary>What affects the price?</summary>${list(s.costFactors)}</details>` : ""}
        <details><summary>Where this works well</summary>${list(s.applications)}</details>
        <details><summary>Benefits and limitations</summary>
          <h3>Benefits</h3>${list(s.prosCons.pros)}<h3>Limitations</h3>${list(s.prosCons.cons)}
        </details>
        <details><summary>What to decide in advance</summary>${list(s.selectionFactors)}</details>
        <details><summary>Common mistakes</summary>${list(s.commonMistakes)}</details>
        <details><summary>Care and maintenance</summary><p>${s.maintenance}</p></details>
      </div>
    </section>
    <section class="container section split ruled process">
      <div><span class="eyebrow">Our process</span><h2>How we work</h2>
        ${guide ? `<a class="text-link" href="/guides/#${guide.slug}">${guide.title} ${icon("diagonal")}</a>` : ""}
      </div>
      <ol>${s.process.map(p => `<li><h3>${p.step.replace(/^\d+[.)]\s*/, "")}</h3><p>${p.detail}</p></li>`).join("")}</ol>
    </section>
    <section class="container section split ruled"><h2>Common questions</h2>${renderFAQAccordion(s.faqs)}</section>
    ${renderEnquiryForm(s.title)}
    <section class="container section split">
      <div><h2>Related services</h2><a class="text-link" href="${category.url}">Explore ${category.name} ${icon("right")}</a></div>
      ${serviceList(getRelatedServices(s.slug))}
    </section>`;
}
