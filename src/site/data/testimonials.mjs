// Client quotes. Only entries with `approved: true` appear on the site: the homepage
// testimonials section and the quote on that project's case study. Send each draft to
// the client, adjust it to their words, add their name, then set `approved: true`.
//
//   project   slug from projects.mjs
//   name      the person quoted (leave empty to show only the role)
//   role      their title and company, in both languages
//   quote     the quote in both languages
//   original  the language the client actually approved it in
//   logo      optional, an approved client logo in public/clients/ (e.g. "/public/clients/elitegear.png")
//   photo     optional, an approved photo of the person (square image in public/clients/)
//   link      optional, the live project or a page the reader can check (shown as "Verified project")
//   services  optional, service ids (services.mjs) where the quote is relevant beyond its project
//
// Never publish a quote the client has not approved in writing. Nothing is shown while
// no entry is approved, so the components can stay in place.
const all = [
  {
    approved: false,
    project: "elitegear",
    original: "fr",
    name: "",
    role: { en: "EliteGear", fr: "EliteGear" },
    quote: {
      fr: "Notre catalogue est enfin aussi sérieux que notre matériel. Les clients trouvent le bon PC en quelques clics, et les demandes arrivent directement sur notre WhatsApp.",
      en: "Our catalogue finally looks as serious as our hardware. Customers find the right PC in a few clicks, and requests land straight in our WhatsApp.",
    },
  },
  {
    approved: false,
    project: "makan",
    original: "en",
    name: "",
    role: { en: "Makan Luxury Motors", fr: "Makan Luxury Motors" },
    quote: {
      en: "Our showroom now lives online. Every car in stock has its own page, and clients arrive at the showroom already knowing which vehicle they want to see.",
      fr: "Notre showroom vit désormais en ligne. Chaque voiture en stock a sa propre page, et les clients arrivent au showroom en sachant déjà quel véhicule ils veulent voir.",
    },
  },
];

export const testimonials = all.filter((testimonial) => testimonial.approved);

// Approved quotes for a service page: those tagged with the service, or about a project
// that the page shows as proof.
export function testimonialsFor({ service, projects = [] }) {
  return testimonials.filter((testimonial) => testimonial.services?.includes(service) || projects.includes(testimonial.project));
}
