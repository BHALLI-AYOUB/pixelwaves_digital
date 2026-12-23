// Heading/paragraph pairs are rendered as HTML with a linked table of contents.
const searchGuide = ["Google Search Central", "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"];
const vitals = ["web.dev · Web Vitals", "https://web.dev/articles/vitals"];
const forms = ["W3C WAI · Forms Tutorial", "https://www.w3.org/WAI/tutorials/forms/"];
const redirects = ["Google Search Central · Redirects", "https://developers.google.com/search/docs/crawling-indexing/301-redirects"];
const appReview = ["Apple · App Review Guidelines", "https://developer.apple.com/app-store/review/guidelines/"];
const flutter = ["Flutter · Performance", "https://docs.flutter.dev/perf"];

export const categories = {
  planning: { en: "Planning", fr: "Cadrage" },
  commerce: { en: "E-commerce", fr: "E-commerce" },
  product: { en: "Digital products", fr: "Produits digitaux" },
  growth: { en: "SEO & performance", fr: "SEO et performance" },
};

function article(id, category, service, project, sources, fr, en) {
  const copy = ([slug, title, description, sections]) => ({ slug, title, description, sections });
  return { id, category, service, project, sources, published: "2026-12-23", fr: copy(fr), en: copy(en) };
}

export const articles = [
  article("pricing", "planning", "website", "ffastcar", [
    ["DinaWeb · Tarifs publics", "https://dinaweb.ma/creation-site-web-casablanca/"],
    ["AN-Webstudio · Tarifs publics", "https://anwebstudio.com/fr/tarifs/"],
    ["WeStratèges · Tarifs publics", "https://www.westrateges.com/tarifs"],
  ], [
    "prix-creation-site-web-maroc-2027", "Combien coûte la création d’un site web au Maroc en 2027 ?",
    "Comparez les devis de site web au Maroc pour 2027 avec des prix publics vérifiés, une méthode de comparaison et les coûts à prévoir après la mise en ligne.",
    [
      ["Trois prix publics pour cadrer la discussion", "En décembre 2026, DinaWeb affichait un site vitrine à partir de 2 500 DH et un e-commerce à partir de 4 500 DH. WeStratèges annonçait respectivement 2 900 DH et 3 900 DH HT. AN-Webstudio affichait 10 500 DH HT pour une boutique allant jusqu’à 50 produits. Ces offres ont des périmètres différents. Elles donnent des points de comparaison avant 2027, avec des conditions à reconfirmer au moment du devis."],
      ["Comparez le périmètre avant le total", "Envoyez le même brief à chaque interlocuteur. Indiquez le nombre de pages et de langues, les contenus à produire, le volume de produits et le niveau d’intégration. Un site de location comme AB Fast Car ajoute un simulateur de budget et un parcours de devis. Ces fonctionnalités demandent des règles métier et des tests que la simple présentation de la flotte ne nécessite pas."],
      ["Budgétez la première année en deux lignes", "Séparez les coûts de création et les frais récurrents. Faites préciser le domaine, l’hébergement, les licences, la maintenance, la formation et les modalités de transfert des accès. Fixez les critères de recette par écrit. Par exemple, une demande faite en français sur téléphone doit transmettre les informations attendues et afficher une confirmation cohérente. Ajoutez les taxes selon le devis et gardez une réserve pour les contenus ou intégrations que vous n’avez pas encore cadrés."],
    ],
  ], [
    "website-cost-morocco-2027", "How much does a website cost in Morocco in 2027?",
    "Use verified public starting prices and a practical scope comparison to budget for a Moroccan website project in 2027.",
    [
      ["Use published prices as reference points", "In December 2026, DinaWeb listed a brochure site starting at MAD 2,500 and an online store at MAD 4,500. WeStratèges showed MAD 2,900 and MAD 3,900 before tax respectively. AN-Webstudio listed an e-commerce package for up to 50 products from MAD 10,500 before tax. These are advertised examples with different scopes. Confirm their terms when requesting a quote in 2027."],
      ["Normalize the quotes", "Send every vendor the same list of page types, languages, product volume, content responsibilities and integrations. A rental site like AB Fast Car has a budget calculator and quote enquiry flow. That involves business rules and testing beyond a static fleet page. Ask each supplier to identify what happens if an integration or migration turns out to need extra work."],
      ["Budget for the handover", "Separate the build from hosting, domain renewals, maintenance and licences. Ask who owns the accounts and whether training is included. Write acceptance examples, such as a French mobile enquiry arriving with all the required rental information. Review the quote with your finance team, compare whether taxes are included and allow for data or content work you have yet to define."],
    ],
  ]),
  article("agency", "planning", "design", "elitegear", [searchGuide, forms], [
    "choisir-agence-web-casablanca", "Comment choisir une agence web à Casablanca ?",
    "Une méthode pour comparer des agences web à Casablanca, examiner leurs réalisations et sécuriser la passation de votre site.",
    [
      ["Définissez une tâche à faire tester", "Écrivez le parcours le plus important pour votre activité. Exemple : un acheteur compare deux ordinateurs, comprend les différences et trouve l’étape de commande sur téléphone. Parcourez un projet livré par chaque agence et demandez quels choix ont facilité la tâche. Le catalogue EliteGear et ses fiches techniques permettent de discuter de ces décisions concrètement."],
      ["Faites expliquer la méthode de travail", "Demandez qui fait les maquettes, qui intègre et qui valide les contenus. Un devis utile précise les livrables, le nombre de cycles de retour, les dépendances à votre équipe et les tests prévus. Pour un site multilingue, faites préciser qui prépare les versions traduites et comment les liens vers la version équivalente seront testés."],
      ["Vérifiez vos accès avant le lancement", "Listez le domaine, l’hébergement, le dépôt de code, les comptes de mesure et les accès au contenu. Décidez à qui ils appartiennent et qui reçoit les alertes après la mise en ligne. Prévoyez une passation avec une opération réelle, par exemple modifier un horaire, publier une fiche et restaurer la version précédente."],
    ],
  ], [
    "choose-web-agency-casablanca", "How to choose a web agency in Casablanca",
    "Compare Casablanca web agencies by testing their past work, asking about delivery responsibilities and planning a practical handover.",
    [
      ["Test a task in the portfolio", "Write down your most important customer task. For example, compare two gaming computers, understand the difference and find the ordering step on a phone. Try a real site each agency delivered and ask what it did to support that task. EliteGear’s catalogue and specification pages are a useful starting point for this conversation."],
      ["Ask how decisions reach production", "Identify who designs screens, implements them and approves the copy. Look for deliverables, revision rounds, access dependencies and acceptance checks in the quote. If you need French and English, assign translation responsibilities and require a language switch that reaches the matching page when one exists."],
      ["Plan how your team takes ownership", "Write down the domain, hosting, code, analytics and content accounts. Decide who owns each one, who receives alerts and what maintenance covers. During handover, give a staff member a real change to make, such as updating a store’s hours and returning to the previous version if something goes wrong."],
    ],
  ]),
  article("store", "commerce", "ecommerce", "elitegear", [forms, searchGuide], [
    "creer-boutique-ecommerce-maroc", "Comment créer une boutique e-commerce au Maroc ?",
    "Préparez le catalogue, le paiement, la livraison et les retours d’une boutique en ligne au Maroc avant de lancer vos premières commandes.",
    [
      ["Préparez un catalogue que les clients comprennent", "Choisissez une famille de produits et renseignez les variantes, dimensions, stock, photos et règles de compatibilité. Chez EliteGear, les caractéristiques sont essentielles au choix d’un ordinateur. Pour une boutique de vêtements, placez plutôt le guide des tailles et les informations de coupe près de la sélection."],
      ["Simulez la commande avec l’équipe qui livre", "Définissez zones, frais, méthodes de paiement et procédure en cas de rupture. Testez une commande qui réussit et une qui échoue, puis vérifiez le statut côté client et côté équipe. Demandez à chaque prestataire de paiement ou livraison de confirmer ses conditions, les délais et la procédure de remboursement avant d’annoncer un engagement sur le site."],
      ["Préparez les exceptions avant d’acheter du trafic", "Qui valide une commande incomplète ? Où un client trouve-t-il sa confirmation ? Comment l’équipe corrige-t-elle un stock ? Confiez le parcours complet à une personne extérieure sur téléphone. Corrigez les blocages importants, puis mesurez les commandes réussies et les contacts utiles plutôt que le nombre de visites seul."],
    ],
  ], [
    "start-online-store-morocco", "How to launch an online store in Morocco",
    "Plan product information, payments, delivery and returns before accepting your first online orders in Morocco.",
    [
      ["Plan the information people need to buy", "Start with one product family and document its variants, stock, dimensions, photos and compatibility. EliteGear illustrates why technical specs belong close to the purchase decision. In fashion, size and fit often require that same position. Decide who will correct inaccurate listings as new products arrive."],
      ["Walk through fulfilment on a phone", "Agree on delivery areas, costs, payment methods and what happens when stock is missing. Test a successful order, a failed payment and a refund in the available test environments. Confirm provider terms with your payment and delivery partners before posting a promise customers will rely on."],
      ["Get a workflow for the difficult orders", "Define who follows up on an incomplete order, where the customer sees confirmation and how staff correct stock. Ask someone outside the team to buy a sample product. Fix the friction you observe, then measure completed orders and useful enquiries alongside traffic."],
    ],
  ]),
  article("social", "growth", "website", "photodamour", [searchGuide], [
    "site-web-ou-instagram-entreprise", "Site web ou Instagram : quelle stratégie pour votre entreprise ?",
    "Répartissez découverte, information et prise de contact entre Instagram et un site web en fonction du parcours client.",
    [
      ["Attribuez un rôle à chaque canal", "Instagram peut montrer l’actualité d’un atelier ou l’ambiance d’un événement. Le site doit répondre aux questions qui reviennent : services, zone couverte, prix de départ lorsqu’ils sont fiables et étapes d’une demande. Chez Photo d’Amour, les pages de prestations organisent des informations qu’un prospect peut vouloir retrouver après la découverte d’une photo."],
      ["Reliez une publication à une page pertinente", "Pour un reportage de mariage, pointez vers la prestation correspondante plutôt que de renvoyer tout le monde à l’accueil. Ajoutez une campagne UTM cohérente au lien. Laissez ensuite le visiteur choisir entre consulter des exemples et contacter l’équipe. Gardez un lien de retour vers le compte social pour les visiteurs qui veulent suivre vos nouvelles réalisations."],
      ["Comparez les demandes, pas seulement les réactions", "Relevez la provenance des visites et le nombre de demandes effectivement reçues. Une publication peut générer des conversations sans clic et une page peut recevoir des visiteurs peu qualifiés. Posez aussi la question « comment nous avez-vous connus ? » pendant l’échange commercial pour compléter la mesure en ligne."],
    ],
  ], [
    "website-or-instagram-business", "Website or Instagram: which strategy fits your business?",
    "Give your website and Instagram account distinct roles in discovery, research and enquiries, then measure the handoff.",
    [
      ["Design the journey across both channels", "Use Instagram when recent work is the story. Use the website for information customers need to find again, such as locations, service options or how to get a quote. Photo d’Amour’s service pages show how durable information can sit alongside a visual portfolio."],
      ["Link to the next useful answer", "A wedding shoot should point to the related service page rather than treating the homepage as a universal destination. Use consistent campaign parameters, then give visitors examples and a clear choice to enquire. Keep a route back to social for people who want to follow new work."],
      ["Review enquiries with their context", "Count received leads by channel and ask about discovery during sales conversations. People often see a post and search for the business later. Comparing those answers with web attribution gives a better view than using reactions or last-click traffic alone."],
    ],
  ]),
  article("professional", "planning", "website", "lecostume", [searchGuide, forms], [
    "pourquoi-site-web-professionnel", "Pourquoi votre entreprise a besoin d’un site web professionnel",
    "Découvrez les usages concrets d’un site professionnel, de la validation d’une offre au contact, et définissez une première version réaliste.",
    [
      ["Répondez aux questions avant le premier appel", "Indiquez ce que vous vendez, pour qui et comment se passe une demande. Une boutique de location comme Le Costume peut présenter ses collections et les étapes d’essayage au même endroit. Le visiteur gagne du temps et l’équipe reçoit une question plus précise sur l’article ou la date."],
      ["Donnez des preuves que le lecteur peut examiner", "Utilisez des photos représentatives, une description du travail et des coordonnées cohérentes. Publiez une réalisation avec son contexte et son lien lorsque vous y êtes autorisé. Si un tarif dépend du projet, expliquez ce qui le fait varier et quelles informations préparer avant le devis."],
      ["Choisissez ce que vous allez maintenir", "Commencez par quelques pages utiles et attribuez à une personne la mise à jour des prestations, horaires et exemples. Testez le formulaire et les liens sur téléphone. Préparez un contrôle mensuel des pages et gardez les accès au domaine et à l’hébergement dans un endroit partagé et protégé."],
    ],
  ], [
    "why-business-needs-professional-website", "Why your business needs a professional website",
    "Decide what a professional website should do for customers and how to scope a first release your team can maintain.",
    [
      ["Answer questions before the first conversation", "Show what you sell, whom you serve and how a request works. A rental shop like Le Costume can put collections and the fitting process in one place. Prospects get context for their first enquiry and staff spend less time repeating the basics."],
      ["Make evidence easy to inspect", "Use representative images, explain the work and give consistent contact details. Publish project references with permission. If pricing depends on the request, explain the decisions that drive it and what customers can prepare before asking for a quote."],
      ["Build what you can keep accurate", "A few maintained pages are a practical starting point. Give someone ownership of hours, service changes and examples. Test the contact path from a phone, schedule a repeat check, and make sure more than one authorized person can recover critical domain and hosting access."],
    ],
  ]),
  article("mobile", "product", "mobile", null, [appReview, flutter], [
    "developper-application-mobile-maroc", "Comment développer une application mobile au Maroc ?",
    "Cadrez le besoin, testez un prototype et préparez la publication iOS et Android d’une application mobile au Maroc.",
    [
      ["Choisissez un usage récurrent à valider", "Écrivez le service attendu dans les mots du client, puis décrivez l’action qui le prouve. Pour un projet de lavage à domicile comme Wash Up, une question de cadrage est de savoir comment décrire une intervention et recevoir la suite du parcours. Cette décision influence à la fois les écrans et la façon dont l’équipe organise le service."],
      ["Testez le parcours avant de développer", "Faites essayer un prototype à de futurs utilisateurs sur leur téléphone. Si une application est pertinente, comparez une base Flutter partagée et le développement natif selon les fonctions du téléphone, les compétences de l’équipe et les intégrations. Listez aussi les états hors connexion, les erreurs et les demandes de permission qui doivent être testés sur appareil."],
      ["Attribuez les responsabilités de publication", "Prévoyez des comptes éditeur au nom de l’organisation, des captures et descriptions exactes, un contact support et une procédure de mise à jour. Consultez les règles des stores applicables à votre projet. Lancez une diffusion de test, repérez les blocages, puis décidez quelles mesures d’activation montrent que la première version est utile."],
    ],
  ], [
    "develop-mobile-app-morocco", "How to develop a mobile app in Morocco",
    "Scope a mobile app for Morocco, test the core journey, and prepare a responsible iOS and Android release.",
    [
      ["Choose a repeated problem to test", "Describe the task in the customer’s words and name the action that shows it is complete. For an at-home car washing project such as Wash Up, a useful design question is how the customer describes the service they need and finds out what happens next. That shapes the interface and the work behind it."],
      ["Prototype before committing to a platform", "Test a clickable flow with likely users on their phones. Compare a shared Flutter codebase with native development based on required device features, team skills and integrations. Decide what the app should do with weak connectivity, insufficient permissions and delayed backend responses before testing on real devices."],
      ["Assign publication and support ownership", "Plan organizational developer accounts, accurate store materials and a support and update process. Check the review requirements that apply to the app, run a test release and use evidence from the key activation task to prioritize fixes before a broader launch."],
    ],
  ]),
  article("restaurant", "product", "booking", null, [forms], [
    "digitaliser-reservations-restaurant", "Comment digitaliser les réservations de votre restaurant ?",
    "Définissez la capacité, les confirmations et les exceptions avant de lancer la réservation en ligne de votre restaurant.",
    [
      ["Partagez la capacité par service", "Cartographiez le nombre de tables, les tailles de groupe et la durée habituelle d’occupation. Décidez quelles tables accepter en ligne et quelle marge garder pour le téléphone et les clients de passage. Posez la règle des grands groupes et des jours spéciaux avec la personne qui organise réellement la salle."],
      ["Clarifiez la différence entre demande et confirmation", "Demandez le minimum : date, heure, nombre de personnes et moyen de contact. Indiquez si le créneau est confirmé immédiatement ou si l’équipe doit le valider. Dans le message de confirmation, rendez visibles l’adresse, l’heure et le moyen de modifier ou d’annuler la réservation."],
      ["Testez pendant un vrai service", "Faites une réservation de test, déplacez-la puis ajoutez une réservation téléphonique. Vérifiez que chaque collaborateur voit le même état et sait quoi faire si l’écran n’est plus accessible. Après le lancement, comparez les demandes confirmées, les annulations et les doublons par service pour adapter le dispositif."],
    ],
  ], [
    "digitize-restaurant-reservations", "How to digitize restaurant reservations",
    "Set table capacity and confirmation rules around the way your restaurant already works, then test service-day exceptions.",
    [
      ["Map capacity with the people who run the floor", "Record table sizes, usual meal durations and turnover per service. Decide how much availability to reserve for walk-ins and phone calls, and make a separate rule for large parties and special dates. Use a simple pilot before automating your full inventory."],
      ["Tell guests what status they have", "Ask for the date, time, party size and contact route. Say explicitly whether the booking is confirmed or awaiting a staff decision. Confirmation should carry the address, time and instructions for changes and cancellation so staff do not have to repeat them one at a time."],
      ["Run a rehearsal during service", "Create a sample booking, reschedule it and add a phone request. Check both views of the calendar and agree on what to do if the system is unavailable. After launch, compare bookings, cancellations and duplicates per service before expanding online availability."],
    ],
  ]),
  article("google-seo", "growth", "seo", null, [
    searchGuide, redirects, ["Google · Search Console verification", "https://support.google.com/webmasters/answer/9008080"],
  ], [
    "ameliorer-referencement-google-site-web", "Comment améliorer le référencement Google de votre site web ?",
    "Priorisez les problèmes d’indexation, les contenus qui répondent aux intentions de recherche et la mesure des résultats dans Search Console.",
    [
      ["Vérifiez les pages que Google peut lire", "Inspectez dans Search Console quelques pages qui doivent attirer des clients. Vérifiez qu’elles répondent en HTTP 200, que leurs canoniques pointent au bon endroit et qu’elles restent accessibles par des liens internes. Le sitemap doit lister ces URL préférées. Si vous changez une adresse, dirigez l’ancienne vers la page correspondante."],
      ["Faites correspondre la page à la question", "Une recherche de prestataire n’a pas le même objectif qu’une demande de définition. Pour « création site web Casablanca », expliquez l’offre, le déroulement et montrez des projets comparables. Pour une question de prix, détaillez le périmètre, les coûts récurrents et la façon de comparer des devis. Reliez les pages lorsque le lien aide le lecteur à avancer."],
      ["Suivez les requêtes et demandes dans le temps", "Examinez les impressions, clics et principales pages dans Search Console. Croisez ces observations avec les demandes reçues, qui répondent à un autre objectif. Comparez des périodes cohérentes et annotez les changements pour éviter d’attribuer une variation de trafic à une seule modification."],
    ],
  ], [
    "improve-google-seo-website", "How to improve your website’s Google SEO",
    "Check indexability, map pages to search intent and build a repeatable Search Console review for your website.",
    [
      ["Verify that the right pages can be indexed", "Start with the pages most likely to attract the customers you serve. Confirm that they return HTTP 200, use the intended canonical and can be reached through internal links. Submit those preferred URLs in your sitemap. Redirect an old URL to its successor when a migration moves a page."],
      ["Answer the intent behind the query", "A service search needs scope, evidence and a next step. A question about cost needs a way to compare scope and recurring commitments. Make each page useful on its own and connect content when the next link gives the reader a practical answer."],
      ["Review search and business outcomes together", "Track impressions, search clicks and entry pages in Search Console, and separately measure leads or completed orders. Compare similar date ranges and note releases, seasonal changes and campaign launches. That helps you decide which pages deserve another round of work."],
    ],
  ]),
  article("mistakes", "planning", "redesign", "makan", [forms, redirects], [
    "erreurs-creation-site-internet", "Les erreurs à éviter lors de la création d’un site internet",
    "Repérez les erreurs de cadrage, de migration et de validation qui coûtent du temps à la mise en ligne d’un site.",
    [
      ["Dessiner avant de définir la tâche principale", "Une maquette peut être élégante avec un parcours confus. Listez les tâches de votre public et définissez la plus importante. Pour un site automobile tel que Makan, l’inventaire, les fiches véhicules et le contact doivent former un parcours cohérent. Testez ce parcours dès la première maquette."],
      ["Oublier les anciennes adresses et la gestion courante", "Avant une refonte, exportez les pages et repérez les liens importants. Décidez où rediriger les anciennes URL. Préparez aussi les contenus et identifiez les personnes qui vont les maintenir. Un véhicule vendu, un horaire modifié ou une photo remplacée ne devraient pas nécessiter une refonte."],
      ["Valider le seul scénario idéal", "Testez sur réseau mobile et au clavier. Simulez un formulaire incomplet, une erreur temporaire et un contenu très long dans chaque langue. Contrôlez le véritable destinataire d’un message de test, la page introuvable et les sauvegardes. Une liste de recette courte et partagée évite que chacun suppose que l’autre a vérifié."],
    ],
  ], [
    "website-development-mistakes", "Website development mistakes to avoid",
    "Avoid common scoping, migration and acceptance-testing mistakes before launching a business website.",
    [
      ["Define the top task before drawing screens", "A polished layout can still hide the next action. List what visitors need and choose the priority task. On an automotive project such as Makan, inventory, vehicle details and contact should form a coherent path. Check that path before implementing visual detail."],
      ["Plan migration and routine maintenance together", "Inventory old pages, inbound links and the destination for each move before launch. Assign ownership of content changes. Staff need a straightforward way to mark a car as sold, correct opening hours or replace a photo after the project team moves on."],
      ["Test more than the happy path", "Use a phone, a keyboard and constrained networking. Try an invalid form, a temporary error and long text in both languages. Verify where the test enquiry arrives, confirm the 404 experience and check access to backups. Track these results in a shared launch checklist."],
    ],
  ]),
  article("speed", "growth", "seo", "elitegear", [
    vitals, ["web.dev · Optimize LCP", "https://web.dev/articles/optimize-lcp"], forms,
  ], [
    "accelerer-site-web-conversions", "Comment accélérer un site web et améliorer ses conversions",
    "Mesurez les Core Web Vitals, réduisez les téléchargements inutiles et vérifiez les effets sur les demandes réellement reçues.",
    [
      ["Mesurez la page dans des conditions reproductibles", "Utilisez Lighthouse sur un profil mobile et notez la page, l’appareil simulé et les conditions du test. Complétez avec des données de visites réelles lorsque vous en avez. LCP renseigne sur l’affichage du contenu principal, INP sur la réactivité et CLS sur la stabilité visuelle. Un audit local vous aide à isoler une cause, tandis que la mesure terrain reflète la diversité des visiteurs."],
      ["Optimisez le contenu qui bloque la décision", "Si la grande image crée le retard, chargez-la dès le début et utilisez une taille adaptée. Réservez l’espace des visuels pour éviter de déplacer les boutons. Les captures d’un catalogue comme EliteGear peuvent être proposées en plusieurs tailles, et les images hors écran peuvent attendre. Sur un formulaire, gardez également un état d’envoi visible et actionnable au clavier."],
      ["Mesurez le parcours complet", "Comparez avant et après avec la même page, puis observez la part des utilisateurs qui arrivent jusqu’à une demande réussie. Une amélioration technique peut coïncider avec une campagne ou une saison différente. Segmentez appareil et provenance, puis combinez la mesure avec des tests d’usage avant d’attribuer un changement de conversion à la vitesse."],
    ],
  ], [
    "speed-up-website-conversions", "How to speed up a website and improve conversions",
    "Measure Core Web Vitals, remove avoidable loading work and test what changes in the enquiry journey.",
    [
      ["Measure under repeatable conditions", "Run Lighthouse with the same mobile profile and page state before and after changes. Use real-user data when available to check the variety of devices and connections. LCP measures main content loading, INP interaction responsiveness and CLS visual stability. Use the lab trace to find a cause and the field data to check reach."],
      ["Prioritize assets near the decision", "If the hero image is late, make it discoverable in the initial HTML and serve appropriate sizes. Give images dimensions so the interface does not shift. Portfolio screenshots can be responsive and lazy when below the fold. Check that a form on a slow device visibly acknowledges the submission and remains understandable by keyboard."],
      ["Measure conversions with context", "Test the complete path from entry page to successful enquiry. Compare like-for-like periods and break results down by device and acquisition source. A campaign or seasonal change can alter demand alongside a faster page, so look at user tests and successful outcomes together before drawing a conclusion."],
    ],
  ]),
];

export function articlePaths(article) {
  return {
    en: `/blog/${article.en.slug}/`,
    fr: `/fr/blog/${article.fr.slug}/`,
  };
}
