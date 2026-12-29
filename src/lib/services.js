// Contenu des pages dédiées à chaque service (une URL = une intention de
// recherche). N'y mettre que des faits vrais et vérifiables.
// Aides : vérifiées en décembre 2026 sur anah.gouv.fr (guide des aides,
// septembre 2026) et service-public.gouv.fr (F35083). À relire à chaque
// changement de règles. Urbanisme : service-public.gouv.fr F36779, F37924, F36767.
const DEVIS = {
  q: 'Le devis est-il payant ?',
  a: 'Non. La visite et le devis sont gratuits et sans engagement, autour de Cholet comme de Plabennec. Appelez le 06 82 31 24 59.',
};

export const SERVICE_PAGES = [
  {
    path: '/isolation-thermique-exterieure',
    photo: 'isolation-exterieure',
    photoAlt: "Artisan qui pose des panneaux isolants sur le mur d'une maison",
    name: 'Isolation thermique par l’extérieur (ITE)',
    title: 'Isolation extérieure à Cholet et Plabennec | Global Réno RGE',
    description:
      "Isolation thermique par l'extérieur (ITE) par une entreprise certifiée RGE, à Cholet (49) et Plabennec (29). Étapes, aides et démarches. Devis gratuit.",
    h1: 'Isolation thermique par l’extérieur à Cholet et Plabennec',
    intro:
      "L'isolation thermique par l'extérieur consiste à envelopper les murs de la maison d'un isolant, protégé par un enduit ou un bardage. Elle réduit les pertes de chaleur sans toucher aux pièces de vie. Global Réno, entreprise certifiée RGE, la réalise autour de Cholet et de Plabennec.",
    sections: [
      {
        h2: 'Pourquoi isoler par l’extérieur ?',
        list: [
          'Les ponts thermiques sont fortement réduits, car l’isolant passe devant les planchers et les murs de refend.',
          'Vous gardez toute la surface intérieure et vous pouvez rester chez vous pendant le chantier.',
          'La façade est refaite en même temps : c’est le bon moment si un ravalement est déjà prévu.',
        ],
      },
      {
        h2: 'Quelles aides pour l’isolation extérieure ?',
        text: "Les règles ont changé : l'isolation des murs réalisée seule n'est plus financée par MaPrimeRénov' « par geste ». Voici ce qui reste possible, sous conditions.",
        list: [
          'Les primes CEE, versées par les fournisseurs d’énergie : elles se demandent avant de signer le devis.',
          "MaPrimeRénov' rénovation d'ampleur, si le projet comprend au moins deux gestes d'isolation et fait gagner au moins deux classes énergétiques à un logement classé E, F ou G.",
          'L’éco-prêt à taux zéro.',
          'La TVA à 5,5 % pour un logement achevé depuis plus de deux ans.',
        ],
        link: { href: 'https://france-renov.gouv.fr', label: 'Vérifier vos droits sur France Rénov’' },
      },
      {
        h2: 'Faut-il une autorisation de la mairie ?',
        text: "En général, oui. L'isolation par l'extérieur modifie l'aspect de la maison : une déclaration préalable de travaux est à déposer en mairie. Le délai de réponse est d'un mois une fois le dossier complet, et de deux mois en secteur protégé.",
      },
    ],
    faq: [
      {
        q: "MaPrimeRénov' finance-t-elle encore l'isolation des murs par l'extérieur ?",
        a: "Pas si vous isolez seulement les murs. Elle reste finançable dans une rénovation d'ampleur, avec au moins deux gestes d'isolation et un gain d'au moins deux classes énergétiques.",
      },
      {
        q: 'Peut-on isoler toutes les maisons par l’extérieur ?',
        a: 'Non. Sur un bâti ancien en pierre ou un mur humide, l’isolation extérieure n’est pas toujours adaptée. La visite permet de vérifier l’état des murs avant de proposer une solution.',
      },
      DEVIS,
    ],
  },
  {
    path: '/ravalement-facade',
    photo: 'ravalement-facade',
    photoAlt: "Artisan qui applique un enduit sur une façade",
    name: 'Ravalement et enduit de façade',
    title: 'Ravalement de façade à Cholet et Plabennec | Global Réno',
    description:
      'Ravalement et enduit de façade à Cholet (49) et Plabennec (29) : nettoyage, traitement, réparation, enduit et peinture. Diagnostic sur place et devis gratuit.',
    h1: 'Ravalement de façade à Cholet et Plabennec',
    intro:
      'Façade noircie, fissurée ou enduit qui se décolle : un ravalement protège les murs de la pluie et redonne un aspect propre à la maison. Global Réno nettoie, traite, répare et enduit les façades autour de Cholet et de Plabennec, pour les particuliers et les professionnels.',
    sections: [
      {
        h2: 'Quand faut-il ravaler sa façade ?',
        list: [
          'Des traces noires ou vertes (pollution, mousses, lichens) reviennent après la pluie.',
          'Des fissures apparaissent ou s’élargissent.',
          'L’enduit sonne creux, cloque ou se décolle.',
          'La peinture farine : elle laisse une poudre blanche sur la main.',
        ],
      },
      {
        h2: 'Les étapes d’un ravalement',
        list: [
          'Diagnostic du support : type de mur, humidité, fissures.',
          'Nettoyage et traitement contre les mousses.',
          'Réparation des fissures et des parties d’enduit abîmées.',
          'Application de l’enduit ou de la peinture de façade.',
        ],
      },
      {
        h2: 'Faut-il une déclaration de travaux ?',
        text: 'Oui si la couleur ou les matériaux changent. Si vous refaites la façade à l’identique, aucune formalité n’est demandée en général, sauf en secteur protégé ou si la commune a décidé de soumettre les ravalements à autorisation. À Cholet, le centre-ville et une partie du Puy-Saint-Bonnet sont classés site patrimonial remarquable : l’architecte des Bâtiments de France y donne son avis sur les travaux de façade. À Plabennec, la ville a publié un guide de coloration pour les façades du centre-ville et demande une déclaration préalable.',
        link: { href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F36779', label: 'Voir les règles sur service-public.gouv.fr' },
      },
    ],
    faq: [
      {
        q: 'Faut-il profiter du ravalement pour isoler ?',
        a: 'C’est à étudier. L’échafaudage et l’enduit sont déjà nécessaires, donc faire les deux en même temps évite un second chantier. Nous pouvons chiffrer les deux options.',
      },
      {
        q: 'Quelle TVA pour un ravalement de façade ?',
        a: 'La TVA est en général de 10 % pour un logement achevé depuis plus de deux ans. Elle passe à 5,5 % pour les travaux d’isolation thermique.',
      },
      DEVIS,
    ],
  },
  {
    path: '/couverture-toiture',
    photo: 'couverture-toiture',
    photoAlt: "Couvreur qui remplace des ardoises sur un toit",
    name: 'Couverture et toiture',
    title: 'Toiture à Cholet et Plabennec : réparation | Global Réno',
    description:
      'Réparation de toiture, fuites, démoussage et entretien de couverture à Cholet (49) et Plabennec (29). Visite sur place et devis gratuit avec Global Réno.',
    h1: 'Réparation et entretien de toiture à Cholet et Plabennec',
    intro:
      'Une petite fuite peut abîmer la charpente et l’isolation sans que vous la voyiez. Global Réno recherche l’origine des infiltrations, remplace les éléments abîmés, démousse et entretient les toitures autour de Cholet et de Plabennec.',
    sections: [
      {
        h2: 'Les signes à surveiller',
        list: [
          'Une tache d’humidité au plafond ou dans les combles.',
          'Des éléments de couverture cassés, déplacés ou tombés après un coup de vent.',
          'De la mousse épaisse, qui retient l’eau.',
          'Des gouttières qui débordent.',
        ],
      },
      {
        h2: 'Nos travaux de toiture',
        list: [
          'Réparation de fuites et d’infiltrations.',
          'Remplacement de tuiles.',
          'Nettoyage et démoussage.',
          'Entretien et rénovation de la couverture.',
        ],
      },
      {
        h2: 'Que faire en cas de fuite ?',
        text: 'Placez un récipient sous la fuite, coupez l’électricité dans la zone touchée et prenez des photos. Prévenez votre assurance rapidement si la fuite vient d’une tempête. Ne montez pas sur le toit : appelez-nous au 06 82 31 24 59.',
      },
    ],
    faq: [
      {
        q: 'Faut-il une autorisation pour refaire sa toiture ?',
        a: 'Une déclaration préalable est nécessaire si les travaux changent l’aspect extérieur, par exemple la couleur ou le type de couverture. Vérifiez aussi les règles de votre lotissement ou copropriété.',
      },
      {
        q: 'Quand faire démousser sa toiture ?',
        a: 'Quand la mousse devient épaisse ou bouche les gouttières. La fréquence dépend de l’exposition du toit, de l’ombre et de l’humidité : un toit au nord ou sous des arbres se couvre plus vite.',
      },
      DEVIS,
    ],
  },
  {
    path: '/peinture-interieure-exterieure',
    photo: 'peintureextint',
    photoAlt: "Maison à la façade peinte en blanc et peintre au travail dans une pièce",
    name: 'Peinture intérieure et extérieure',
    title: 'Peintre à Cholet et Plabennec : intérieur, façade | Global Réno',
    description:
      'Peinture intérieure et extérieure à Cholet (49) et Plabennec (29) : murs, plafonds, boiseries, volets, façades. Particuliers et professionnels. Devis gratuit.',
    h1: 'Peinture intérieure et extérieure à Cholet et Plabennec',
    intro:
      'Global Réno peint les logements et les locaux professionnels autour de Cholet et de Plabennec : murs, plafonds, boiseries, volets, portails et façades. La préparation du support compte autant que la peinture : c’est elle qui fait tenir le résultat.',
    sections: [
      {
        h2: 'Peinture intérieure',
        list: [
          'Murs, plafonds et boiseries.',
          'Rebouchage, ponçage et sous-couche avant la mise en peinture.',
          'Finition mate, satinée ou lessivable selon la pièce.',
        ],
      },
      {
        h2: 'Peinture extérieure',
        list: [
          'Façades, volets et portails.',
          'Nettoyage et traitement du support avant peinture.',
          'Produits choisis selon le support et l’exposition à la pluie et au vent.',
        ],
      },
    ],
    faq: [
      {
        q: 'Peut-on changer la couleur de sa façade librement ?',
        a: 'Non. Un changement de couleur demande une déclaration préalable en mairie, et la commune peut imposer une palette de teintes.',
      },
      {
        q: 'Travaillez-vous pour les professionnels ?',
        a: 'Oui, Global Réno peint aussi des bureaux, commerces et bâtiments professionnels.',
      },
      DEVIS,
    ],
  },
];
