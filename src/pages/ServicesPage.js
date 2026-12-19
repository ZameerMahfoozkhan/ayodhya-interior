import { categoriesData } from "../data/categories.js";
import { pageIntro } from "../components/Elements.js";
import { categorySection } from "../components/ServiceSections.js";
import { renderEnquiryForm } from "../components/EnquiryForm.js";

export function renderServicesPage() {
  return `${pageIntro("Interior & exterior services in Ayodhya", "Choose a service to compare materials, see what affects the price and ask for an estimate.")}
    <nav class="container jumps" aria-label="Jump to category">
      ${categoriesData.map(c => `<a href="#${c.id}">${c.name}</a>`).join("")}
    </nav>
    ${categoriesData.map(categorySection).join("")}
    ${renderEnquiryForm()}`;
}
