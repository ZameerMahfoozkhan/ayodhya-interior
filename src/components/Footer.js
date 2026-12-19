import { siteConfig as site } from "../config/site.js";
import { categoriesData } from "../data/categories.js";
import { logo, icon, whatsappLink } from "./Elements.js";

export function renderFooter() {
  return `<footer>
    <div class="container">
      <div class="footer-main">
        <div>${logo()}<p>${site.supportingLine}</p></div>
        <div><h2>Services</h2>
          ${categoriesData.map(c => `<a href="${c.url}">${c.name}</a>`).join("")}
        </div>
        <div><h2>Studio</h2>
          ${site.navMenu.slice(1).map(c => `<a href="${c.url}">${c.title}</a>`).join("")}
        </div>
        <div><h2>Get in touch</h2>
          <a href="${site.telUrl}">${icon("phone")} ${site.phone}</a>
          <a href="${whatsappLink()}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")} Chat on WhatsApp</a>
          <p>${site.primaryLocation}</p>
        </div>
      </div>
      <div class="footer-end"><span>© ${new Date().getFullYear()} ${site.brandName}</span>
        <a href="/privacy-policy/">Privacy policy</a>
      </div>
    </div>
  </footer>`;
}
