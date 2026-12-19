import { siteConfig as site } from "../config/site.js";
import { pageIntro } from "../components/Elements.js";

export function renderPrivacyPolicyPage() {
  return `${pageIntro("Privacy policy", site.brandName, "December 2026")}
    <section class="container prose narrow ruled section">
      <h2>Project enquiries</h2>
      <p>The form prepares a message in your browser. When you continue, your details are included in a WhatsApp link. WhatsApp receives the link and it may appear in browser history. You can edit the message before you send it to the studio. Please avoid sensitive details.</p>
      <p>Our website has no separate database of enquiry forms. When you call or message us, we use the information you share to discuss your estimate, arrange site visits and coordinate your project.</p>
      <h2>Website use</h2>
      <p>Our hosting provider may log technical information such as your IP address, device, requested page and time of access. The site prepares events for call and WhatsApp clicks without attaching your form details. WhatsApp handles information under its own <a href="https://www.whatsapp.com/legal/privacy-policy">privacy policy</a>.</p>
      <h2>Contact</h2>
      <p>For questions or to ask us to update or remove your details, call <a href="${site.telUrl}">${site.phone}</a>.</p>
    </section>`;
}
