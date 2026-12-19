import { siteConfig as site } from "../config/site.js";
import { allServices, getServiceBySlug } from "../data/services.js";
import { categoriesData } from "../data/categories.js";
import { icon, whatsappLink, card } from "../components/Elements.js";
import { renderFAQAccordion } from "../components/FAQAccordion.js";
import { renderEnquiryForm } from "../components/EnquiryForm.js";
import { projectGallery } from "./ProjectsPage.js";

const slides = [
  ["Living room interiors", "home-interiors-ayodhya", site.defaultOgImage],
  ["Modular kitchens", "modular-kitchen-ayodhya"],
  ["Custom entrance gates", "cnc-cut-gates-ayodhya"],
  ["Balcony railings", "balcony-railings-ayodhya"]
];

const faqs = [
  {
    question: "Can you visit my property in Ayodhya?",
    answer: "Yes. Send your locality, a short description of the work and a suitable time. We’ll confirm availability for a site visit and discuss what we need to measure."
  },
  {
    question: "What do you need for an initial estimate?",
    answer: "Start with a photo and a rough size. For a kitchen, include the lengths of the walls and where the sink sits. For a gate, send the opening width and a photo of the driveway. We’ll check exact dimensions before finalising a quote."
  },
  {
    question: "Can I book just one room or a single gate?",
    answer: "Yes. You can ask for a single TV wall, wardrobe, gate or railing. For larger projects, we can plan the interior and exterior work together."
  },
  {
    question: "What affects the cost of my project?",
    answer: "The main factors are measured area, material grade, fittings, finish and any work needed to prepare the site. Let us know what you want to keep so we can separate new work from repairs in the estimate."
  }
];

export function renderHomePage() {
  const featured = ["modular-kitchen", "custom-furniture", "pvc-wall-panels", "false-ceiling",
    "main-gate-installation", "glass-railings", "exterior-wall-cladding", "office-interior"];
  return `<section class="hero" aria-label="Studio design ideas" aria-roledescription="carousel">
    <picture>
      <source type="image/avif" media="(max-width: 560px)" srcset="${site.mobileHero}">
      <img class="hero-image" src="${site.defaultOgImage}" fetchpriority="high" width="1376" height="768" alt="">
    </picture>
    <div class="container hero-inner">
      <div class="hero-copy">
        <span class="eyebrow">Design &amp; build studio</span>
        <h1>Interior &amp; Exterior <br>Design in <em>Ayodhya</em></h1>
        <p>From modular kitchens and custom furniture to gates, railings and façades for homes and businesses.</p>
        <div class="actions">
          <a class="btn" href="#services">Explore services ${icon("down")}</a>
          <a class="btn outline" href="${whatsappLink()}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", 21)} WhatsApp us</a>
        </div>
      </div>
      <div class="hero-bottom">
        <div class="counter" aria-hidden="true"><span>01</span><div><i></i></div>0${slides.length}</div>
        <div class="slide-controls">
          <div aria-live="polite" aria-atomic="true">
            ${slides.map(([label, slug, image], i) => `<a href="/${slug}/" data-image="${image || getServiceBySlug(slug).heroImage}"${i ? " hidden" : ""}>${label} ${icon("diagonal", 16)}</a>`).join("")}
          </div>
          <button type="button" aria-label="Previous design" data-step="-1" hidden>${icon("left", 21)}</button>
          <button type="button" aria-label="Next design" data-step="1" hidden>${icon("right", 21)}</button>
        </div>
      </div>
    </div>
  </section>

  <section class="container section" id="services">
    <div class="section-top">
      <div><span class="eyebrow">What we do</span><h2>Our services</h2></div>
      <a class="text-link" href="/services/"><span>View all ${allServices.length}<span class="extended"> services</span></span> ${icon("right")}</a>
    </div>
    <div class="photos">${categoriesData.map(card).join("")}</div>
    <h3 class="subheading">Popular services in Ayodhya</h3>
    <div class="quick-links">${featured.map(id => {
      const s = getServiceBySlug(id + "-ayodhya");
      return `<a href="/${s.slug}/">${s.title} ${icon("diagonal", 16)}</a>`;
    }).join("")}</div>
  </section>

  <section class="tint section">
    <div class="container split process">
      <div><span class="eyebrow">How we work</span><h2>From the first visit to the final fitting</h2>
        <p>Our team works across Ayodhya and Faizabad, including ${site.targetLocalities.slice(0, 5).join(", ")} and Ayodhya Cantt.</p>
        <a class="text-link" href="/about/">About our studio ${icon("right")}</a>
      </div>
      <ol>
        <li><h3>Share your plans</h3><p>Send a photo or sketch and tell us what you want to keep, change or add.</p></li>
        <li><h3>Measure the site</h3><p>We check dimensions and access, then compare finishes and fittings with you.</p></li>
        <li><h3>Agree on the estimate</h3><p>Review materials, the work included and timing before fabrication begins.</p></li>
        <li><h3>Install and check</h3><p>We fit the agreed pieces and walk through the finished work with you.</p></li>
      </ol>
    </div>
  </section>

  <section class="container section">
    <div class="section-top">
      <div><span class="eyebrow">Design inspiration</span><h2>Project ideas</h2></div>
      <a class="text-link" href="/projects/">View gallery ${icon("right")}</a>
    </div>
    ${projectGallery(true)}
  </section>
  <section class="container section split ruled">
    <div><span class="eyebrow">Planning a project</span><h2>Common questions</h2>
      <a class="text-link" href="/guides/">Read our buying guides ${icon("right")}</a>
    </div>
    ${renderFAQAccordion(faqs)}
  </section>
  ${renderEnquiryForm()}`;
}
