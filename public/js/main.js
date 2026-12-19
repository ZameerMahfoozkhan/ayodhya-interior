// Enhancement only. The directory, FAQs and direct contact links work without scripts.
const header = document.querySelector(".site-header");
const menu = document.querySelector("#navigation");
const toggle = document.querySelector("#menu-button");
const services = menu.querySelector("details");
const smallScreen = matchMedia("(max-width: 1020px)");

function showMenu(open) {
  header.classList.toggle("expanded", open);
  toggle.setAttribute("aria-expanded", String(open));
  if (open) menu.querySelector("a").focus();
  else services.open = false;
}

toggle.addEventListener("click", () => showMenu(!header.classList.contains("expanded")));
smallScreen.addEventListener("change", () => showMenu(false));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (services.open) {
    services.open = false;
    services.querySelector("summary").focus();
  } else if (header.classList.contains("expanded")) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", e => {
  if (!header.contains(e.target) || e.target.closest("a")) showMenu(false);
  if (!services.contains(e.target)) services.open = false;
});
document.addEventListener("focusin", e => {
  if (!header.contains(e.target)) showMenu(false);
  if (!services.contains(e.target)) services.open = false;
});

function initHero(hero) {
  const photo = hero.querySelector(".hero-image");
  const mobileSource = hero.querySelector("source");
  const mobileHero = mobileSource.srcset;
  const firstImage = photo.currentSrc || photo.src;
  const slides = [...hero.querySelectorAll("[data-image]")];
  const count = hero.querySelector(".counter span");
  const progress = hero.querySelector(".counter i");
  let index = 0;
  let pending = 0;
  function change(step) {
    index = (index + step + slides.length) % slides.length;
    const request = ++pending;
    const next = new Image();
    next.onload = () => {
      if (request !== pending) return;
      mobileSource.srcset = index === 0 ? mobileHero : "";
      photo.src = slides[index].dataset.image;
      slides.forEach((slide, i) => slide.hidden = i !== index);
      count.textContent = String(index + 1).padStart(2, "0");
      progress.style.transform = `scaleX(${(index + 1) / slides.length})`;
    };
    next.src = index === 0 ? firstImage : slides[index].dataset.image;
  }
  hero.querySelectorAll("[data-step]").forEach(button => {
    button.hidden = false;
    button.addEventListener("click", () => change(Number(button.dataset.step)));
  });
  let origin;
  hero.addEventListener("touchstart", e => origin = e.touches[0], {passive: true});
  hero.addEventListener("touchend", e => {
    if (!origin) return;
    const dx = e.changedTouches[0].clientX - origin.clientX;
    const dy = e.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > Math.max(60, Math.abs(dy) * 2)) change(dx < 0 ? 1 : -1);
    origin = null;
  });
}
document.querySelectorAll(".hero").forEach(initHero);

document.querySelectorAll(".gallery").forEach(gallery => {
  const filters = gallery.querySelector(".filters");
  const cards = gallery.querySelectorAll("[data-category]");
  const preview = gallery.querySelector(".photos:not(.large)");
  filters.hidden = false;
  filters.addEventListener("click", e => {
    const button = e.target.closest("button");
    if (!button) return;
    const filter = button.dataset.filter;
    for (const control of filters.children) control.setAttribute("aria-pressed", String(control === button));
    cards.forEach((card, i) => {
      card.hidden = filter === "all" ? Boolean(preview && i >= 3) : card.dataset.category !== filter;
    });
  });
});

// Only record contact intent. Keep free text, phone numbers and WhatsApp URLs out of events.
function trackIntent(event) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: location.pathname });
}
document.addEventListener("click", e => {
  const href = e.target.closest("a")?.getAttribute("href");
  if (href?.startsWith("tel:")) trackIntent("call_click");
  if (href?.startsWith("https://wa.me/")) trackIntent("whatsapp_click");
  if (href === "#estimate") trackIntent("quote_click");
});

document.querySelectorAll(".whatsapp-enquiry-form").forEach(form => {
  const error = form.querySelector(".form-error");
  const fields = form.elements;
  function invalid(name, message) {
    const input = fields.namedItem(name);
    const group = input.closest("details");
    if (group) group.open = true;
    error.textContent = message;
    input.setAttribute("aria-invalid", "true");
    input.focus();
  }
  form.addEventListener("input", e => {
    e.target.removeAttribute("aria-invalid");
    error.textContent = "";
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    const { fullName, location: area, phone, service, requirements, budget, propertyType } = values;
    if (!fullName.trim()) return invalid("fullName", "Please enter your name.");
    if (!area.trim()) return invalid("location", "Please enter your project area.");
    if (phone.trim() && !/^(?:(?:\+?91)|0)?[6-9]\d{9}$/.test(phone.replace(/[\s()-]/g, ""))) {
      return invalid("phone", "Enter a 10-digit Indian mobile number or leave it blank.");
    }
    const message = [
      `Hello Ayodhya Interiors, I’m ${fullName.trim()}. I’d like a project estimate.`,
      `Service: ${service}`, `Area: ${area.trim()}`,
      propertyType && `Property: ${propertyType}`, budget && `Budget: ${budget}`,
      phone.trim() && `Call me on ${phone.trim()}`, requirements.trim()
    ].filter(Boolean).join("\n");
    const destination = new URL(form.dataset.destination);
    destination.searchParams.set("text", message);
    trackIntent("quote_whatsapp_open");
    window.location.assign(destination.href);
  });
  form.noValidate = true;
  form.hidden = false;
});
