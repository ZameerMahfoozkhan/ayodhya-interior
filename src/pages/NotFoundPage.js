import { actions, pageIntro } from "../components/Elements.js";

export function renderNotFoundPage() {
  return `${pageIntro("Page not found", "Try the service directory or message us for help with your project.", "404")}
    <div class="container gallery-section">${actions("/services/", undefined, "Explore services")}</div>`;
}
