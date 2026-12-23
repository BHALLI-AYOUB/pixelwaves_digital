// Each market has its own search phrasing, examples and delivery details.
function landingCopy([slug, title, lead, intro, features, question, answer]) {
  return {
    slug, navLabel: title, h1: title, kicker: "PixelWaves · Casablanca",
    metaTitle: `${title} | PixelWaves Digital`,
    metaDescription: lead,
    lead, intro, features,
    faq: [{ q: question, a: answer }],
  };
}

function landing(id, projects, en, fr, { formValue = { en: "Website", fr: "Site web" }, stack = [], related = [] } = {}) {
  return {
    id, projects, formValue, related,
    en: { ...landingCopy(en), stack },
    fr: { ...landingCopy(fr), stack },
  };
}

export const expandedServices = [
  landing("design", ["elitegear", "desirparent"], [
    "ui-ux-design-casablanca", "UI/UX design in Casablanca",
    "Design and test the screens customers use to compare, book or buy. We deliver prototypes and implementation-ready components.",
    "Start with a specific journey and the questions users ask along the way. Validate the interaction before committing development time.",
    ["Journey map and wireframes for the priority tasks", "Clickable mobile and desktop prototypes with usability review", "Component library with focus, empty, loading and error states", "Design handoff with implementation notes and acceptance checks"],
    "Can you work with our existing brand?", "Yes. We audit the current components, preserve the brand rules that work and document the decisions developers need to implement.",
  ], [
    "design-ui-ux-casablanca", "Design UI/UX à Casablanca",
    "Concevez et testez les écrans où vos clients comparent, réservent ou achètent. Nous livrons des prototypes et des composants prêts à intégrer.",
    "Commencez par un parcours précis et par les questions que se posent les utilisateurs. Validez l’interaction avant d’engager le développement.",
    ["Carte des parcours et maquettes des tâches prioritaires", "Prototypes cliquables sur mobile et ordinateur, puis revue d’usage", "Bibliothèque de composants avec états focus, vide, chargement et erreur", "Passation avec règles d’intégration et critères de recette"],
    "Pouvez-vous reprendre notre identité existante ?", "Oui. Nous auditons les composants actuels, conservons les règles utiles et documentons les choix nécessaires à l’intégration.",
  ], { stack: ["Figma", "Design systems"], related: ["website", "redesign", "mobile"] }),
  landing("redesign", ["elitegear", "ffastcar"], [
    "website-redesign-morocco", "Website redesign in Morocco",
    "Modernize your website while preserving the pages, URLs and conversion flows your business already relies on.",
    "Review traffic entry pages, content and actual enquiries before redrawing templates. Plan the migration and test the new experience against the old one.",
    ["Content and URL inventory with a retain, rewrite or redirect decision", "Responsive prototypes focused on your main enquiry and purchase flows", "Permanent redirect map and pre-launch checks for canonical tags and tracking", "Post-launch check of errors, indexing and high-value landing pages"],
    "Will our existing links keep working?", "We preserve stable URLs when practical. For each necessary move, we map the old URL to its closest replacement and verify the redirect before launch.",
  ], [
    "refonte-site-web-maroc", "Refonte de site web au Maroc",
    "Modernisez votre site en préservant les pages, les URL et les parcours de conversion sur lesquels votre entreprise s’appuie déjà.",
    "Analysez les pages d’entrée, les contenus et les demandes réelles avant de redessiner les modèles. Préparez la migration et comparez les deux expériences.",
    ["Inventaire des contenus et décision de conservation, réécriture ou redirection", "Prototypes responsives centrés sur les demandes et les achats", "Plan de redirections permanentes et vérification des canoniques et du suivi", "Contrôle des erreurs, de l’indexation et des pages clés après mise en ligne"],
    "Les liens existants continueront-ils à fonctionner ?", "Nous conservons les URL stables lorsque c’est possible. Pour chaque déplacement, nous associons l’ancienne URL à la page équivalente et vérifions la redirection.",
  ], { related: ["design", "seo", "maintenance"] }),
  landing("seo", ["elitegear", "ffastcar"], [
    "seo-website-performance-casablanca", "Technical SEO and website performance",
    "Improve crawlability, mobile loading and the landing pages that bring qualified customers to your business in Casablanca and beyond.",
    "Begin with index coverage, search intent and a reproducible speed baseline. Prioritize template fixes and pages where visitors already show buying intent.",
    ["Crawl report for status codes, indexability, canonicals and links", "Search intent map and priorities for titles, content and internal links", "Review of LCP, INP and CLS with practical template fixes", "Search Console handoff with benchmarks and a monitoring plan"],
    "Can you guarantee a Google position?", "We set measurable technical and content goals and review qualified search traffic and enquiries. Google determines rankings, which vary by query and competition.",
  ], [
    "referencement-naturel-casablanca", "Référencement naturel à Casablanca",
    "Améliorez l’indexation, la vitesse mobile et les pages qui attirent des clients qualifiés à Casablanca et au Maroc.",
    "Partez de la couverture d’indexation, de l’intention de recherche et d’une mesure reproductible de la vitesse. Priorisez les modèles et les pages qui répondent aux demandes commerciales.",
    ["Audit des statuts HTTP, canoniques, liens internes et pages indexables", "Cartographie des intentions de recherche et plan éditorial priorisé", "Diagnostic LCP, INP et CLS avec corrections sur les modèles concernés", "Passation Search Console avec état initial et plan de suivi"],
    "Pouvez-vous garantir une position sur Google ?", "Nous fixons des objectifs techniques et éditoriaux mesurables, puis suivons les visites qualifiées et les demandes. Le classement relève de Google et varie selon la requête.",
  ], { related: ["website", "redesign", "maintenance"] }),
  landing("automation", ["makan", "casaxa"], [
    "business-workflow-automation-morocco", "Business workflow automation in Morocco",
    "Connect requests, order updates and team notifications so routine work does not require copying information between tools.",
    "Pick one workflow with recurring manual steps. Define the system of record, what counts as success and what staff should do when an integration fails.",
    ["Workflow mapping with trigger, owner and exception handling", "CRM, email, catalogue or booking integrations with validation", "Retry and deduplication rules for repeated events", "Run history, operational handoff and manual recovery steps"],
    "Can we pilot a single workflow?", "Yes. A pilot can start with one source and one destination. We review failure cases and staff feedback before automating adjacent steps.",
  ], [
    "automatisation-processus-maroc", "Automatisation des processus au Maroc",
    "Connectez demandes, mises à jour de commandes et notifications pour éviter la ressaisie entre vos outils métier.",
    "Choisissez un parcours comportant des tâches manuelles récurrentes. Identifiez la source de référence, les critères de réussite et les actions à prendre en cas d’échec.",
    ["Cartographie des déclencheurs, responsables et exceptions", "Connexions CRM, email, catalogue ou réservation avec contrôle des données", "Règles de relance et de déduplication des événements", "Historique, passation et procédure de reprise manuelle"],
    "Pouvons-nous commencer par un seul processus ?", "Oui. Un pilote peut relier une source à une destination. Nous examinons les échecs éventuels et le retour de l’équipe avant d’étendre le périmètre.",
  ], { formValue: {en:"Custom platform",fr:"Plateforme sur mesure"}, related: ["transformation", "platform", "booking"] }),
  landing("transformation", ["casaxa", "makan"], [
    "digital-transformation-morocco", "Digital transformation in Morocco",
    "Plan a phased move from spreadsheets and disconnected systems to digital operations your team can maintain.",
    "Map which data each team owns and where work gets stuck. Choose a useful first release, migrate what it needs and train the people who will operate it.",
    ["Systems inventory and prioritized roadmap with accountable owners", "Data cleanup and migration plan with reconciliation checks", "Role-based operational workspace with permissions and reporting", "Pilot rollout, training and review of adoption before the next phase"],
    "Do we have to replace all our tools?", "We assess which systems still serve the team and which gaps justify a new workflow. A phased rollout can keep useful tools connected while the team transitions.",
  ], [
    "transformation-digitale-maroc", "Transformation digitale au Maroc",
    "Passez des tableurs et outils isolés à des opérations numériques que votre équipe pourra piloter par étapes.",
    "Identifiez qui détient chaque donnée et où le travail se bloque. Choisissez une première version utile, migrez les données nécessaires et formez ses utilisateurs.",
    ["Inventaire des outils et feuille de route avec responsables identifiés", "Nettoyage et migration des données avec contrôles de rapprochement", "Espace opérationnel avec rôles, permissions et tableaux de bord", "Pilote, formation et mesure de l’adoption avant la phase suivante"],
    "Devons-nous remplacer tous nos outils ?", "Nous évaluons les outils encore utiles et les lacunes qui justifient un nouveau parcours. Un déploiement progressif permet de conserver les systèmes pertinents pendant la transition.",
  ], { formValue: {en:"Custom platform",fr:"Plateforme sur mesure"}, related: ["automation", "platform", "saas"] }),
  landing("booking", ["ffastcar", "photodamour", "lecostume"], [
    "online-booking-system-morocco", "Online booking systems in Morocco",
    "Develop a booking flow around real availability, service duration and what your team needs to confirm.",
    "Decide which bookings can be confirmed instantly and which require staff review. Give visitors a clear next step and staff one place to manage changes.",
    ["Availability rules for rooms, equipment, employees or vehicles", "Request or instant booking flows with clear confirmations", "Back-office calendar with rescheduling and cancellation rules", "Email or WhatsApp confirmation and payment integration when in scope"],
    "Can customers request a time without paying online?", "Yes. The customer can send a request, see that it is pending and receive a confirmation after staff validate availability. Payment can be added where appropriate.",
  ], [
    "creation-plateforme-reservation-maroc", "Création de plateforme de réservation au Maroc",
    "Construisez un parcours de réservation adapté aux disponibilités réelles, à la durée des prestations et au mode de confirmation de votre équipe.",
    "Distinguez les créneaux réservables immédiatement des demandes à valider. Le client connaît la prochaine étape et l’équipe gère les changements au même endroit.",
    ["Règles de disponibilité par salle, matériel, collaborateur ou véhicule", "Demandes de réservation ou confirmations immédiates selon le service", "Calendrier de gestion avec report et annulation", "Confirmation par email ou WhatsApp et connexion du paiement si prévue"],
    "Les clients peuvent-ils demander un créneau sans payer en ligne ?", "Oui. La demande reste en attente jusqu’à validation par votre équipe. Le client est informé du statut et reçoit la confirmation une fois le créneau validé.",
  ], { formValue: {en:"Custom platform",fr:"Plateforme sur mesure"}, related: ["platform", "automation", "mobile"] }),
  landing("maintenance", [], [
    "website-maintenance-morocco", "Website maintenance in Morocco",
    "Keep an existing website usable with planned updates, tested backups and checks of the journeys that generate enquiries or sales.",
    "Agree on access, update windows and which journeys matter most. Separate routine maintenance from feature changes so the team knows what to expect.",
    ["Review of hosting, dependencies, access and backup coverage", "Updates tested in a preview environment before rollout", "Uptime and form or checkout checks with an escalation path", "Maintenance log, restore procedure and recorded handoff"],
    "Can you maintain a website built by another agency?", "We first review the code, hosting access and backups. We then agree what can be maintained and document any work needed before routine updates begin.",
  ], [
    "maintenance-site-web-maroc", "Maintenance de site web au Maroc",
    "Gardez votre site utilisable grâce aux mises à jour planifiées, aux sauvegardes testées et au suivi des parcours qui génèrent des demandes ou des ventes.",
    "Définissez les accès, les fenêtres de mise à jour et les parcours critiques. Distinguez le suivi courant des nouvelles fonctionnalités pour clarifier le périmètre.",
    ["Revue de l’hébergement, des dépendances, des accès et des sauvegardes", "Mises à jour testées en préproduction avant publication", "Contrôles de disponibilité, de formulaire ou de commande avec escalade", "Journal de maintenance, procédure de restauration et passation"],
    "Pouvez-vous reprendre un site réalisé par un autre prestataire ?", "Nous examinons d’abord le code, les accès et les sauvegardes. Nous confirmons ensuite ce qui peut être pris en charge et les éventuels prérequis.",
  ], { related: ["website", "seo", "redesign"] }),
];

export const industryPages = [
  landing("restaurants", [], [
    "restaurant-website", "Websites for restaurants and cafés",
    "Help diners check the menu, location and availability from their phone before deciding where to eat.",
    "A diner often checks price, opening hours and whether a group can be seated in the same visit. Put those answers on one quick page, then route large-party requests to staff instead of occupying live inventory.",
    ["Editable menus with prices and opening hours", "Maps, directions and clear table request status", "Capacity rules by service, party size and special event"],
    "Should a restaurant confirm every table online?", "Start with instant confirmation only for the tables and time windows you can reliably allocate; handle large parties as requests.",
  ], [
    "site-web-restaurant", "Création de site web pour restaurant et café",
    "Aidez les clients à consulter le menu, l’adresse et les disponibilités sur téléphone avant de choisir où manger.",
    "Un client vérifie souvent le prix, les horaires et la capacité pour son groupe dans la même visite. Réunissez ces réponses avant la réservation et dirigez les grands groupes vers l’équipe.",
    ["Menus et prix éditables, horaires par service", "Itinéraire et statut clair des demandes de table", "Règles par service, taille de groupe et événement"],
    "Faut-il confirmer toutes les tables en ligne ?", "Commencez par les tables et horaires que vous pouvez attribuer de manière fiable. Conservez la validation manuelle pour les grands groupes.",
  ], {related:["booking","website","seo"]}),
  landing("hospitality", [], [
    "hotel-riad-website", "Websites for hotels and riads",
    "Give travellers a reliable room comparison and a clear path to a direct booking enquiry.",
    "Guests need to compare beds, occupancy, policies and transfer options with their dates in mind. If room inventory comes from a booking engine, show its current status and make the transition to checkout clear.",
    ["Room pages with occupancy, amenities and facilities", "Calendar or booking-engine integration, subject to inventory access", "Localized arrival instructions, policies and direct enquiry options"],
    "Can the site use our existing booking engine?", "Yes when it provides an embed or API. We verify mobile access, availability handling and confirmation across both systems.",
  ], [
    "site-web-hotel-riad", "Création de site web pour hôtel et riad",
    "Présentez des chambres comparables et donnez aux voyageurs un chemin clair vers une demande de réservation directe.",
    "Les voyageurs comparent couchages, capacité, conditions et transferts selon leurs dates. Si un moteur externe gère l’inventaire, rendez le passage vers la réservation explicite.",
    ["Fiches chambres avec capacité, équipements et services", "Calendrier ou connexion au moteur selon les accès disponibles", "Informations d’arrivée et conditions traduites, demande directe"],
    "Le site peut-il reprendre notre moteur de réservation ?", "Oui, s’il fournit un module ou une API. Nous vérifions la disponibilité, l’usage mobile et la confirmation entre les deux systèmes.",
  ], {related:["booking","website","design"]}),
  landing("dental", [], [
    "dental-clinic-website", "Websites for dental clinics",
    "Make practical clinic information easy to find and help patients request an appointment.",
    "A new patient wants to know what the clinic offers, where to go and what to expect on arrival. Keep administrative enquiries separate from clinical intake and keep sensitive details out of ordinary website forms.",
    ["Treatment information reviewed by your clinical team", "Hours, directions and first-visit preparation", "Minimal appointment request form and clinical intake handoff"],
    "Should the public form ask for medical records?", "Use it for appointment logistics. Collection of clinical information belongs in a process selected and reviewed by the clinic.",
  ], [
    "site-web-clinique-dentaire", "Création de site web pour clinique dentaire",
    "Rendez les informations du cabinet faciles à trouver et facilitez les demandes de rendez-vous.",
    "Un nouveau patient cherche les soins proposés, l’adresse et les étapes de la première visite. Séparez les demandes administratives du dossier clinique et limitez les données du formulaire public.",
    ["Pages de soins relues par l’équipe clinique", "Horaires, itinéraire et préparation à la première visite", "Demande de rendez-vous minimale et passation à l’équipe"],
    "Faut-il demander le dossier médical sur le formulaire public ?", "Limitez ce formulaire à l’organisation du rendez-vous. La clinique choisit un parcours adapté pour la collecte de données de santé.",
  ], {related:["booking","website","maintenance"]}),
  landing("beauty", ["lecostume"], [
    "beauty-salon-spa-website", "Websites for beauty salons and spas",
    "Let clients compare treatments by duration and price and book with the right provider.",
    "A 30-minute treatment and a multi-step spa package need different timing. Match the published service menu with staff availability, room capacity and turnover time.",
    ["Treatment cards with duration, preparation and cost", "Calendars by specialist and room, with turnaround buffers", "Policies, reminders and rescheduling options before confirmation"],
    "Can the team manage availability themselves?", "We can give staff a shared calendar and assign permissions according to who can edit services, hours and appointments.",
  ], [
    "site-web-institut-beaute", "Création de site web pour institut de beauté et spa",
    "Aidez vos clients à comparer la durée et le tarif des soins, puis à réserver avec la bonne personne.",
    "Un soin de trente minutes et un parcours spa mobilisent des ressources différentes. Reliez la carte des soins aux disponibilités des praticiens, aux cabines et aux temps de préparation.",
    ["Fiches de soins avec durée, préparation et coût", "Calendriers par spécialiste et cabine, avec temps de battement", "Conditions, rappels et report avant confirmation"],
    "L’équipe peut-elle gérer elle-même ses disponibilités ?", "Un calendrier partagé peut distinguer les permissions pour modifier les soins, les horaires et les rendez-vous.",
  ], {related:["booking","design","automation"]}),
  landing("property", [], [
    "real-estate-agency-website", "Websites for real estate agencies",
    "Publish current properties and bring buyer, renter and owner enquiries into a manageable workflow.",
    "A visitor compares budget, neighbourhood, floor area and availability before requesting a showing. Agree who updates listing status so old inventory does not generate unnecessary calls.",
    ["Listing catalogue with property, neighbourhood and budget filters", "Structured listing pages with image galleries and agent contact", "Viewing requests tied to listing IDs and owner lead intake"],
    "Can listings come from our existing software?", "We start by checking the export or API, update frequency and how delisted properties should appear. The integration depends on those rules.",
  ], [
    "site-web-agence-immobiliere", "Création de site web pour agence immobilière",
    "Publiez des annonces à jour et organisez les demandes des acheteurs, locataires et propriétaires.",
    "Le visiteur compare le budget, le quartier, la surface et la disponibilité avant de demander une visite. Désignez un responsable des statuts pour éviter les appels sur des biens déjà retirés.",
    ["Catalogue avec filtres de type, quartier et budget", "Fiches structurées avec galeries et contact du conseiller", "Demandes de visite liées à l’annonce et collecte des mandats"],
    "Peut-on importer les annonces depuis notre logiciel ?", "Nous vérifions d’abord l’export ou l’API, la fréquence de mise à jour et le sort des annonces retirées. La connexion dépend de ces règles.",
  ], {related:["platform","automation","seo"]}),
  landing("rental", ["ffastcar","makan"], [
    "car-rental-website", "Websites for car rental agencies",
    "Show the fleet, help visitors estimate a trip and collect the details you need to confirm availability.",
    "Customers need pickup and drop-off locations, dates, driver conditions and what the rate includes. A useful enquiry includes those details while clearly distinguishing an estimate from a confirmed reservation.",
    ["Fleet filters and model pages", "Rental quote calculator with date and pickup inputs", "Multilingual enquiry and WhatsApp routes with contact context"],
    "What should we show before a customer requests a quote?", "Explain inclusions, deposit rules, pickup options and the validation step so visitors understand how a rate becomes a reservation.",
  ], [
    "site-web-location-voiture", "Création de site web pour location de voiture",
    "Présentez la flotte, aidez le client à estimer son trajet et recueillez les informations utiles à la confirmation.",
    "Les clients ont besoin des lieux et dates de prise en charge, des conditions conducteur et du détail du tarif. Distinguez clairement l’estimation d’une réservation confirmée.",
    ["Filtres de flotte et fiches modèles", "Simulateur avec dates et lieu de départ", "Demandes multilingues et raccourcis WhatsApp contextualisés"],
    "Que faut-il afficher avant la demande de devis ?", "Précisez ce que comprend le prix, la caution, les modalités de retrait et l’étape de validation par l’agence.",
  ], {related:["booking","platform","website"]}),
  landing("dealers", ["makan"], [
    "automotive-dealer-website", "Websites for automotive dealerships",
    "Turn a changing vehicle inventory into a catalogue sales teams can keep current and buyers can trust.",
    "Vehicle shoppers compare year, mileage, specification and price, then ask about trade-in or a visit. Feed the sales team enquiries tied to a specific unit so they can respond with useful context.",
    ["Inventory cards with condition, specs and photos", "Sold and reserved status with sensible replacement suggestions", "Test-drive, finance enquiry and trade-in request workflows"],
    "How do we avoid showing sold vehicles as available?", "Assign an inventory source and update its status at the point of sale. The catalogue can display archived or replacement inventory according to your rules.",
  ], [
    "site-web-concession-automobile", "Création de site web pour concession automobile",
    "Transformez un stock changeant en catalogue fiable que l’équipe commerciale peut tenir à jour.",
    "L’acheteur compare année, kilométrage, équipement et prix avant de demander un essai ou une reprise. Reliez chaque demande au véhicule pour donner du contexte au conseiller.",
    ["Fiches de stock avec état, caractéristiques et photos", "Statuts vendu et réservé avec alternatives pertinentes", "Demandes d’essai, de financement et de reprise"],
    "Comment éviter de présenter comme disponible un véhicule vendu ?", "Définissez une source de stock et actualisez le statut au moment de la vente. Le catalogue applique vos règles d’archivage et de remplacement.",
  ], {related:["platform","website","automation"]}),
  landing("fashion", ["lecostume"], [
    "fashion-store-website", "Websites for fashion and clothing stores",
    "Make fabrics, sizing and availability clear across collections, appointments and online orders.",
    "An outfit may look good but still fail the buying decision if sizes or turnaround are unclear. Put fit guidance near variants and spell out delivery, fitting or rental return steps at the decision point.",
    ["Collection pages, fit guides and size-aware stock", "Rental, pickup or delivery flows according to the operation", "Editorial photography with lightweight mobile variants"],
    "Can a catalogue start without checkout?", "Yes. A catalogue can let customers check collections and enquire about sizing or fittings first. Add checkout after stock and delivery procedures are established.",
  ], [
    "site-web-boutique-mode", "Création de site web pour boutique de mode",
    "Clarifiez les matières, les tailles et les disponibilités sur vos collections, rendez-vous et commandes en ligne.",
    "Une tenue peut plaire sans se vendre si la taille ou le délai restent inconnus. Placez le guide des tailles près des variantes et expliquez l’essayage, la livraison ou le retour au bon moment.",
    ["Collections, guides de coupe et disponibilité par taille", "Parcours de location, retrait ou livraison selon l’activité", "Photographies éditoriales déclinées en versions mobiles légères"],
    "Pouvons-nous lancer un catalogue sans commande en ligne ?", "Oui. Commencez avec les collections et les demandes d’essayage. Ajoutez la commande lorsque le stock et la livraison sont prêts.",
  ], {related:["ecommerce","design","booking"]}),
  landing("events", ["photodamour","lecostume"], [
    "event-agency-website", "Websites for event planning agencies",
    "Show prospects the events you produce and help them share enough detail for a useful proposal.",
    "A couple, company or venue has different requirements. Separate the offers, show comparable projects and collect date, venue, attendance and scope before scheduling a call.",
    ["Portfolio grouped by event type and services", "Project enquiry with date, venue and approximate guest count", "Supplier, availability and proposal handoff for coordinators"],
    "Can clients request a date before a venue is confirmed?", "Yes. Ask for an approximate date and area if that is all they know, and label the request as pending until coordinated.",
  ], [
    "site-web-agence-evenementielle", "Création de site web pour agence événementielle",
    "Présentez vos réalisations et recueillez les détails qui permettent de préparer une proposition utile.",
    "Un couple, une entreprise et un lieu ont des demandes différentes. Distinguez les offres, montrez des projets comparables et recueillez date, lieu, nombre de participants et périmètre.",
    ["Portfolio par type d’événement et de prestation", "Demande projet avec date, lieu et nombre approximatif d’invités", "Passation des disponibilités, prestataires et propositions"],
    "Le client peut-il demander une date avant de confirmer le lieu ?", "Oui. Demandez une date et une zone approximatives si nécessaire, puis indiquez clairement que la demande reste à confirmer.",
  ], {related:["website","booking","design"]}),
  landing("merchants", ["elitegear","mastertimepiece"], [
    "ecommerce-business-website", "Digital solutions for e-commerce businesses",
    "Connect product discovery, fulfilment and support so a growing store stays understandable to customers and staff.",
    "Start with the questions that cause abandoned orders: whether a product fits, what delivery costs, and who handles a return. As volume grows, bring stock and order status into one workflow.",
    ["Category and product structure matched to how people shop", "Stock, payment, delivery and return workflows", "Monitoring of checkout errors and operational handoff"],
    "Where should an existing store start?", "Review product accuracy and walk through real orders on a phone. Fix recurring friction before adding more plugins or channels.",
  ], [
    "solutions-entreprise-ecommerce", "Solutions digitales pour entreprises e-commerce",
    "Reliez choix produit, préparation et support pour garder une boutique en croissance simple à comprendre et à gérer.",
    "Commencez par les doutes qui bloquent la commande : compatibilité, coût de livraison et retour. Quand le volume augmente, réunissez stock et statut de commande dans un parcours cohérent.",
    ["Arborescence des catégories et fiches selon les usages d’achat", "Parcours stock, paiement, livraison et retour", "Suivi des erreurs de commande et passation opérationnelle"],
    "Par où commencer avec une boutique existante ?", "Vérifiez les fiches puis simulez de vraies commandes sur téléphone. Corrigez les difficultés récurrentes avant d’ajouter des modules.",
  ], {related:["ecommerce","automation","seo"]}),
  landing("startups", ["desirparent"], [
    "startup-digital-product", "Digital product development for startups",
    "Validate the main user journey, then build a first release with enough instrumentation to learn.",
    "Choose the audience and the behavior that shows the product is useful. A prototype can test comprehension; an MVP should prove the end-to-end outcome and capture the failures worth fixing.",
    ["Discovery and prototype for the riskiest assumptions", "MVP scope, backlog and measurable activation event", "Architecture and handoff sized for the first users"],
    "How do we decide what belongs in the MVP?", "Keep the pieces required to complete and observe one valuable journey. Prioritize additional roles, integrations and automation after that path works.",
  ], [
    "developpement-produit-startup", "Développement de produit digital pour startup",
    "Validez le parcours principal, puis livrez une première version que vous pourrez mesurer et améliorer.",
    "Choisissez le public et le comportement qui prouve l’utilité du produit. Le prototype teste la compréhension, le MVP permet de compléter le parcours et d’observer les difficultés.",
    ["Découverte et prototype des hypothèses les plus risquées", "Périmètre MVP, backlog et mesure d’activation", "Architecture et passation dimensionnées aux premiers utilisateurs"],
    "Comment définir le contenu du MVP ?", "Gardez ce qui permet de terminer et observer un parcours utile. Priorisez ensuite les rôles, intégrations et automatisations supplémentaires.",
  ], {related:["saas","design","mobile"]}),
  landing("smb", ["casaxa","photodamour"], [
    "small-business-website", "Websites and digital tools for small businesses",
    "Give customers a clear place to understand your offer and make enquiries, with a site your team can update.",
    "Start with the services people already ask for and explain the buying steps, documents and response expectations. Give the team ownership of the most frequently changed details.",
    ["Service pages with examples and clear contact alternatives", "Editable hours, prices or offer information where appropriate", "Lead routing, backup and practical training"],
    "What belongs in the first release?", "Start with the offers that matter most, proof customers can inspect and a reliable contact flow. Add operational workflows once the initial handoff works.",
  ], [
    "site-web-pme", "Création de site web et outils digitaux pour PME",
    "Expliquez votre offre et recueillez des demandes sur un site que votre équipe pourra mettre à jour.",
    "Commencez par les prestations les plus demandées et expliquez les étapes d’achat, les pièces nécessaires et le suivi. Donnez à l’équipe la main sur les informations qui changent souvent.",
    ["Pages de prestations avec exemples et plusieurs modes de contact", "Horaires, tarifs ou informations d’offre éditables selon les besoins", "Distribution des demandes, sauvegardes et formation pratique"],
    "Que doit contenir la première version ?", "Retenez les offres importantes, des preuves consultables et un contact fiable. Ajoutez les processus métier après validation de cette base.",
  ], {related:["website","maintenance","transformation"]}),
];
