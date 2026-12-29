import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, Hammer, Home, Leaf, Paintbrush, Users } from 'lucide-react';
import Photo from './Photo';

// Ces visuels présentent des types de travaux, pas des chantiers précis :
// ne pas y associer de lieu, d'année, de surface ni d'avis client.
// Un vrai chantier (photo réelle, informations confirmées) a sa propre fiche.
const works = [
  {
    title: "Rénovation de façade",
    photo: "ravalement-facade",
    alt: "Artisan qui applique un enduit sur une façade",
    icon: Home,
    text: "Une façade nettoyée, réparée et protégée des intempéries.",
    to: "/ravalement-facade",
    link: "Le ravalement de façade",
  },
  {
    title: "Peinture intérieure",
    photo: "peinture-pro",
    alt: "Salon lumineux avec un mur peint en vert",
    icon: Paintbrush,
    text: "Des supports bien préparés et des finitions soignées, pièce par pièce.",
    to: "/peinture-interieure-exterieure",
    link: "Nos travaux de peinture",
  },
  {
    title: "Isolation thermique extérieure",
    photo: "ite",
    alt: "Artisan qui pose des panneaux isolants sur un mur extérieur",
    icon: Leaf,
    text: "Des murs isolés par l'extérieur, sans perdre de surface à l'intérieur.",
    to: "/isolation-thermique-exterieure",
    link: "L'isolation par l'extérieur",
  },
  {
    title: "Couverture et toiture",
    photo: "couverture-toiture",
    alt: "Couvreur qui remplace des ardoises sur un toit",
    icon: Hammer,
    text: "Un toit réparé, démoussé et entretenu pour rester étanche.",
    to: "/couverture-toiture",
    link: "Nos travaux de toiture",
  },
];

export default function RealizationsSection() {
  return (
    <section id="travaux" className="py-16 md:py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-4">Façade, peinture, isolation et toiture</h2>
        <p className="mb-12 text-lg text-gray-600 max-w-3xl mx-auto text-center">
          Découvrez ce que nous pouvons faire chez vous.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-6">
          {works.map((work) => (
            <div key={work.to} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col">
              <div className="h-64 overflow-hidden">
                <Photo
                  name={work.photo}
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 300px"
                  alt={work.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-8 xl:p-6 flex flex-col flex-grow">
                <h3 className="text-2xl xl:text-xl font-bold text-gray-900 leading-tight mb-4">{work.title}</h3>
                <div className="bg-green-50 rounded-xl p-4 flex items-start gap-3 mb-6 flex-grow">
                  <work.icon className="w-6 h-6 text-green-600 flex-shrink-0" aria-hidden="true" />
                  <p className="text-sm text-gray-800 font-medium leading-relaxed">{work.text}</p>
                </div>
                <Link to={work.to} className="inline-flex items-center gap-2 py-2 text-[#4A7326] font-bold hover:underline">
                  {work.link}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* --- Nos engagements ---
            Remplace les anciens chiffres invérifiables ("280+ projets",
            "98% satisfaits") par des engagements réels. À réactiver avec
            de vrais chiffres (nombre de chantiers, avis Google) une fois
            que vous les aurez mesurés. */}
        <div className="mt-24 bg-gray-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-inner gap-8">
          <h3 className="text-2xl font-bold text-gray-900">
            Nos engagements
          </h3>

          <div className="flex flex-wrap justify-center gap-12 md:gap-24">
            {[
              { icon: Award, label: "Garantie décennale" },
              { icon: Briefcase, label: "Devis gratuit" },
              { icon: Users, label: "Entreprise locale, Mazières-en-Mauges" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center max-w-[160px] text-center">
                <div className="mb-3 p-3 bg-green-100 rounded-2xl text-green-600">
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="text-sm font-medium text-gray-600 mt-1 uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}