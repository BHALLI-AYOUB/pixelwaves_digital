// Brand-wide facts shared by every page.
//
// `url` makes canonical, hreflang, Open Graph and sitemap links absolute. It defaults to
// the live domain (the apex pixelwaves-digital.com redirects to www).
const url = (process.env.SITE_URL || "https://www.pixelwaves-digital.com").replace(/\/+$/, "");

export const site = {
  name: "PixelWaves Digital",
  shortName: "PixelWaves",
  url,
  email: "pixelwaves_digital@outlook.com",
  // Company registration shown on the legal notice. Fill in what applies; empty fields
  // are simply not displayed, so nothing is ever shown half-invented.
  legal: {
    companyName: "",
    legalForm: "", // e.g. "SARL AU"
    capital: "", // e.g. "10 000 MAD"
    address: "", // registered office
    rc: "", // Registre du commerce, e.g. "Casablanca 123456"
    ice: "", // Identifiant commun de l'entreprise (15 digits)
    if: "", // Identifiant fiscal
    patente: "",
    publicationDirector: "Ayoub Bhalli",
  },
  phone: "+212776356930",
  phoneDisplay: "+212 776-356930",
  whatsapp: "https://wa.me/212776356930",
  city: "Casablanca",
  region: "Casablanca-Settat",
  countryCode: "MA",
  // Markets served remotely, listed in the structured data as areaServed.
  areaServed: ["Morocco", "France", "Belgium", "Switzerland", "Luxembourg", "Netherlands", "United Arab Emirates", "Canada"],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/pixelwaves_digital/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/pixelwaves-digital/" },
  ],
  localePaths: { en: "/", fr: "/fr/" },
  analytics: {
    vercel: process.env.VERCEL_WEB_ANALYTICS === "true",
    plausibleDomain: "",
    // The tracker ID is public. An environment value can select a different website.
    umamiWebsiteId: process.env.UMAMI_WEBSITE_ID?.trim() ?? "bc1c425b-ebfc-45ca-993f-b718ff82196c",
    umamiSrc: process.env.UMAMI_SCRIPT_URL?.trim() || "https://cloud.umami.is/script.js",
    umamiDomain: new URL(url).hostname,
  },
};

export function absoluteUrl(pathname) {
  return `${site.url}${pathname}`;
}

export function whatsappFor(locale, service) {
  if (!service) return site.whatsapp;
  const message = locale === "fr" ? `Bonjour PixelWaves, je souhaite parler de mon projet : ${service}.` : `Hi PixelWaves, I'd like to discuss a project: ${service}.`;
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Case study URLs per language, e.g. /work/elitegear/ and /fr/projets/elitegear/.
export const casePaths = {
  en: (slug) => `/work/${slug}/`,
  fr: (slug) => `/fr/projets/${slug}/`,
};

export function caseAlternates(slug) {
  return { en: casePaths.en(slug), fr: casePaths.fr(slug) };
}
