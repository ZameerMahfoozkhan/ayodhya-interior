import { siteConfig as site } from "../config/site.js";

const paths = {
  right: "M3 12h18m-7-7 7 7-7 7",
  left: "M21 12H3m7-7-7 7 7 7",
  down: "M12 3v18m-7-7 7 7 7-7",
  diagonal: "M5 19 19 5M6 5h13v13",
  chevron: "m5 9 7 7 7-7",
  phone: "M21 16.2v3a2 2 0 0 1-2.2 2C10.5 20.1 3.9 13.5 2.8 5.2a2 2 0 0 1 2-2.2h3a2 2 0 0 1 2 1.7l.6 2.6a2 2 0 0 1-.5 2l-1.4 1.4a16 16 0 0 0 4.8 4.8l1.4-1.4a2 2 0 0 1 2-.5l2.6.6a2 2 0 0 1 1.7 2Z",
  menu: "M2 6h20M2 12h20M2 18h20",
  close: "M4 4l16 16M4 20 20 4",
  whatsapp: "M3.8 17.3a9.8 9.8 0 1 1 3.5 3.3L2 22l1.8-4.7Z"
};

export function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none"
    stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
    <path d="${paths[name]}"/>${name === "whatsapp" ? `<path fill="currentColor" stroke="none" d="M8.4 6.7q-.5 0-1 .6c-1.6 1.7-.6 4.1 1.6 6.5 2.1 2.3 4.6 3.3 6.2 2.9 1.1-.3 1.9-1.5 1.8-2.2 0-.3-2.5-1.5-2.8-1.4l-1.1 1.3c-1.8-.7-3-1.9-3.7-3.6l1-1.2c.1-.3-.9-2.7-1.2-2.9Z"/>` : ""}
  </svg>`;
}

export function logo() {
  return `<a class="brand" href="/">
    <svg viewBox="0 0 52 48" width="52" height="48" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="M2 44 25 4l23 40H36L25 25 14 44H2Zm7 0L25 16l16 28M25 4v12M17 39h16M20 34h10"/>
    </svg>
    <span>Ayodhya <small>Interiors</small></span>
  </a>`;
}

export function whatsappLink(prompt = "Hello Ayodhya Interiors, I’d like to discuss a project in Ayodhya.") {
  return `${site.whatsappUrl}?text=${encodeURIComponent(prompt)}`;
}

export function actions(href = "#estimate", prompt, label = "Get an estimate") {
  return `<div class="actions">
    <a class="btn" href="${href}">${label} ${icon("diagonal")}</a>
    <a class="btn outline" href="${whatsappLink(prompt)}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", 21)} WhatsApp</a>
  </div>`;
}

// The two original concept sets are 1200px and 1376px wide, with 780px card variants.
export function thumbnail(src, columns = 2) {
  const file = src.split("/").pop();
  const width = /^(guide-|project-kitchen|home-interiors|pvc-panels|main-gates)/.test(file) ? 1200 : 1376;
  const size = columns === 3 ? "(max-width: 1020px) 45vw, min(29vw, 455px)" : "min(46vw, 690px)";
  return `src="${src}" srcset="/images/small/${file} 780w, ${src} ${width}w"
    sizes="(max-width: 760px) 90vw, ${size}" loading="lazy" fetchpriority="low"`;
}

export function card({ heroImage, url, name }) {
  return `<a class="photo-card" href="${url}">
    <img ${thumbnail(heroImage, 3)} alt="" width="540" height="390">
    <span>${name} ${icon("diagonal", 23)}</span>
  </a>`;
}

export function pageIntro(title, intro, label = "") {
  return `<section class="container page-intro">
    ${label ? `<span class="eyebrow">${label}</span>` : ""}
    <h1>${title}</h1><p class="lead">${intro}</p>
  </section>`;
}
