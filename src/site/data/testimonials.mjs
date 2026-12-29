// Client testimonials, managed here and nowhere else.
//
// A testimonial is published only when BOTH approvals are recorded for it:
//   approval.wording       the client confirmed the exact text (in `original`)
//   approval.publication   the client authorised publishing it, with their logo
// Record who approved and when (an email or signed message you keep), then set both to true.
// Until then the entry is a draft: it is never rendered in a normal or production build.
//
// Local preview of drafts:  npm run preview:testimonials  (builds into .preview/, never
// deployed, every draft marked "Pending approval"). `npm run build:vercel` ignores drafts.
//
// Fields
//   id          unique id
//   project     slug in projects.mjs: logo (public/clients/<slug>), industry (project sector)
//               and the case study link come from the project
//   company     company name as the client writes it
//   industry    optional { en, fr } override of the project's sector
//   name, role  optional person quoted and their title { en, fr }; leave empty unless approved
//   quote       { fr, en }; `original` is the language the client approves
//   rating      optional score the client gave themselves (e.g. 5 on 5); never invent one
//   order       display order (lowest first)
//   services    optional service ids (services.mjs) where the quote is relevant beyond its project
//
// No Review / AggregateRating structured data is generated from these quotes: they are
// first-party testimonials, which Google does not treat as eligible review snippets.
const pending = { wording: false, publication: false, approvedBy: "", date: "" };

const all = [
  {
    id: "elitegear",
    project: "elitegear",
    company: "EliteGear",
    order: 1,
    original: "fr",
    quote: {
      fr: "Une collaboration professionnelle et efficace. PixelWaves Digital a su répondre à nos besoins techniques avec des solutions fiables, modernes et adaptées à notre activité e-commerce.",
      en: "A professional and efficient collaboration. PixelWaves Digital met our technical needs with reliable, modern solutions suited to our e-commerce business.",
    },
    rating: null,
    approval: { ...pending },
  },
  {
    id: "ffastcar",
    project: "ffastcar",
    company: "AB Fast Car",
    order: 2,
    original: "fr",
    quote: {
      fr: "Un travail soigné, une excellente communication et un site professionnel qui correspond parfaitement à notre activité de location de voitures.",
      en: "Careful work, excellent communication and a professional website that fits our car rental business perfectly.",
    },
    rating: null,
    approval: { ...pending },
  },
  {
    id: "mastertimepiece",
    project: "mastertimepiece",
    company: "Master Time Piece",
    order: 3,
    original: "fr",
    quote: {
      fr: "Une attention particulière aux détails et au design. Le résultat reflète parfaitement le positionnement premium de notre marque.",
      en: "Real attention to detail and design. The result perfectly reflects our brand’s premium positioning.",
    },
    rating: null,
    approval: { ...pending },
  },
  {
    id: "makan",
    project: "makan",
    company: "Makan Luxury Motors",
    order: 4,
    original: "fr",
    quote: {
      fr: "Une plateforme moderne et élégante, pensée pour mettre en valeur nos véhicules et simplifier l'expérience de nos clients.",
      en: "A modern, elegant platform, designed to showcase our vehicles and make the experience simpler for our customers.",
    },
    rating: null,
    approval: { ...pending },
  },
  {
    id: "casaxa",
    project: "casaxa",
    company: "Casaxa",
    order: 5,
    original: "fr",
    quote: {
      fr: "Une approche technique sérieuse, une bonne compréhension de nos besoins métier et des solutions adaptées à notre activité.",
      en: "A rigorous technical approach, a clear understanding of our business needs and solutions tailored to our activity.",
    },
    rating: null,
    approval: { ...pending },
  },
  {
    id: "desirparent",
    project: "desirparent",
    company: "DésirParent",
    order: 6,
    original: "fr",
    quote: {
      fr: "Un accompagnement professionnel et une bonne capacité à transformer des besoins complexes en fonctionnalités concrètes.",
      en: "Professional support and a real ability to turn complex requirements into concrete features.",
    },
    rating: null,
    approval: { ...pending },
  },
];

export const isPublishable = (testimonial) => testimonial.approval?.wording === true && testimonial.approval?.publication === true;

// Drafts are included only by the local preview build (scripts/build.mjs --preview-testimonials),
// which sets this variable and refuses to run together with --deploy.
const preview = process.env.PW_TESTIMONIALS_PREVIEW === "1" && process.env.PW_DEPLOY_BUILD !== "1";

export const allTestimonials = all;
export const testimonials = all
  .filter((testimonial) => isPublishable(testimonial) || preview)
  .map((testimonial) => ({ ...testimonial, pending: !isPublishable(testimonial) }))
  .sort((a, b) => a.order - b.order);

// Quotes for a service page: those tagged with the service, or about a project the page
// shows as proof. At most `limit`, so pages do not repeat the whole homepage section.
export function testimonialsFor({ service, projects = [], limit = 2 }) {
  return testimonials.filter((testimonial) => testimonial.services?.includes(service) || projects.includes(testimonial.project)).slice(0, limit);
}
