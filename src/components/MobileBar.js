import { siteConfig } from "../config/site.js";
import { icon, whatsappLink } from "./Elements.js";

export function renderMobileBar(prompt, estimateHref) {
  return `<nav aria-label="Quick contact" class="mobile-bar">
    <a href="${siteConfig.telUrl}">${icon("phone")} Call</a>
    <a href="${whatsappLink(prompt)}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", 20)} WhatsApp</a>
    <a class="btn" href="${estimateHref}">Get a quote ${icon("diagonal", 16)}</a>
  </nav>`;
}
