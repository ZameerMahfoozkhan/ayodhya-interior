import { actions, icon, thumbnail } from "./Elements.js";
import { getServicesForCategory } from "../data/categories.js";

// Omit duplicated concept photos that show a different service.
const photoDescriptions = {
  "home-interiors": "Bedroom storage with lit timber cabinets and a dressing mirror",
  "modular-kitchen": "Olive kitchen cabinets and a light island with breakfast seating",
  "custom-furniture": "Built-in timber wardrobe with open shelves, rails and drawers",
  "tv-units": "Pale stone-effect TV wall and low drawers in a living room",
  "false-ceilings": "Living room ceiling with recessed lights and concealed strip lighting",
  "pvc-panels": "Light central wall panel framed by dark vertical battens",
  "wpc-panels": "Wood-effect panels framing a television and floating console",
  "fluted-louvers": "Vertical fluted panels with warm concealed lighting behind a TV",
  "uv-marble": "White marble-effect feature panel above a dark console",
  "staircase-railings": "Timber staircase with clear side panels and a slim handrail",
  "glass-railings": "Clear stair balustrade following a flight of timber steps",
  "balcony-railings": "Terrace with glass panels and a view across the city",
  "main-gates": "Patterned metal entrance with a separate pedestrian gate",
  "cnc-gates": "Cut metal and timber-effect entrance with garden lighting",
  "steel-iron-gates": "Dark metal gate between pale masonry piers",
  "sliding-gates": "Partially open sliding gate at a driveway entrance",
  "exterior-cladding": "Commercial elevation with pale cladding and tall glazing",
  "acp-cladding": "Panelled facade with a dark horizontal band over shop windows",
  "glass-partitions": "Black-framed glazed office partitions beside a shared workspace",
  "aluminium-doors": "Dark framed glass doors and full-height office windows",
  "office-interiors": "Office desks beside glazed meeting rooms",
  "showroom-interiors": "Retail display shelves around a central merchandise island"
};

export function concept(item) {
  const alt = photoDescriptions[item.heroImage.split("/").pop().replace(".webp", "")];
  return alt ? { src: item.heroImage, alt } : null;
}

export function list(items) {
  return `<ul class="list">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
}

export function serviceIntro(item, label, href, prompt) {
  const photo = concept(item);
  return `<section class="container split service-intro">
    <div>
      <span class="eyebrow">${label}</span>
      <h1>${item.h1}</h1>
      <p class="lead">${item.intro}</p>
      ${actions(href, prompt)}
    </div>
    ${photo ? `<img src="${photo.src}" width="620" height="470" fetchpriority="high" alt="Design concept. ${photo.alt}">`
      : `<aside class="tint price"><h2>What affects the price?</h2>${list(item.costFactors)}</aside>`}
  </section>`;
}

export function serviceList(services) {
  return `<div class="directory">${services.map(s => `
    <a href="/${s.slug}/"><div><h3>${s.title}</h3><p>${s.shortDesc}</p></div>${icon("diagonal", 23)}</a>
  `).join("")}</div>`;
}

export function categorySection(cat) {
  const services = getServicesForCategory(cat.id);
  return `<section id="${cat.id}" class="container section split ruled">
    <div>
      <h2><a href="${cat.url}">${cat.name} ${icon("diagonal", 26)}</a></h2>
      <p>${cat.shortDesc}</p>
      <a href="${cat.url}" class="category-thumb"><img ${thumbnail(cat.heroImage)} width="420" height="235" alt="Explore ${cat.name}"></a>
    </div>
    ${serviceList(services)}
  </section>`;
}
