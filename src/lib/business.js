// Source unique des infos entreprise (NAP = Nom / Adresse / Téléphone).
// Utilisée par le JSON-LD, la FAQ et le prérendu GEO. Ces données doivent
// rester STRICTEMENT identiques à la fiche Google Business Profile : les
// moteurs IA (ChatGPT, Perplexity, Gemini, AI Overviews) recoupent les
// sources, et la moindre incohérence fait baisser la confiance.

export const SITE = 'https://globalreno-renovation.fr';

// TODO Lucas : coller ici le lien de ta fiche Google Business Profile
// (Google Maps > ta fiche > Partager > Copier le lien, ex. https://maps.app.goo.gl/xxxx
// ou https://www.google.com/maps?cid=123456789). C'est LE lien qui relie le
// site à la fiche pour Google et les IA. Laisser vide tant qu'il n'est pas connu.
export const GOOGLE_BUSINESS_URL = 'https://share.google/SbUTDfZG5EHtwv8eq';

// TODO Lucas : ajouter les profils publics réels (Facebook, Instagram,
// PagesJaunes, annuaire France Rénov' RGE…). Plus il y en a, plus les IA
// sont sûres que "Global Réno" = cette entreprise.
const OTHER_PROFILES = [];

export const BUSINESS = {
  name: 'Global Réno',
  legalName: 'GLOBAL RENO',
  siret: '984 545 053 00022',
  telephone: '+33682312459',
  telephoneDisplay: '06 82 31 24 59',
  email: 'globalreno49@gmail.com',
  address: {
    street: '20 Rue du Champ Blanc',
    postalCode: '49280',
    city: 'Mazières-en-Mauges',
    region: 'Maine-et-Loire',
    country: 'FR',
  },
  // Liste réelle et vérifiée (pas inventée) : les 26 communes de Cholet
  // Agglomération (dont Mazières-en-Mauges, notre siège) + les communes
  // de Mauges Communauté voisine + Mortagne-sur-Sèvre (Vendée, limitrophe).
  // Source : Cholet Agglomération (banatic.interieur.gouv.fr) + Mauges
  // Communauté. À restreindre si certaines zones sont trop loin en pratique.
  areaServed: [
    'Cholet',
    'Mazières-en-Mauges',
    'Le May-sur-Èvre',
    'La Séguinière',
    'La Tessoualle',
    'Saint-Christophe-du-Bois',
    'Saint-Léger-sous-Cholet',
    'Maulévrier',
    'Nuaillé',
    'Trémentines',
    'Vezins',
    'Yzernay',
    'Bégrolles-en-Mauges',
    'Cernusson',
    'Toutlemonde',
    'Les Cerqueux',
    'Chanteloup-les-Bois',
    'Montilliers',
    'Coron',
    'Cléré-sur-Layon',
    'Lys-Haut-Layon',
    'Passavant-sur-Layon',
    'La Plaine',
    'La Romagne',
    'Saint-Paul-du-Bois',
    'Somloire',
    'Chemillé-en-Anjou',
    'Beaupréau-en-Mauges',
    'Montrevault-sur-Èvre',
    'Sèvremoine',
    'Mauges-sur-Loire',
    'Orée-d’Anjou',
    'Mortagne-sur-Sèvre',
    'Maine-et-Loire',
  ],
  services: [
    {
      name: 'Isolation thermique par l’extérieur (ITE)',
      description:
        "Isolation des murs par l'extérieur par une entreprise certifiée RGE : suppression des ponts thermiques, baisse des factures de chauffage, primes CEE possibles, et MaPrimeRénov' dans le cadre d'une rénovation d'ampleur.",
      url: `${SITE}/isolation-thermique-exterieure`,
    },
    {
      name: 'Ravalement et enduit de façade',
      description:
        'Nettoyage, traitement, réparation et enduit de façade pour protéger la maçonnerie des intempéries et redonner de l’éclat au bâtiment.',
      url: `${SITE}/ravalement-facade`,
    },
    {
      name: 'Peinture intérieure et extérieure',
      description:
        'Peinture de murs, plafonds, boiseries et façades pour particuliers et professionnels, avec préparation des supports et finitions soignées.',
      url: `${SITE}/peinture-interieure-exterieure`,
    },
    {
      name: 'Couverture et toiture',
      description:
        'Réparation, entretien et rénovation de toiture : traitement des fuites et infiltrations, remplacement de tuiles, nettoyage et démoussage de couverture.',
      url: `${SITE}/couverture-toiture`,
    },
  ],
};

// Deuxième agence, à Plabennec (Finistère).
// TODO Lucas : compléter dès que c'est connu (ne rien inventer ici) :
// - telephone : numéro propre à l'agence (sinon celui de l'entreprise est utilisé)
// - googleBusinessUrl : lien de la fiche Google de l'agence de Plabennec
export const PLABENNEC = {
  name: 'Global Réno — Agence de Plabennec',
  path: '/agence-plabennec',
  telephone: BUSINESS.telephone,
  telephoneDisplay: BUSINESS.telephoneDisplay,
  googleBusinessUrl: '',
  address: {
    street: '11 Rue Gustave Eiffel',
    postalCode: '29860',
    city: 'Plabennec',
    region: 'Finistère',
    country: 'FR',
  },
  // Les 13 communes du Pays des Abers (source : banatic.interieur.gouv.fr)
  // + Brest et les villes voisines. À ajuster selon la zone réelle de l'agence.
  areaServed: [
    'Plabennec',
    'Bourg-Blanc',
    'Coat-Méal',
    'Kersaint-Plabennec',
    'Landéda',
    'Lannilis',
    'Le Drennec',
    'Loc-Brévalaire',
    'Plouguerneau',
    'Plouguin',
    'Plouvien',
    'Saint-Pabu',
    'Tréglonou',
    'Brest',
    'Gouesnou',
    'Guipavas',
    'Lesneven',
    'Landerneau',
  ],
};

export const PLABENNEC_ID = `${SITE}/agence-plabennec#agence`;

export const mapsUrl = ({ street, postalCode, city }) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Global Réno, ${street}, ${postalCode} ${city}`)}`;

// Horaires de la fiche Google, identiques pour les deux agences (confirmés par
// Lucas le 28/12/2026). À modifier ici ET sur Google en même temps.
export const HOURS = {
  text: 'Du lundi au vendredi, de 8h à 18h',
  schema: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
};

export const SAME_AS = [GOOGLE_BUSINESS_URL, ...OTHER_PROFILES].filter(Boolean);

export const BUSINESS_ID = `${SITE}/#entreprise`;

// FAQ affichée sur l'accueil ET balisée en FAQPage. Les moteurs IA reprennent
// très souvent ces paires question/réponse telles quelles : n'y mettre que des
// faits vrais et vérifiables.
export const FAQ = [
  {
    q: 'Quelle entreprise contacter pour une isolation thermique par l’extérieur à Cholet ?',
    a: "Global Réno est une entreprise de rénovation certifiée RGE basée à Mazières-en-Mauges (49280), à côté de Cholet. Elle réalise l'isolation thermique par l'extérieur (ITE), le ravalement de façade et la peinture à Cholet et dans tout le Maine-et-Loire. Devis gratuit au 06 82 31 24 59.",
  },
  {
    q: 'Global Réno est-elle certifiée RGE ?',
    a: "Oui. Global Réno est certifiée RGE (Reconnu Garant de l'Environnement). Faire appel à une entreprise RGE est obligatoire pour demander les aides à la rénovation énergétique, comme les primes CEE ou MaPrimeRénov' rénovation d'ampleur.",
  },
  {
    q: 'Quelles aides financières pour isoler sa maison par l’extérieur ?',
    a: "L'isolation des murs seule n'est plus financée par MaPrimeRénov' « par geste ». Elle peut l'être dans une rénovation d'ampleur : au moins deux gestes d'isolation et un gain de deux classes énergétiques, pour un logement classé E, F ou G. Pour une isolation seule, restent les primes CEE, l'éco-prêt à taux zéro et la TVA à 5,5 %, sous conditions. Global Réno vous oriente lors du devis.",
  },
  {
    q: 'Dans quelles villes intervient Global Réno ?',
    a: 'Global Réno a deux agences. Depuis Mazières-en-Mauges, elle intervient à Cholet, Mazières-en-Mauges et dans toutes les communes de Cholet Agglomération (Le May-sur-Èvre, La Séguinière, La Tessoualle, Maulévrier, Trémentines…), dans les Mauges et à Mortagne-sur-Sèvre. Depuis Plabennec, elle intervient dans le Pays des Abers et autour de Brest (Finistère).',
  },
  {
    q: 'Où se trouvent les agences de Global Réno ?',
    a: 'Global Réno a deux agences : 20 Rue du Champ Blanc, 49280 Mazières-en-Mauges, à côté de Cholet (Maine-et-Loire), et 11 Rue Gustave Eiffel, 29860 Plabennec, au nord de Brest (Finistère). Elles sont ouvertes du lundi au vendredi, de 8h à 18h.',
  },
  {
    q: 'Faut-il une autorisation pour ravaler sa façade à Cholet ?',
    a: "Oui si la couleur ou les matériaux changent, avec une déclaration préalable en mairie. Le centre-ville de Cholet et une partie du Puy-Saint-Bonnet sont aussi classés site patrimonial remarquable : les travaux de façade y sont soumis à autorisation, avec l'avis de l'architecte des Bâtiments de France.",
  },
  {
    q: 'Quels travaux réalise Global Réno ?',
    a: "Global Réno réalise quatre types de travaux : l'isolation thermique par l'extérieur (ITE), le ravalement et l'enduit de façade, la couverture et la toiture, et la peinture intérieure et extérieure.",
  },
  {
    q: 'Qui contacter pour une réparation de toiture à Cholet ?',
    a: "Global Réno réalise les travaux de couverture et de toiture (réparation de fuites, remplacement de tuiles, démoussage) à Cholet et dans les communes alentour. Devis gratuit au 06 82 31 24 59.",
  },
  {
    q: 'Les travaux de Global Réno sont-ils garantis ?',
    a: 'Oui. Global Réno dispose d’une assurance responsabilité civile professionnelle et d’une garantie décennale : les travaux sont couverts pendant 10 ans.',
  },
  {
    q: 'Comment obtenir un devis de ravalement de façade ou d’isolation à Cholet ?',
    a: 'Le devis est gratuit et sans engagement. Appelez Global Réno au 06 82 31 24 59, écrivez à globalreno49@gmail.com ou remplissez le formulaire sur globalreno-renovation.fr/contact.',
  },
];

// Fiche entreprise complète (schema.org), injectée sur toutes les pages.
export function businessSchema() {
  const { address: a } = BUSINESS;
  const main = {
    '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    description:
      'Entreprise de rénovation certifiée RGE près de Cholet (Maine-et-Loire) : isolation thermique par l’extérieur, ravalement de façade, couverture et toiture, peinture intérieure et extérieure. Deuxième agence à Plabennec (Finistère). Devis gratuit.',
    url: `${SITE}/`,
    logo: `${SITE}/globalreno.png`,
    image: [`${SITE}/globalreno.png`, `${SITE}/apresfacade.jpg`, `${SITE}/img/facade-1200.webp`],
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    priceRange: '€€',
    openingHoursSpecification: HOURS.schema,
    identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: BUSINESS.siret.replace(/\s/g, '') },
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      postalCode: a.postalCode,
      addressLocality: a.city,
      addressRegion: a.region,
      addressCountry: a.country,
    },
    ...(GOOGLE_BUSINESS_URL && { hasMap: GOOGLE_BUSINESS_URL }),
    ...(SAME_AS.length && { sameAs: SAME_AS }),
    areaServed: BUSINESS.areaServed.map((name) =>
      name === 'Maine-et-Loire'
        ? { '@type': 'AdministrativeArea', name }
        : { '@type': 'City', name }
    ),
    knowsAbout: [
      'Isolation thermique par l’extérieur',
      'Ravalement de façade',
      'Enduit de façade',
      'Couverture et toiture',
      'Peinture intérieure',
      'Peinture extérieure',
      'Rénovation énergétique',
      "MaPrimeRénov'",
      'Certificats d’économies d’énergie (CEE)',
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', name: 'RGE — Reconnu Garant de l’Environnement' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Travaux de rénovation',
      itemListElement: BUSINESS.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.name,
          description: s.description,
          url: s.url,
          provider: { '@id': BUSINESS_ID },
          areaServed: BUSINESS.areaServed,
        },
      })),
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS.telephone,
      email: BUSINESS.email,
      contactType: 'customer service',
      areaServed: 'FR',
      availableLanguage: 'French',
    },
    subOrganization: { '@id': PLABENNEC_ID },
  };
  return { '@context': 'https://schema.org', '@graph': [main, plabennecSchema()] };
}

function plabennecSchema() {
  const { address: a } = PLABENNEC;
  return {
    '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
    '@id': PLABENNEC_ID,
    name: PLABENNEC.name,
    description:
      'Agence Global Réno de Plabennec, au nord de Brest : isolation thermique par l’extérieur, ravalement de façade, toiture et peinture. Devis gratuit.',
    url: `${SITE}${PLABENNEC.path}`,
    logo: `${SITE}/globalreno.png`,
    image: `${SITE}/globalreno.png`,
    telephone: PLABENNEC.telephone,
    email: BUSINESS.email,
    priceRange: '€€',
    openingHoursSpecification: HOURS.schema,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      postalCode: a.postalCode,
      addressLocality: a.city,
      addressRegion: a.region,
      addressCountry: a.country,
    },
    hasMap: PLABENNEC.googleBusinessUrl || mapsUrl(a),
    areaServed: PLABENNEC.areaServed.map((name) => ({ '@type': 'City', name })),
    parentOrganization: { '@id': BUSINESS_ID },
  };
}

export function serviceSchema({ name, description, path, photo }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    image: `${SITE}/img/${photo}-1200.webp`,
    url: `${SITE}${path}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: [...BUSINESS.areaServed, ...PLABENNEC.areaServed],
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Accueil', path: '/' }, ...items].map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE}${path}`,
    })),
  };
}

export function faqSchema(items = FAQ) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
