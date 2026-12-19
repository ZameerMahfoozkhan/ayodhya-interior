// Public business details. This studio takes enquiries for work at customers' sites.
const phone = "+91 95806 59559";
const phoneRaw = phone.replaceAll(" ", "");
const whatsappNumber = phoneRaw.slice(1);

export const siteConfig = {
  brandName: "Ayodhya Interiors & Exterior Studio",
  brandShortName: "Ayodhya Interiors",
  supportingLine: "Interior design, custom furniture, wall panels, gates, railings and exterior work for homes and businesses in Ayodhya and Faizabad.",
  phone, phoneRaw, whatsappNumber,
  telUrl: `tel:${phoneRaw}`,
  whatsappUrl: `https://wa.me/${whatsappNumber}`,
  primaryLocation: "Ayodhya, Uttar Pradesh, India",
  serviceCities: ["Ayodhya", "Faizabad"],
  targetLocalities: [
    "Civil Lines", "Ram Path", "Naka Bypass", "Devkali", "Rikabganj",
    "Dharma Path", "Ayodhya Cantt", "Sahadatganj", "Bikapur", "Rudauli", "Milkipur", "Sohawal"
  ],
  siteUrl: "https://www.ayodhyainteriors.com",
  defaultLocale: "en_IN",
  defaultTitle: "Interior Designers in Ayodhya | Home & Exterior Services",
  defaultMetaDescription: "Plan home and office interiors, modular kitchens, wall panels, custom gates, railings and exterior cladding in Ayodhya. Call or WhatsApp for a site estimate.",
  defaultOgImage: "/images/hero/hero-architectural.webp",
  mobileHero: "/images/hero/hero-mobile.avif",
  navMenu: [
    { title: "Home", url: "/" },
    { title: "Services", url: "/services/" },
    { title: "Projects", url: "/projects/" },
    { title: "Guides", url: "/guides/" },
    { title: "About", url: "/about/" },
    { title: "Contact", url: "/contact/" }
  ]
};
