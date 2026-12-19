export function renderFAQAccordion(faqs) {
  return `<div class="faq">${faqs.map(({question, answer}) => `
    <details><summary>${question}</summary><p>${answer}</p></details>`).join("")}
  </div>`;
}
