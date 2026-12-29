// Articles du blog rédigés dans le dépôt. Au démarrage, server/lib/syncArticles.js
// les copie dans la base : ils apparaissent ensuite dans l'admin, où l'on peut les
// modifier ou les supprimer normalement.
//
// Pour mettre à jour un article : modifier son texte ici. La base est mise à jour
// au prochain démarrage, sauf si l'article a été retouché dans l'admin.
// Ne jamais changer un slug déjà publié (l'ancienne adresse donnerait une 404).
//
// Règles : que des faits vérifiés sur une source officielle, citée en fin d'article.
// Ni chantier, ni avis client, ni prix inventé.
module.exports = [
  {
    // À RELIRE dès que la loi de finances 2027 et le décret MaPrimeRénov' sont publiés,
    // puis avant le 1er mai 2027 (fin de la fiche CEE BAR-EN-102 actuelle).
    slug: 'aides-renovation-2027-maprimerenov-cee',
    title: "MaPrimeRénov' et aides 2027 : ce qui change pour vos travaux",
    metaTitle: "MaPrimeRénov' 2027 : ce qui change pour vos travaux",
    metaDescription:
      "Fin du parcours par geste, rénovation d'ampleur, prime CEE, éco-PTZ, TVA 5,5 % : les aides 2027 pour isoler sa maison à Cholet et Plabennec.",
    excerpt:
      "MaPrimeRénov' se concentre sur les rénovations d'ampleur. Pour isoler seulement les murs, il reste la prime CEE, l'éco-prêt à taux zéro et la TVA à 5,5 %.",
    category: 'renovation',
    image: '/img/ite-1200.webp',
    imageAlt: "Pose de panneaux isolants sur un mur extérieur",
    cityTags: ['Cholet', 'Plabennec'],
    createdAt: '2026-12-28 17:00:00',
    content: `
<p><strong>En bref, au 28 décembre 2026 :</strong> MaPrimeRénov' ne finance plus les travaux faits un par un (« parcours par geste »). Elle reste ouverte aux rénovations d'ampleur des logements classés E, F ou G. Si vous isolez seulement vos murs, regardez plutôt la prime CEE, l'éco-prêt à taux zéro et la TVA à 5,5 %.</p>
<p>Le budget 2027 a été adopté le 18 décembre, mais il n'est pas encore publié : le Conseil constitutionnel doit d'abord se prononcer. Le décret qui met fin au parcours par geste est lui aussi attendu. Vérifiez donc vos droits avant de signer.</p>

<h2>Ce qui change pour MaPrimeRénov'</h2>
<ul>
<li><strong>Isolation des murs seule :</strong> elle n'est plus aidée depuis le 1<sup>er</sup> janvier 2026.</li>
<li><strong>Isolation de toiture ou de combles, fenêtres, ventilation, seules :</strong> elles ne le sont plus depuis le 1<sup>er</sup> septembre 2026.</li>
<li><strong>Pompe à chaleur seule :</strong> l'Anah a annoncé le 9 décembre 2026 que ce financement passe aux certificats d'économies d'énergie (CEE).</li>
<li><strong>Dossier déjà déposé :</strong> il continue d'être instruit.</li>
</ul>

<h2>La rénovation d'ampleur : pour qui, combien ?</h2>
<p>C'est un projet complet, suivi par un accompagnateur agréé. Voici les conditions connues à ce jour pour une maison :</p>
<ul>
<li>un logement d'au moins 15 ans, classé E, F ou G ;</li>
<li>au moins deux types d'isolation parmi les murs, le plancher bas, la toiture et les fenêtres ;</li>
<li>un gain d'au moins deux classes sur le DPE ;</li>
<li>pas de chauffage au gaz conservé après les travaux ;</li>
<li>un rendez-vous avec un conseiller France Rénov' avant la demande ;</li>
<li>des travaux réalisés par des entreprises RGE.</li>
</ul>
<p>L'aide est un pourcentage du montant hors taxes des travaux. Ce montant est plafonné à 30 000 € pour un gain de deux classes, et à 40 000 € pour trois classes ou plus.</p>
<table>
<thead><tr><th>Revenus du foyer</th><th>Part prise en charge</th></tr></thead>
<tbody>
<tr><td>Très modestes</td><td>80 %</td></tr>
<tr><td>Modestes</td><td>60 %</td></tr>
<tr><td>Intermédiaires</td><td>45 %</td></tr>
<tr><td>Supérieurs</td><td>10 %</td></tr>
</tbody>
</table>
<p>Ces taux sont ceux de 2026. Les plafonds de revenus 2027 ne sont pas encore connus.</p>

<h2>Vous isolez seulement vos murs : les aides qui restent</h2>
<h3>La prime CEE</h3>
<p>Elle est versée par les fournisseurs d'énergie, et son montant change d'une offre à l'autre : comparez. Les principales conditions pour les murs :</p>
<ul>
<li>accepter l'offre de prime <strong>avant</strong> de signer le devis ;</li>
<li>faire appel à une entreprise RGE, qui visite le logement avant d'établir le devis ;</li>
<li>poser un isolant d'une résistance thermique d'au moins 3,7 m².K/W ;</li>
<li>attendre au moins sept jours francs entre l'acceptation du devis et la pose.</li>
</ul>
<p><strong>Date à retenir : le 1<sup>er</sup> mai 2027.</strong> La fiche officielle qui fixe ces règles s'arrête ce jour-là, et nous n'avons pas trouvé de texte publié qui la remplace. Si votre projet est prévu au printemps, demandez au fournisseur d'énergie jusqu'à quelle date son offre est valable.</p>

<h3>L'éco-prêt à taux zéro</h3>
<p>Il permet d'emprunter sans intérêts, sans condition de revenus, jusqu'à 15 000 € pour un seul type de travaux comme l'isolation des murs. Le logement doit être une résidence principale achevée depuis plus de deux ans, et l'entreprise doit être RGE.</p>

<h3>La TVA à 5,5 %</h3>
<p>Elle s'applique aux travaux d'isolation qui respectent les critères techniques, dans un logement achevé depuis plus de deux ans. Vous n'avez pas de dossier à monter : le taux figure sur le devis.</p>

<h2>Dans quel ordre s'y prendre ?</h2>
<ol>
<li>Prenez rendez-vous avec un conseiller France Rénov'. C'est gratuit et indépendant.</li>
<li>Faites venir une entreprise RGE pour une visite et un devis.</li>
<li>Demandez vos aides et attendez les accords.</li>
<li>Signez le devis seulement ensuite.</li>
</ol>
<p>Méfiez-vous des démarcheurs qui promettent des travaux gratuits ou qui vous pressent de signer.</p>

<h2>Où se renseigner près de chez vous ?</h2>
<ul>
<li><strong>Cholet :</strong> espace conseil France Rénov', mairie de Cholet, rue Saint-Bonaventure, 02 41 18 01 08.</li>
<li><strong>Plabennec et Pays des Abers :</strong> Tinergie, le service de conseil du Pays de Brest, 02 98 33 20 09.</li>
<li><strong>Partout en France :</strong> 0 808 800 700 (service gratuit, prix d'un appel).</li>
</ul>
<p>Global Réno est certifiée RGE. Nous pouvons visiter votre maison et chiffrer <a href="/isolation-thermique-exterieure">l'isolation extérieure de vos murs</a>. Vous hésitez avec un simple ravalement ? Lisez <a href="/blog/ravalement-ou-isolation-exterieure">comment choisir entre ravalement et isolation</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F35083">Service-public : MaPrimeRénov'</a></li>
<li><a href="https://www.service-public.gouv.fr/particuliers/actualites/A18332">Service-public : travaux exclus depuis le 1<sup>er</sup> septembre 2026</a></li>
<li><a href="https://www.anah.gouv.fr/presse/budget-2027-anah">Anah : budget 2027</a></li>
<li><a href="https://www.anil.org/adil-44/les-info-semaines-de-ladil/111226-quelles-sont-les-evolutions-des-aides-anah-en-2027">ADIL 44 : évolution des aides de l'Anah en 2027</a></li>
<li><a href="https://www.ecologie.gouv.fr/sites/default/files/documents/BAR-EN-102%20vA65-4%20%C3%A0%20compter%20du%2001-01-2025_1.pdf">Ministère de la Transition écologique : fiche CEE isolation des murs</a></li>
<li><a href="https://www.anil.org/votre-besoin/renover/financer-lamelioration-de-votre-logement/leco-pret-a-taux-zero/">ANIL : éco-prêt à taux zéro</a></li>
</ul>`,
  },
  {
    slug: 'ravalement-ou-isolation-exterieure',
    title: 'Ravalement ou isolation extérieure : que choisir pour votre façade ?',
    metaTitle: 'Ravalement ou isolation extérieure : que choisir ?',
    metaDescription:
      "Façade à refaire ? Quand un ravalement suffit, quand isoler par l'extérieur, et dans quels cas la loi impose l'isolation. Conseils pour Cholet et Plabennec.",
    excerpt:
      "Votre façade est à refaire et vous vous demandez s'il faut en profiter pour isoler. Voici comment décider, et les cas où la loi vous y oblige.",
    category: 'facade',
    image: '/img/ravalement-facade-1200.webp',
    imageAlt: 'Artisan qui applique un enduit sur une façade',
    cityTags: ['Cholet', 'Plabennec'],
    createdAt: '2026-12-28 16:59:00',
    content: `
<p><strong>En bref :</strong> si vos murs sont déjà isolés ou en pierre, un ravalement suffit souvent. S'ils sont en parpaing ou en brique, sans isolation, et que l'enduit est à refaire, étudiez l'isolation par l'extérieur : l'échafaudage et l'enduit seront de toute façon nécessaires. Dans certains cas, la loi l'impose.</p>

<h2>Quand un ravalement suffit</h2>
<ul>
<li>La façade est sale ou verdie, mais l'enduit tient bien : un nettoyage et un traitement peuvent suffire.</li>
<li>Les fissures sont fines et stables : elles se réparent avant la finition.</li>
<li>Les murs sont déjà isolés correctement, par l'intérieur par exemple.</li>
<li>La maison est en pierre ou en terre : ces murs doivent pouvoir évacuer l'humidité, et une isolation extérieure n'est pas toujours adaptée.</li>
</ul>

<h2>Quand isoler par l'extérieur</h2>
<ul>
<li>Les murs sont froids en hiver et la maison est difficile à chauffer.</li>
<li>L'enduit est à refaire sur une grande partie de la façade.</li>
<li>Vous ne voulez pas perdre de place à l'intérieur ni refaire vos pièces.</li>
</ul>
<p>Avant de vous décider, regardez aussi la toiture, les fenêtres et la ventilation. Isoler les murs d'une maison dont les combles ne le sont pas donne un résultat décevant. Et des murs humides doivent être traités avant d'être recouverts.</p>

<h2>Les cas où la loi impose d'isoler</h2>
<p>Lors d'un gros ravalement, l'isolation est en principe obligatoire si ces trois points sont réunis :</p>
<ul>
<li>le bâtiment est chauffé ;</li>
<li>le mur est en brique industrielle, en bloc de béton, en béton banché ou en bardage métallique ;</li>
<li>les travaux refont l'enduit ou le parement sur au moins 50 % d'une façade, sans compter les ouvertures.</li>
</ul>
<p>Un simple nettoyage, une réparation ou une mise en peinture ne sont pas concernés. Il existe aussi des exceptions, par exemple si l'isolation risque d'abîmer le mur, si les règles d'urbanisme l'interdisent, ou si elle met plus de dix ans à être rentable. L'exception doit être justifiée.</p>

<h2>Comparer les deux solutions</h2>
<table>
<thead><tr><th></th><th>Ravalement</th><th>Isolation extérieure</th></tr></thead>
<tbody>
<tr><td>Aspect refait</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Moins de pertes de chaleur</td><td>Non</td><td>Oui</td></tr>
<tr><td>Budget</td><td>Le plus bas</td><td>Plus élevé</td></tr>
<tr><td>TVA (logement de plus de 2 ans)</td><td>10 % en général</td><td>5,5 % sous conditions</td></tr>
<tr><td>Prime CEE</td><td>Non</td><td>Possible</td></tr>
<tr><td>Déclaration en mairie</td><td>Selon la commune et le projet</td><td>Oui en général</td></tr>
</tbody>
</table>
<p>Pour le détail des aides, lisez <a href="/blog/aides-renovation-2027-maprimerenov-cee">ce qui change en 2027</a>. La fiche officielle qui fixe les règles de la prime CEE pour les murs s'arrête le 1<sup>er</sup> mai 2027.</p>

<h2>Les démarches à prévoir</h2>
<p>L'isolation extérieure change l'aspect de la maison : il faut en général déposer une déclaration préalable en mairie. C'est aussi le cas si vous changez la couleur de la façade. Près d'un monument historique, le délai est plus long. Appelez le service urbanisme de votre commune avant de choisir une teinte.</p>

<h2>Les questions à poser avant de signer</h2>
<ol>
<li>De quoi sont faits mes murs, et sont-ils humides ?</li>
<li>Quel isolant est proposé, avec quelle épaisseur et quelle résistance thermique ?</li>
<li>Comment seront traités les tours de fenêtres, le bas des murs et le débord du toit ?</li>
<li>L'entreprise est-elle RGE pour l'isolation des murs, et assurée en garantie décennale ?</li>
</ol>
<p>Global Réno réalise les deux types de travaux autour de <a href="/">Cholet</a> et de <a href="/agence-plabennec">Plabennec</a>. Nous pouvons chiffrer le <a href="/ravalement-facade">ravalement</a> et l'<a href="/isolation-thermique-exterieure">isolation extérieure</a> pour que vous compariez.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F33682">Service-public : dans quels cas faut-il isoler lors d'une rénovation ?</a></li>
<li><a href="https://www.hauts-de-france.developpement-durable.gouv.fr/IMG/pdf/fiche-ravalement-refection-toiture-amenagement-travaux-isolation.pdf">Ministère de la Transition écologique : ravalement et travaux d'isolation (PDF)</a></li>
<li><a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F36779">Service-public : autorisation pour des travaux de façade</a></li>
<li><a href="https://entreprendre.service-public.gouv.fr/vosdroits/F23568">Service-public : taux de TVA des travaux</a></li>
</ul>`,
  },
  {
    slug: 'toiture-abimee-tempete-que-faire',
    title: 'Toiture abîmée par une tempête : que faire, étape par étape',
    metaTitle: 'Toiture abîmée par une tempête : que faire ?',
    metaDescription:
      "Tuiles envolées, fuite après un coup de vent : mise en sécurité, photos, assurance sous 5 jours ouvrés et pièges à éviter. Conseils à Cholet et Plabennec.",
    excerpt:
      "Tuiles envolées ou fuite après un coup de vent : les bons gestes dans l'ordre, le délai pour prévenir votre assurance et les pièges à éviter.",
    category: 'entretien',
    image: '/img/couverture-toiture-1200.webp',
    imageAlt: 'Couvreur qui remplace des ardoises sur un toit',
    cityTags: ['Cholet', 'Plabennec'],
    createdAt: '2026-12-28 16:58:00',
    content: `
<p><strong>En bref :</strong> mettez-vous à l'abri, limitez les dégâts sans monter sur le toit, prenez des photos et prévenez votre assurance dans les cinq jours ouvrés. Ne signez rien dans l'urgence avec un inconnu qui sonne à votre porte.</p>

<h2>1. Mettez tout le monde en sécurité</h2>
<ul>
<li>Attendez la fin du vent fort avant de sortir, et ne passez pas sous la partie abîmée.</li>
<li>Ne montez pas sur le toit : une couverture mouillée ou fragilisée est très dangereuse.</li>
<li>Si l'eau coule près d'une prise ou d'un luminaire, coupez l'électricité de la zone.</li>
<li>Appelez les pompiers (18 ou 112) si un élément menace de tomber sur quelqu'un.</li>
</ul>

<h2>2. Limitez les dégâts</h2>
<p>Placez des récipients sous les fuites et éloignez les meubles. Faites bâcher le toit par un professionnel si l'eau continue d'entrer. L'assurance prend en principe en charge ces mesures provisoires : gardez les factures.</p>

<h2>3. Gardez des preuves</h2>
<ul>
<li>Photographiez le toit depuis le sol, les plafonds et les objets abîmés.</li>
<li>Notez la date et l'heure.</li>
<li>Ne jetez rien avant le passage de l'expert, si c'est possible.</li>
<li>Rassemblez les factures d'entretien ou de travaux de la toiture.</li>
</ul>

<h2>4. Prévenez votre assurance dans les cinq jours ouvrés</h2>
<p>Le délai part du jour où vous constatez les dégâts. La garantie tempête couvre les effets du vent. L'assureur peut demander une preuve de la force du vent, comme une attestation de la station météo la plus proche, ou vérifier que d'autres bâtiments du secteur ont été touchés.</p>
<p>Si l'état de catastrophe naturelle est reconnu dans votre commune, par exemple pour une inondation, le délai est de 30 jours après la publication de l'arrêté au Journal officiel.</p>

<h2>5. Faites établir un devis clair</h2>
<p>Un devis utile décrit la zone touchée, les éléments à remplacer et l'état du reste de la couverture. Envoyez-le à votre assureur et attendez son accord avant les réparations définitives.</p>

<h2>Attention au démarchage après une tempête</h2>
<p>De faux couvreurs passent parfois de maison en maison. Si vous signez chez vous après un démarchage :</p>
<ul>
<li>vous avez en principe 14 jours pour vous rétracter ;</li>
<li>le professionnel ne peut pas vous demander d'argent pendant les 7 premiers jours.</li>
</ul>
<p>Ces protections ne s'appliquent pas aux réparations urgentes que vous avez vous-même demandées, dans la limite du strict nécessaire. Demandez toujours le numéro SIRET et l'attestation d'assurance décennale.</p>

<h2>Comment éviter la prochaine fuite ?</h2>
<p>Regardez votre toit depuis le sol après chaque gros coup de vent. Faites nettoyer les gouttières à l'automne et remplacer sans attendre les éléments cassés ou déplacés. Si la mousse est épaisse, un <a href="/couverture-toiture">démoussage et un contrôle de la toiture</a> permettent de repérer les points faibles.</p>
<p>Vous avez une fuite autour de <a href="/">Cholet</a> ou de <a href="/agence-plabennec">Plabennec</a> ? Appelez Global Réno au <a href="tel:+33682312459">06 82 31 24 59</a> : nous cherchons l'origine de l'infiltration et vous remettons un devis gratuit.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.anil.org/votre-besoin/gerer-un-bien/intemperies-et-assurances/">ANIL : intempéries et assurances</a></li>
<li>Code de la consommation, articles L221-10, L221-18 et L221-28 (démarchage et rétractation)</li>
</ul>`,
  },
];
