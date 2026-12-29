import { site } from "./site.mjs";

const email = `<a href="mailto:${site.email}">${site.email}</a>`;
const phone = `<a href="tel:${site.phone}">${site.phoneDisplay}</a>`;

// Registration lines from site.legal; empty fields are left out.
function identification() {
  const { legal } = site;
  const lines = [
    legal.companyName || site.name,
    legal.legalForm && `Forme juridique : ${legal.legalForm}`,
    legal.capital && `Capital social : ${legal.capital}`,
    `Siège : ${legal.address || `${site.city}, Maroc`}`,
    legal.rc && `RC : ${legal.rc}`,
    legal.ice && `ICE : ${legal.ice}`,
    legal.if && `IF : ${legal.if}`,
    legal.patente && `Patente : ${legal.patente}`,
    `Email : ${email}`,
    `Téléphone : ${phone}`,
  ].filter(Boolean);
  return lines.join("<br />");
}

export const legalPages = [
  {
    path: "mentions-legales.html",
    eyebrow: "Mentions légales",
    title: "Mentions légales",
    description: "Informations légales du site PixelWaves Digital, studio digital basé à Casablanca.",
    sections: [
      {
        heading: "Éditeur du site",
        body: [`Le présent site présente les services de ${site.name}, studio digital basé à ${site.city}, Maroc.`, identification()],
      },
      {
        heading: "Directeur de la publication",
        body: [`${site.legal.publicationDirector}, fondateur de ${site.name}.`],
      },
      {
        heading: "Hébergement",
        body: [
          'Vercel Inc.<br />440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br /><a href="https://vercel.com" rel="noopener">vercel.com</a>',
        ],
      },
      {
        heading: "Responsabilité",
        body: [
          `${site.name} s'efforce d'assurer l'exactitude et la mise à jour des informations publiées sur ce site. Malgré ce soin, certaines informations peuvent évoluer ou comporter des inexactitudes involontaires.`,
        ],
      },
      {
        heading: "Propriété intellectuelle",
        body: [
          "L'ensemble des contenus présents sur ce site, y compris textes, interfaces, éléments visuels, maquettes et direction artistique, est protégé et ne peut être reproduit sans autorisation préalable. Les captures des projets présentés proviennent des sites publics de nos clients, appartiennent à leurs propriétaires respectifs et sont affichées à titre de références.",
        ],
      },
      {
        heading: "Contact",
        body: [`Pour toute demande commerciale, technique ou légale, vous pouvez écrire à ${email}.`],
      },
    ],
  },
  {
    path: "confidentialite.html",
    eyebrow: "Confidentialité",
    title: "Politique de confidentialité",
    description: "Politique de confidentialité du site PixelWaves Digital.",
    sections: [
      {
        heading: "Responsable du traitement",
        body: [
          `${site.name}, ${site.city}, Maroc — ${email}. Les données sont traitées conformément à la loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel.`,
        ],
      },
      {
        heading: "Données collectées",
        body: [
          "Le formulaire prépare dans votre navigateur un brouillon avec votre nom, votre adresse email, le type de projet et votre message. Le téléphone, le délai et le budget sont facultatifs.",
          "Le configurateur de projet (page « Demander un devis ») et la demande d’audit gratuit préparent eux aussi le message dans votre navigateur : type de projet, fonctionnalités, délai, budget indicatif si vous le choisissez, nom, entreprise, adresse du site, moyen de contact et commentaires. Rien n’est enregistré sur notre serveur.",
        ],
      },
      {
        heading: "Finalité et destinataires",
        body: [
          `Lorsque vous ouvrez WhatsApp, vos informations sont transmises à WhatsApp pour préremplir la conversation. ${site.name} reçoit votre brief lorsque vous envoyez le message dans WhatsApp. Nous utilisons ces informations pour répondre à votre demande et préparer une proposition.`,
          "Sur la page d’audit, si vous lancez la mesure automatique, l’adresse publique du site à analyser est envoyée directement depuis votre navigateur à Google PageSpeed Insights. Aucune autre donnée du formulaire n’est transmise à Google. Les scores affichés proviennent de Google ; notre analyse manuelle vient ensuite.",
        ],
      },
      {
        heading: "Mesure d'audience",
        body: [
          "Nous utilisons Umami Cloud pour mesurer l’audience sans cookies. Les statistiques portent sur les pages consultées, la provenance du trafic, les interactions avec les projets et les liens de contact, ainsi que les performances de chargement. Umami enregistre l’ouverture de WhatsApp depuis le brief, les étapes franchies dans le configurateur et la demande d’audit, ainsi que le contexte de la page, la langue, le type d’appareil et la campagne (paramètres UTM). Les champs du formulaire, l’adresse du site analysé, vos coordonnées et le texte du brouillon ne sont pas transmis à Umami.",
        ],
      },
      {
        heading: "Conservation",
        body: ["Les demandes sont conservées le temps nécessaire au suivi commercial, puis supprimées au plus tard trois ans après le dernier échange."],
      },
      {
        heading: "Vos droits",
        body: [
          `Vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données. Pour l'exercer, écrivez à ${email}. Vous pouvez également saisir la CNDP (<a href="https://www.cndp.ma" rel="noopener">cndp.ma</a>).`,
        ],
      },
    ],
  },
];
