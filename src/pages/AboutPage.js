import { siteConfig } from "../config/site.js";
import { actions } from "../components/Elements.js";

export function renderAboutPage() {
  return `<section class="container split service-intro">
    <div><span class="eyebrow">Our studio</span>
      <h1>${siteConfig.brandName}</h1>
      <p class="lead">We plan and install interiors, furniture, gates, railings and exterior finishes for homes and businesses in Ayodhya and Faizabad.</p>
      ${actions("/contact/")}
    </div>
    <img src="/images/services/fluted-louvers.webp" width="620" height="470" fetchpriority="high" alt="Living room concept with a timber slat wall and a floating TV unit">
  </section>
  <section class="container section split ruled">
    <div><h2>One plan for the whole site</h2><a class="text-link" href="/services/">Explore our services</a></div>
    <div class="prose">
      <p>A cabinet can cover a switch. A new floor can catch a door. We plan the order of work across trades and check how the pieces will fit together before installation.</p>
      <h3>Choosing materials</h3>
      <p>When you compare estimates, ask about the board underneath the laminate, the fittings inside a drawer and the finish on exposed metal. Our <a href="/guides/">buying guides</a> explain what to look for.</p>
      <h3>Working in an occupied home or shop</h3>
      <p>Tell us which rooms you need to keep using and when deliveries can reach the site. We can discuss a phased plan and agree where materials will go before work starts.</p>
    </div>
  </section>`;
}
