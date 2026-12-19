import { siteConfig as site } from "../config/site.js";
import { categoriesData, getServicesForCategory } from "../data/categories.js";
import { icon, whatsappLink } from "./Elements.js";

// Share the service registry with the directory so every selection matches its landing page.
export function renderEnquiryForm(selected = "") {
  const options = categoriesData.map(c => `<optgroup label="${c.name}">
    ${getServicesForCategory(c.id).map(s => `<option${selected === s.title ? " selected" : ""}>${s.title}</option>`).join("")}
  </optgroup>`).join("");
  return `<section class="tint section" id="estimate">
    <div class="container split">
      <div class="contact-copy">
        <span class="eyebrow">Get a quote</span>
        <h2>Tell us about<br>your project</h2>
        <p>Share your area and what you’d like to change. If you have photos, measurements or a floor plan, you can add them in WhatsApp.</p>
        <a class="contact-number" href="${site.telUrl}">${icon("phone", 22)} ${site.phone}</a>
        <a class="text-link" href="${whatsappLink(selected ? "Hello, can we discuss " + selected + " in Ayodhya?" : undefined)}" target="_blank" rel="noopener noreferrer">Chat directly on WhatsApp ${icon("diagonal", 16)}</a>
      </div>
      <form class="whatsapp-enquiry-form" data-destination="${site.whatsappUrl}" hidden>
        <label class="wide">What do you need?
          <select name="service" id="service">
            <option>Multiple services / help me choose</option>
            ${categoriesData.some(c => c.name === selected) ? `<option selected>${selected}</option>` : ""}
            ${options}
          </select>
        </label>
        <label>Your name<input type="text" name="fullName" id="fullName" autocomplete="name" placeholder="Name" required maxlength="65"></label>
        <label>Project area<input type="text" name="location" id="location" placeholder="e.g. Civil Lines, Ayodhya" maxlength="90" required></label>
        <label class="wide">Project details (optional)
          <textarea rows="3" name="requirements" maxlength="600" placeholder="Room sizes, finish, budget or timing"></textarea>
        </label>
        <details class="wide extras">
          <summary>Add a callback number, property type or budget</summary>
          <div>
            <label>Mobile number<input type="tel" name="phone" autocomplete="tel" inputmode="tel" maxlength="18" placeholder="+91"></label>
            <label>Property type<select name="propertyType"><option value="">Choose a type</option>
              <option>House or villa</option><option>Flat</option><option>Shop or showroom</option><option>Office</option>
              <option>Clinic or hospital</option><option>School</option><option>Other</option>
            </select></label>
            <label>Budget<select name="budget"><option value="">Undecided</option>
              <option>Under ₹1 lakh</option><option>₹1–3 lakh</option><option>₹3–7 lakh</option>
              <option>₹7–15 lakh</option><option>Above ₹15 lakh</option>
            </select></label>
          </div>
        </details>
        <p class="form-error wide" role="alert"></p>
        <button class="btn wide" type="submit">${icon("whatsapp", 21)} Continue to WhatsApp</button>
        <p class="fine wide">WhatsApp opens with your details. Review the message and tap Send to reach our team. <a href="/privacy-policy/">Privacy policy</a></p>
      </form>
    </div>
  </section>`;
}
