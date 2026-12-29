// Project brief configurator (/get-a-quote/, /fr/demander-un-devis/): the questions and
// their answers. PixelWaves quotes every project individually, so the configurator never
// computes or shows a price: it builds a written brief the visitor sends on WhatsApp.
// Values are stable ids (used in analytics); labels go into the WhatsApp brief.
const option = (id, en, fr) => ({ id, en, fr });

export const brief = {
  types: [
    option("website", "Website", "Site web"),
    option("ecommerce", "E-commerce store", "Site e-commerce"),
    option("mobile", "Mobile app", "Application mobile"),
    option("saas", "SaaS product", "Produit SaaS"),
    option("platform", "Custom platform", "Plateforme sur mesure"),
    option("redesign", "Redesign of an existing site", "Refonte d’un site existant"),
  ],
  pages: [option("1-5", "1–5 pages or screens", "1 à 5 pages ou écrans"), option("6-10", "6–10", "6 à 10"), option("11-20", "11–20", "11 à 20"), option("20+", "More than 20", "Plus de 20"), option("unsure", "Not sure yet", "Je ne sais pas encore")],
  languages: [option("fr", "French", "Français"), option("en", "English", "Anglais"), option("ar", "Arabic", "Arabe"), option("other", "Another language", "Autre langue")],
  features: [
    option("catalogue", "Product catalogue and cart", "Catalogue produits et panier"),
    option("payments", "Online payments", "Paiement en ligne"),
    option("booking", "Booking or appointments", "Réservation ou prise de rendez-vous"),
    option("accounts", "Customer accounts and login", "Comptes clients et connexion"),
    option("dashboard", "Admin dashboard", "Tableau de bord d’administration"),
    option("blog", "Blog or news", "Blog ou actualités"),
    option("whatsapp", "WhatsApp and contact forms", "WhatsApp et formulaires de contact"),
    option("integrations", "Connection to existing tools (CRM, ERP, stock)", "Connexion à vos outils (CRM, ERP, stock)"),
  ],
  seo: [
    option("essential", "Technical SEO basics", "Bases du SEO technique"),
    option("local", "Local SEO (Google Business Profile, local pages)", "SEO local (fiche Google, pages locales)"),
    option("content", "Ongoing SEO and content", "SEO et contenus réguliers"),
    option("unsure", "Not sure, advise me", "Je ne sais pas, conseillez-moi"),
  ],
  care: [
    option("none", "Not needed, my team handles it", "Pas nécessaire, mon équipe s’en charge"),
    option("hosting", "Hosting and monitoring", "Hébergement et surveillance"),
    option("care", "Hosting, updates and ongoing changes", "Hébergement, mises à jour et évolutions"),
    option("unsure", "Not sure yet", "Je ne sais pas encore"),
  ],
  timeline: [
    option("asap", "As soon as possible", "Dès que possible"),
    option("1-3m", "In 1–3 months", "D’ici 1 à 3 mois"),
    option("3m+", "In more than 3 months", "Dans plus de 3 mois"),
    option("flexible", "Flexible", "Flexible"),
  ],
  // The visitor's own budget, optional, in the same brackets as the contact form.
  budget: [
    option("<10k", "< 10,000 MAD", "< 10 000 MAD"),
    option("10-25k", "10,000–25,000 MAD", "10 000–25 000 MAD"),
    option("25-50k", "25,000–50,000 MAD", "25 000–50 000 MAD"),
    option("50k+", "50,000+ MAD", "50 000+ MAD"),
    option("unknown", "I prefer to discuss it", "Je préfère en discuter"),
  ],
};
