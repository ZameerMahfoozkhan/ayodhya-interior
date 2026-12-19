import { siteConfig } from "../config/site.js";
import { renderEnquiryForm } from "../components/EnquiryForm.js";
import { pageIntro } from "../components/Elements.js";

export function renderContactPage() {
  return `${pageIntro("Contact Ayodhya Interiors", "Call or WhatsApp to discuss an estimate or arrange a site visit in Ayodhya or Faizabad.")}
    ${renderEnquiryForm()}
    <section class="container section split"><h2>Service area</h2>
      <div><p>We work in ${siteConfig.targetLocalities.slice(0, 7).join(", ")} and ${siteConfig.targetLocalities[7]}.</p>
      <p>For a site in ${siteConfig.targetLocalities.slice(8).join(", ")} or another nearby area, share your location so we can confirm travel and availability.</p></div>
    </section>`;
}
