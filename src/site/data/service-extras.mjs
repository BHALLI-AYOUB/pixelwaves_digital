// Business value and use cases for each service page (ids from services.mjs).
// `benefits` explain what the service changes for the client's business, in plain words
// and without promised figures. `useCases` are ids of existing industry pages
// (solutions.mjs), so every example links to a page that develops it.
// `updated` feeds the sitemap <lastmod>: change it only when the page content changes.
export const servicesUpdated = "2026-12-29";

const b = (en, fr) => ({ en, fr });

export const serviceExtras = {
  website: {
    useCases: ["smb", "dental", "property"],
    benefits: [
      b(["A credible first impression", "Visitors judge a business by its site before they call. A custom, fast site shows the quality of your work."], ["Une première impression crédible", "Les visiteurs jugent une entreprise sur son site avant d’appeler. Un site sur mesure et rapide montre la qualité de votre travail."]),
      b(["More enquiries from the same traffic", "Clear offers, visible contact options and WhatsApp on every page make it easy to take the next step."], ["Plus de demandes avec le même trafic", "Des offres claires, des contacts visibles et WhatsApp sur chaque page facilitent le passage à l’action."]),
      b(["Found on Google", "Technical SEO is built in from the first page, so search engines can understand and index your services."], ["Trouvé sur Google", "Le SEO technique est intégré dès la première page, pour que les moteurs comprennent et indexent vos services."]),
    ],
  },
  ecommerce: {
    useCases: ["merchants", "fashion", "dealers"],
    benefits: [
      b(["A catalogue customers can navigate", "Categories, filters and complete product pages help shoppers find the right item and buy with confidence."], ["Un catalogue facile à parcourir", "Catégories, filtres et fiches complètes aident l’acheteur à trouver le bon produit et à commander en confiance."]),
      b(["Orders that fit how you sell", "Online payment, cash on delivery or WhatsApp ordering, set up around your logistics in Morocco."], ["Des commandes adaptées à votre façon de vendre", "Paiement en ligne, livraison contre remboursement ou commande via WhatsApp, selon votre logistique au Maroc."]),
      b(["A store your team runs", "A back-office to update products, prices, stock and orders without touching code."], ["Une boutique gérée par votre équipe", "Un back-office pour mettre à jour produits, prix, stock et commandes sans toucher au code."]),
    ],
  },
  saas: {
    useCases: ["startups", "smb", "events"],
    benefits: [
      b(["A first version in users' hands", "We scope a focused first release so you can learn from real users before building everything."], ["Une première version entre les mains des utilisateurs", "Nous cadrons une première version ciblée pour apprendre des vrais utilisateurs avant de tout construire."]),
      b(["Foundations that scale", "Accounts, roles, subscriptions and data are designed to grow with your product."], ["Des fondations qui suivent la croissance", "Comptes, rôles, abonnements et données sont conçus pour évoluer avec votre produit."]),
      b(["An interface people adopt", "Clear onboarding and well-designed screens reduce the support your team has to give."], ["Une interface adoptée", "Un accueil clair et des écrans bien conçus réduisent l’assistance que votre équipe doit fournir."]),
    ],
  },
  platform: {
    useCases: ["dealers", "property", "rental"],
    benefits: [
      b(["Software shaped by your process", "Instead of bending your work to a generic tool, the platform follows how your team and clients actually operate."], ["Un logiciel à la forme de votre métier", "Au lieu d’adapter votre travail à un outil générique, la plateforme suit le fonctionnement réel de votre équipe et de vos clients."]),
      b(["One place for your data", "Inventory, clients, requests and documents in one system rather than scattered spreadsheets."], ["Un seul endroit pour vos données", "Stock, clients, demandes et documents dans un même système plutôt que dans des fichiers dispersés."]),
      b(["Room to evolve", "New modules and integrations can be added as the business changes."], ["De la place pour évoluer", "De nouveaux modules et intégrations peuvent s’ajouter à mesure que l’activité change."]),
    ],
  },
  mobile: {
    useCases: ["startups", "restaurants", "beauty"],
    benefits: [
      b(["On your customers' home screen", "An app keeps your service one tap away for clients who come back regularly."], ["Sur l’écran d’accueil de vos clients", "Une application garde votre service à portée de main pour les clients qui reviennent régulièrement."]),
      b(["Phone features where they help", "Notifications, camera, location or payments, used only where they make the service easier."], ["Les fonctions du téléphone là où elles servent", "Notifications, appareil photo, localisation ou paiement, utilisés seulement là où ils simplifient le service."]),
      b(["One codebase, two stores", "Flutter lets us ship iOS and Android from shared code, tested on each platform."], ["Un code, deux stores", "Flutter permet de publier sur iOS et Android à partir d’un code partagé, testé sur chaque plateforme."]),
    ],
  },
  design: {
    useCases: ["startups", "fashion", "hospitality"],
    benefits: [
      b(["Decisions tested before development", "Wireframes and interactive prototypes show what works before any code is written."], ["Des choix validés avant le développement", "Maquettes et prototypes interactifs montrent ce qui fonctionne avant d’écrire la moindre ligne de code."]),
      b(["A brand that looks premium", "Typography, colour and motion that express the quality of your offer consistently."], ["Une marque à l’image premium", "Typographie, couleurs et animations qui expriment la qualité de votre offre de façon cohérente."]),
      b(["Journeys that convert", "Clear hierarchy and simple paths lead visitors to the action that matters for your business."], ["Des parcours qui convertissent", "Une hiérarchie claire et des parcours simples mènent le visiteur vers l’action qui compte pour vous."]),
    ],
  },
  redesign: {
    useCases: ["smb", "hospitality", "dealers"],
    benefits: [
      b(["Modern without losing your traffic", "Redirects, metadata and structure are mapped so existing Google visibility carries over."], ["Moderne sans perdre votre trafic", "Redirections, métadonnées et structure sont planifiées pour conserver votre visibilité Google existante."]),
      b(["Faster and easier on mobile", "A rebuilt front-end and a mobile-first layout fix what makes the current site slow or hard to use."], ["Plus rapide et plus simple sur mobile", "Un front-end reconstruit et une mise en page pensée mobile corrigent ce qui rend le site actuel lent ou difficile."]),
      b(["Content your team can update", "A clear editing workflow so the new site stays current after launch."], ["Des contenus que votre équipe met à jour", "Un circuit d’édition clair pour que le nouveau site reste à jour après la mise en ligne."]),
    ],
  },
  seo: {
    useCases: ["smb", "dental", "rental"],
    benefits: [
      b(["Pages Google can crawl and understand", "Clean indexing, metadata, structured data and multilingual annotations."], ["Des pages que Google explore et comprend", "Indexation propre, métadonnées, données structurées et annotations multilingues."]),
      b(["Speed that visitors feel", "Core Web Vitals work on images, scripts and fonts improves the experience on real phones."], ["Une vitesse que les visiteurs ressentent", "Le travail sur les Core Web Vitals (images, scripts, polices) améliore l’expérience sur de vrais téléphones."]),
      b(["Content that answers real searches", "Service and local pages written for what your clients actually look for."], ["Des contenus qui répondent aux vraies recherches", "Pages de services et pages locales rédigées pour ce que vos clients recherchent réellement."]),
    ],
  },
  automation: {
    useCases: ["smb", "merchants", "events"],
    benefits: [
      b(["Less repetitive work", "Quotes, confirmations, reminders and reports handled automatically instead of by hand."], ["Moins de tâches répétitives", "Devis, confirmations, rappels et rapports traités automatiquement plutôt qu’à la main."]),
      b(["Fewer errors between tools", "Data entered once flows to the CRM, stock or accounting tools that need it."], ["Moins d’erreurs entre les outils", "Une donnée saisie une fois alimente le CRM, le stock ou la comptabilité qui en ont besoin."]),
      b(["A clear view of activity", "Dashboards and alerts show where requests and orders stand."], ["Une vision claire de l’activité", "Tableaux de bord et alertes montrent où en sont demandes et commandes."]),
    ],
  },
  transformation: {
    useCases: ["smb", "dealers", "property"],
    benefits: [
      b(["A plan in the right order", "We map your processes and prioritise the changes with the most impact on daily work."], ["Un plan dans le bon ordre", "Nous cartographions vos processus et priorisons les changements qui comptent le plus au quotidien."]),
      b(["Tools your team actually uses", "Each step is introduced with training and adjusted to real feedback."], ["Des outils réellement adoptés", "Chaque étape est accompagnée d’une formation et ajustée selon les retours de l’équipe."]),
      b(["Customer journeys online", "Requests, bookings and follow-up move from phone calls and paper to clear digital flows."], ["Des parcours clients en ligne", "Demandes, réservations et suivi passent du téléphone et du papier à des parcours digitaux clairs."]),
    ],
  },
  booking: {
    useCases: ["rental", "restaurants", "beauty"],
    benefits: [
      b(["Bookings outside opening hours", "Clients choose a slot or send a request whenever it suits them."], ["Des réservations hors horaires d’ouverture", "Les clients choisissent un créneau ou envoient une demande quand cela leur convient."]),
      b(["Rules that protect your capacity", "Availability, durations, deposits and confirmation steps follow how you work."], ["Des règles qui protègent votre capacité", "Disponibilités, durées, acomptes et étapes de confirmation suivent votre organisation."]),
      b(["Clear status for everyone", "Clients know whether a request is pending or confirmed; your team sees the day at a glance."], ["Un statut clair pour tous", "Le client sait si sa demande est en attente ou confirmée ; votre équipe voit la journée d’un coup d’œil."]),
    ],
  },
  maintenance: {
    useCases: ["smb", "merchants", "hospitality"],
    benefits: [
      b(["A site that stays secure", "Updates, backups and monitoring handled so problems are caught early."], ["Un site qui reste sécurisé", "Mises à jour, sauvegardes et surveillance prises en charge pour détecter les problèmes tôt."]),
      b(["Changes without the wait", "Content edits and small improvements handled by the team that knows the code."], ["Des évolutions sans attendre", "Modifications de contenus et petites améliorations réalisées par l’équipe qui connaît le code."]),
      b(["Performance kept in check", "Speed and SEO are reviewed so the site does not slowly degrade."], ["Une performance sous contrôle", "Vitesse et SEO sont revus pour que le site ne se dégrade pas avec le temps."]),
    ],
  },
};
