# Visual and interaction review

| Surface | Observation before | Local revision |
| --- | --- | --- |
| Desktop | Multiple chat buttons, four dense cards and a second panel obscured the room. | Single headline and action group over the original concept image. The quote link and phone remain visible in the header. |
| Mobile | A trust card was cut off and at 320px the body measured 343px. The menu kept focus behind it. | Fluid sizing, simpler header, fixed contact controls, active menu focus and Escape handling. No horizontal overflow at the tested widths. |
| Services | Long paragraphs and repeated claims pushed buying questions down the page. | An opening decision, estimate link, service-specific chat and clear price factors. Six mismatched images were replaced with cost guidance. |
| Forms | Substring matching failed to retain some service choices. The form opened WhatsApp on a timer and had an unsafe browser fallback. | Selects the exact catalogue entry. Asks only for name and project area, with optional callback, budget and scope. No script means no enabled form and direct links still work. |
| Trust | Gallery concepts had specific site locations. | Removed implied customer locations. Kept the concept label, material and layout guidance, filters and links to matching services. |

Headless Chromium rendered all 41 pages and the error page at 320, 390, 768, 1024 and 1440 CSS pixels. All 210 checks passed for page width. The automated axe scan at 1440px returned no violations on the tested page states. Automated tests do not cover every assistive technology or browser. Gallery, keyboard navigation, quote validation and a synthetic draft including Hindi and symbols passed. The chat request was intercepted before leaving the browser. [Test results](../local-ui-tests.json)

Inspect [old desktop](../screenshots/before-desktop.jpg), [new desktop](../screenshots/desktop.jpg), [old mobile](../screenshots/before-mobile.jpg), [new mobile](../screenshots/mobile.jpg), [narrow screen](../screenshots/narrow.jpg), [navigation](../screenshots/mobile-menu.jpg), [categories](../screenshots/services.jpg), [kitchen](../screenshots/kitchen.jpg), [mobile kitchen](../screenshots/mobile-kitchen.jpg) and [quote](../screenshots/contact.jpg). Baseline captures used the original HTML with external fonts disabled. The local redesign serves all fonts itself.
