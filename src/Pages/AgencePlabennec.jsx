import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import Header from "../Composant/Header";
import Footer from "../Composant/Footer";
import SeoHead from "../Composant/SeoHead";
import PageIntro from "../Composant/PageIntro";
import FaqSection from "../Composant/FaqSection";
import { SERVICE_PAGES } from "../lib/services";
import { HOURS, PLABENNEC, breadcrumbSchema, faqSchema, mapsUrl } from "../lib/business";

const { address: a } = PLABENNEC;
const fullAddress = `${a.street}, ${a.postalCode} ${a.city}`;

const FAQ_PLABENNEC = [
  {
    q: "Où se trouve l'agence Global Réno de Plabennec ?",
    a: `L'agence se trouve au ${fullAddress}, au nord de Brest, dans le Finistère. Téléphone : ${PLABENNEC.telephoneDisplay}. ${HOURS.text}.`,
  },
  {
    q: "Dans quelles communes intervenez-vous autour de Plabennec ?",
    a: `Nous intervenons à ${PLABENNEC.areaServed.join(", ")}. Votre commune n'est pas dans la liste ? Appelez-nous pour vérifier.`,
  },
  {
    q: "Faut-il une autorisation pour ravaler sa façade à Plabennec ?",
    a: "Oui en centre-ville : la commune demande une déclaration préalable et a publié un guide de coloration des façades. Ailleurs, une déclaration est nécessaire dès que la couleur ou les matériaux changent. Renseignez-vous en mairie avant de commencer.",
  },
  {
    q: "Peut-on isoler par l'extérieur une maison de Plabennec ?",
    a: "Cela dépend de la maison. Le guide de la commune indique que l'isolation par l'extérieur n'est pas adaptée aux maisons de bourg anciennes, mais qu'elle peut être étudiée pour les maisons néo-bretonnes. Nous vérifions l'état des murs lors de la visite.",
  },
];

const TRAVAUX = {
  "/isolation-thermique-exterieure": "Pour réduire les pertes de chaleur par les murs et refaire la façade en même temps.",
  "/ravalement-facade": "Nettoyage, traitement des mousses, reprise des fissures, enduit et peinture de façade.",
  "/couverture-toiture": "Recherche de fuites, réparation après un coup de vent, démoussage et entretien.",
  "/peinture-interieure-exterieure": "Murs, plafonds, boiseries, volets et portails, pour les maisons et les locaux professionnels.",
};

export default function AgencePlabennec() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SeoHead
        title="Façade, isolation, toiture à Plabennec (29) | Global Réno"
        description="Agence Global Réno à Plabennec, 11 rue Gustave Eiffel : ravalement de façade, isolation extérieure, toiture, peinture. Pays des Abers et Brest. Devis gratuit."
        path={PLABENNEC.path}
        schemas={[
          breadcrumbSchema([{ name: "Agence de Plabennec", path: PLABENNEC.path }]),
          faqSchema(FAQ_PLABENNEC),
        ]}
      />
      <Header />
      <main>
        <PageIntro
          crumb="Agence de Plabennec"
          h1="Façade, isolation et toiture à Plabennec et autour de Brest"
          intro="Global Réno a ouvert une deuxième agence à Plabennec, dans le Finistère. Nous réalisons vos travaux de ravalement de façade, d'isolation par l'extérieur, de toiture et de peinture dans le Pays des Abers et autour de Brest."
          telephone={PLABENNEC.telephone}
          telephoneDisplay={PLABENNEC.telephoneDisplay}
        />

        <div className="max-w-4xl mx-auto px-6 py-16 space-y-14">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Nos travaux à Plabennec</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SERVICE_PAGES.map((s) => (
                <Link key={s.path} to={s.path} className="block bg-gray-50 rounded-2xl border border-gray-100 p-6 hover:border-[#4F7A28] transition">
                  <h3 className="text-lg font-bold text-gray-900">{s.name}</h3>
                  <p className="mt-2 text-gray-600">{TRAVAUX[s.path]}</p>
                  <span className="mt-3 inline-block text-[#4F7A28] font-bold">En savoir plus →</span>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Façades et toits face au climat du Nord-Finistère</h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Entre Brest et la côte des Abers, la pluie, le vent et l'air marin sollicitent les murs et les toits.
              L'humidité favorise les mousses et les traces noires, et l'eau entre par les fissures ou les joints abîmés.
              Avant de proposer un enduit, une peinture ou un isolant, nous contrôlons donc l'état du support et son humidité.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Ravaler sa façade à Plabennec : les règles de la commune</h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              La ville a publié un guide de coloration pour les façades du centre-ville. Il propose des palettes de couleurs
              selon le type de maison : maison de bourg, néo-bretonne, maison 1930 ou immeuble moderne. Le ravalement y est
              soumis à une déclaration préalable : déposez-la bien avant les travaux et attendez l'accord de la mairie.
            </p>
            <a
              href="https://ville-plabennec.fr/wp-content/uploads/2025/02/Guide-coloration-Plabennec-V2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-[#4F7A28] font-bold hover:underline"
            >
              Lire le guide de coloration de Plabennec (PDF) →
            </a>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Communes desservies</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {PLABENNEC.areaServed.map((ville) => (
                <li key={ville} className="bg-[#4F7A28]/10 text-[#3d6020] rounded-full px-4 py-1.5 text-sm font-medium">{ville}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Nous trouver</h2>
            <address className="mt-4 not-italic text-gray-700">
              <strong>Global Réno, agence de Plabennec</strong>
              <br />
              {fullAddress}
              <br />
              {HOURS.text}
            </address>
            <a
              href={PLABENNEC.googleBusinessUrl || mapsUrl(a)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[#4F7A28] font-bold hover:underline"
            >
              <MapPin className="w-5 h-5" /> Voir l'itinéraire sur Google Maps
            </a>
          </section>
        </div>

        <FaqSection items={FAQ_PLABENNEC} intro="Vos questions sur nos travaux à Plabennec et autour de Brest." />
      </main>
      <Footer />
    </>
  );
}
