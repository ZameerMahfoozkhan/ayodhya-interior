import { getServicesForCategory } from "../data/categories.js";
import { serviceIntro, serviceList, list } from "../components/ServiceSections.js";
import { renderFAQAccordion } from "../components/FAQAccordion.js";
import { renderEnquiryForm } from "../components/EnquiryForm.js";

export function renderCategoryPage(category) {
  const prompt = `Hello, I’d like to discuss ${category.name.toLowerCase()} in Ayodhya.`;
  return `${serviceIntro(category, category.name, "#estimate", prompt)}
    <section class="section tint">
      <div class="container split">
        <div><span class="eyebrow">Explore services</span>
          <h2>${category.tagline}</h2>
          <h3 class="subheading">Things to consider</h3>
          ${list(category.highlights)}
        </div>
        ${serviceList(getServicesForCategory(category.id))}
      </div>
    </section>
    <section class="container section split"><h2>Common questions</h2>${renderFAQAccordion(category.faqs)}</section>
    ${renderEnquiryForm(category.name)}`;
}
