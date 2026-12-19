/** Service category pages, in navigation order. */

import { getServicesByCategory } from "./services.js";

export const categoriesData = [
  {
    id: "residential",
    slug: "home-interior",
    url: "/services/home-interior/",
    name: "Home Interiors",
    heroImage: "/images/services/home-interiors.webp",
    iconSvg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/><polyline points=\"9 22 9 12 15 12 15 22\"/></svg>",
    serviceSlugs: [
      "home-interiors-ayodhya",
      "modular-kitchen-ayodhya",
      "custom-furniture-ayodhya",
      "tv-unit-design-ayodhya",
      "false-ceiling-ayodhya",
      "flooring-ayodhya"
    ],
    tagline: "Choose one room or plan your whole home with the same team",
    "h1": "Home interior design services in Ayodhya",
    metaTitle: "Home Interior Designers in Ayodhya | Rooms & Furniture",
    metaDescription: "Compare home interior services in Ayodhya, from individual kitchens and wardrobes to complete flats. Send a room list or floor plan for an estimate.",
    heroBadge: "Residential interiors",
    shortDesc: "Kitchens, wardrobes, TV walls, ceilings and floors for new homes and renovations.",
    intro: "Start with the rooms you need on move-in day. In an occupied home, you might want a working kitchen and a bedroom before changing the living room. Choose a service below or bring us your floor plan to price several rooms together.",
    highlights: [
      "Rooms to finish first",
      "Existing furniture and appliances to keep",
      "Switches, lights and storage to move",
      "Flooring and wall finishes to match"
    ],
    faqs: [
      {
        question: "Can I get a quote for a single room?",
        answer: "Yes. Tell us the room size, the pieces you need and what will stay. A photo of each wall helps us suggest where new storage could fit."
      },
      {
        question: "Should I choose complete interiors or separate services?",
        answer: "Choose complete interiors when several rooms share trades, materials or a move-in date. For a standalone wardrobe or TV unit, start with that service."
      },
      {
        question: "What should I send for a 2BHK or 3BHK estimate?",
        answer: "A floor plan, your locality in Ayodhya or Faizabad and a room-by-room list are useful. Two flats of similar size can need very different amounts of cabinetry."
      },
      {
        question: "Can I compare two finish options?",
        answer: "Ask for the same layout and hardware with alternative finishes. That makes it easier to see the cost of changing just the shutters or wall panels."
      }
    ]
  },
  {
    id: "panels",
    slug: "wall-panels-finishes",
    url: "/services/wall-panels-finishes/",
    name: "Wall Panels & Finishes",
    heroImage: "/images/services/pvc-panels.webp",
    iconSvg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"18\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"18\"/></svg>",
    serviceSlugs: [
      "pvc-wall-panels-ayodhya",
      "wpc-wall-panels-ayodhya",
      "fluted-panels-louvers-ayodhya",
      "uv-marble-sheets-ayodhya"
    ],
    tagline: "Compare flat sheets, woodgrain strips and fluted profiles for a feature wall",
    "h1": "Wall panels and decorative finishes in Ayodhya",
    metaTitle: "Wall Panels in Ayodhya | PVC, WPC, Louvers & UV Marble",
    metaDescription: "Compare PVC panels, WPC slats, fluted louvers and UV marble sheets for walls in Ayodhya. Check finishes, joints and what to send for an installation quote.",
    heroBadge: "Interior finishes",
    shortDesc: "PVC, WPC, fluted panels and marble-effect sheets for bedrooms, living rooms and shops.",
    intro: "A TV backdrop needs room for sockets and cables. A reception wall needs a clean meeting line with the desk and signs. Send a straight-on photo of your wall and say where the light falls so we can discuss pattern size, seams and edge trims.",
    highlights: [
      "Wall width and height",
      "Switches, sockets and openings",
      "Surface condition and any history of damp",
      "Trim colour and joint positions"
    ],
    faqs: [
      {
        question: "Which panel gives a wood finish?",
        answer: "Both PVC and wood-plastic composite panels come in timber patterns. Compare a full strip against your furniture to judge grain, colour and depth."
      },
      {
        question: "Can wall panels fix damp patches or seelan?",
        answer: "Panels are a decorative finish. Find and address the source of moisture and have the wall assessed before arranging installation."
      },
      {
        question: "How can I mix fluted panels with a marble effect?",
        answer: "Use a flat sheet behind the TV or mirror and a narrower strip of flutes beside it. Check where the two materials meet and how the installer will finish that edge."
      },
      {
        question: "Can I use the same panels on a balcony?",
        answer: "Check the exact product’s approved use. For exposed surfaces, review exterior cladding systems with the team."
      }
    ]
  },
  {
    id: "gates",
    slug: "gates-fabrication",
    url: "/services/gates-fabrication/",
    name: "Gates & Fabrication",
    heroImage: "/images/services/main-gates.webp",
    iconSvg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"21\"/></svg>",
    serviceSlugs: [
      "main-gate-installation-ayodhya",
      "cnc-cut-gates-ayodhya",
      "steel-iron-gates-ayodhya",
      "sliding-gates-ayodhya",
      "window-grills-ayodhya"
    ],
    tagline: "Plan the main entrance, pedestrian access and window grills together",
    "h1": "Gates and metal fabrication in Ayodhya",
    metaTitle: "Gate Fabrication & Window Grills in Ayodhya",
    metaDescription: "Explore steel and iron gates, laser-cut jali designs, sliding entrances and window grills in Ayodhya. Request a quote for one opening or a matching set.",
    heroBadge: "Metal fabrication",
    shortDesc: "Swing and sliding gates, custom jali patterns, steel entrances and matching window grills.",
    intro: "If a parked car sits close to the boundary, the way your gate opens matters as much as the pattern. Share a view from the street and another from inside the property. We can compare swing and sliding options, then discuss matching grills and finishes.",
    highlights: [
      "Clear opening between pillars",
      "Space beside and behind the gate",
      "Street views and privacy preferences",
      "Hardware, locks and surface finish"
    ],
    faqs: [
      {
        question: "Can the gate and window grills share a design?",
        answer: "Yes. Choose a repeated shape or finish. We can adjust the pattern scale to suit each opening so the smallest grill still looks intentional."
      },
      {
        question: "Which service should I choose for a new entrance?",
        answer: "Start with main gate installation if you are unsure how it should open. For a specific design, see the CNC-cut, sliding or steel and iron gate options."
      },
      {
        question: "Can a gate include a smaller entrance for people?",
        answer: "A separate side opening or an inset door may suit your site. Tell us how often people walk in while a car is parked inside."
      },
      {
        question: "What changes the fabrication quote?",
        answer: "The frame, metal sections, pattern, movement hardware and finish all affect cost. Check whether the quote covers removal, support repairs, transport and installation."
      }
    ]
  },
  {
    id: "railings",
    slug: "railing-glass",
    url: "/services/railing-glass/",
    name: "Railings & Glass",
    heroImage: "/images/services/staircase-railings.webp",
    iconSvg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 20h12M6 20l12-14M6 4h12\"/></svg>",
    serviceSlugs: [
      "staircase-railings-ayodhya",
      "glass-railings-ayodhya",
      "steel-iron-railings-ayodhya",
      "cnc-cut-railings-ayodhya",
      "balcony-railings-ayodhya"
    ],
    tagline: "Choose the location first, then compare handrails, panels and finishes",
    "h1": "Staircase and balcony railings in Ayodhya",
    metaTitle: "Railings in Ayodhya | Glass, Steel, Iron & CNC Designs",
    metaDescription: "Compare railing designs for stairs, balconies and terraces in Ayodhya. Explore glass, stainless steel, iron and cut metal options and request a site visit.",
    heroBadge: "Railings & glass",
    shortDesc: "Glass, stainless steel, iron and decorative metal railings for stairs and balconies.",
    intro: "A turning staircase may need several short sections and a continuous handrail. An open balcony brings different questions about privacy, rain and cleaning access. Start with the location below, then compare materials with a qualified professional who can assess the supporting structure and applicable requirements.",
    highlights: [
      "Stair flights, landings and exposed edges",
      "Existing surface and structural drawings",
      "Handrail shape and finish",
      "Exterior exposure and maintenance access"
    ],
    faqs: [
      {
        question: "What can I share for an initial quote?",
        answer: "Send a plan or photos from a secure position. Include the number of flights or balcony sections and any existing railing that needs removal."
      },
      {
        question: "Do you work on stairs and balconies on the same property?",
        answer: "Yes. We can discuss a common finish while reviewing each location and its support separately."
      },
      {
        question: "Can I choose a railing from a reference photo?",
        answer: "A photo helps explain the look you want. A qualified professional needs to confirm the design, glazing, fixing details and local requirements for your site before fabrication."
      },
      {
        question: "How should I compare estimates?",
        answer: "Check the measured length, corners, handrails, material specifications, fittings and finishing work. Ask which items are separate, such as removal and repairs to existing tiles."
      }
    ]
  },
  {
    id: "exterior",
    slug: "exterior-work",
    url: "/services/exterior-work/",
    name: "Exterior Work",
    heroImage: "/images/services/exterior-cladding.webp",
    iconSvg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M4 4h16v16H4zM4 12h16M12 4v16\"/></svg>",
    serviceSlugs: [
      "exterior-wall-cladding-ayodhya",
      "acp-cladding-ayodhya",
      "glass-partitions-ayodhya",
      "aluminium-doors-windows-ayodhya"
    ],
    tagline: "Plan wall finishes, windows and entrance glazing around your building",
    "h1": "Exterior design and facade work in Ayodhya",
    metaTitle: "Exterior Design & Facade Work in Ayodhya | ACP & Glass",
    metaDescription: "Plan exterior wall cladding, ACP shopfronts, aluminium doors, windows and glass partitions in Ayodhya. Share an elevation or site photo for a project estimate.",
    heroBadge: "Facades & glazing",
    shortDesc: "Exterior cladding, ACP facades, aluminium doors and windows, and glass partitions.",
    intro: "A house front might need just a strip of wood-look cladding around the entrance. A shopfront may involve several trades fitting signs, doors and wall panels in the same area. Choose the part of the building you want to change and tell us what is already in place.",
    highlights: [
      "Front elevation or street-level photo",
      "Window openings and signage positions",
      "Exposure to sun and rain",
      "Access for installation and future cleaning"
    ],
    faqs: [
      {
        question: "Where should I start for a home front elevation?",
        answer: "Start with exterior wall cladding for a comparison of finishes. Include a front photo, the number of storeys and any windows or balcony edges you plan to change."
      },
      {
        question: "Which service covers shop signs and fascias?",
        answer: "The ACP cladding service covers the finished backdrop. Confirm separately who will supply, support and connect the sign or lettering."
      },
      {
        question: "Can I replace windows while keeping the surrounding cladding?",
        answer: "That depends on how the existing frame meets the wall and trim. A site check helps identify any sections that need removal and reinstatement."
      },
      {
        question: "Can you divide an office with glass too?",
        answer: "Yes. Our glass partitions service covers internal cabins, meeting rooms and doors. Share a floor plan and tell us which areas need privacy."
      }
    ]
  },
  {
    id: "commercial",
    slug: "commercial-work",
    url: "/services/commercial-work/",
    name: "Commercial Interiors",
    heroImage: "/images/services/office-interiors.webp",
    iconSvg: "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/></svg>",
    serviceSlugs: [
      "office-interior-ayodhya",
      "shop-showroom-interior-ayodhya",
      "clinic-hospital-interior-ayodhya",
      "school-interior-ayodhya"
    ],
    tagline: "Plan reception, working areas and storage around the people who use them",
    "h1": "Commercial interior design in Ayodhya",
    metaTitle: "Commercial Interior Designers & Fit-Outs in Ayodhya",
    metaDescription: "Plan office, shop, showroom, clinic or school interiors in Ayodhya. Compare fit-out options and share a floor plan, opening date and scope for an estimate.",
    heroBadge: "Commercial interiors",
    shortDesc: "Fit-outs for offices, shops, showrooms, healthcare reception areas and schools.",
    intro: "A busy billing counter needs space for a queue. A clinic reception needs room for private conversations. Tell us how visitors and staff move through your premises on a busy day so we can plan furniture, partitions, storage and lighting around that route.",
    highlights: [
      "Floor plan and number of users",
      "Existing equipment, furniture and signs",
      "Access hours and opening date",
      "Building permissions and specialist approvals"
    ],
    faqs: [
      {
        question: "Can I renovate while my business stays open?",
        answer: "Share your busiest hours and any areas that can close temporarily. We can discuss a phased plan and flag work that may require a shutdown."
      },
      {
        question: "What details help price a fit-out?",
        answer: "Include a marked plan, desk or counter counts, equipment sizes and the finishes you prefer. Note any landlord restrictions on deliveries, noise or access."
      },
      {
        question: "Do you make custom reception and billing counters?",
        answer: "Yes. Tell us what staff need to reach, where visitors stand and how much space the printer, payment terminal or files take up."
      },
      {
        question: "Can we plan around an opening date?",
        answer: "Tell us when you need to use the premises. Material lead times, building permissions and work by other contractors all affect the proposed schedule."
      }
    ]
  }
];

/**
 * Retrieve category by slug or id
 */
export function getCategoryBySlug(slug) {
  const clean = slug.replace(/^\/services\/|\/$/g, "").replace(/^\/|\/$/g, "");
  return categoriesData.find(c => c.slug === clean || c.id === clean);
}

/**
 * Retrieve all services belonging to a category
 */
export function getServicesForCategory(categoryIdOrSlug) {
  const category = getCategoryBySlug(categoryIdOrSlug);
  return category ? getServicesByCategory(category.id) : [];
}
