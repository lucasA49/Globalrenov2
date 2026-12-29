import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Photo from './Photo';
import {
  Check, ShieldCheck, Home, Palette,
  BrickWall, Droplets, Leaf,
  Coins, ThermometerSun, Globe,
  Hammer, Wrench
} from 'lucide-react';

const servicesData = [
  {
    id: 1,
    page: "/peinture-interieure-exterieure",
    anchor: "service-1", // Doit matcher le NavLink (to="/services#service-1")
    title: "Peinture intérieure & extérieure",
    description: "Donnez vie à vos espaces avec nos services de peinture haut de gamme.",
    photo: "peintureextint",
    photoAlt: "Maison à la façade peinte en blanc et peintre au travail dans une pièce",
    checklist: ["Protection durable", "Valorisation du bien", "Finitions parfaites"],
    benefits: [
      { icon: ShieldCheck, text: "Protection durable", color: "text-green-600" },
      { icon: Home, text: "Valorisation", color: "text-green-600" },
      { icon: Palette, text: "Esthétique", color: "text-yellow-500" },
    ]
  },
  {
    id: 2,
    page: "/ravalement-facade",
    anchor: "service-2",
    title: "Ravalement & enduit de façade",
    description: "Protégez votre structure contre les intempéries et redonnez-lui son éclat.",
    photo: "ravalement-facade",
    photoAlt: "Artisan qui applique un enduit sur une façade",
    checklist: ["Traitement curatif", "Imperméabilisation", "Respect du bâti"],
    benefits: [
      { icon: BrickWall, text: "Renfort", color: "text-orange-600" },
      { icon: Droplets, text: "Imperméable", color: "text-blue-600" },
      { icon: Leaf, text: "Eco", color: "text-green-600" },
    ]
  },
  {
    id: 3,
    page: "/isolation-thermique-exterieure",
    anchor: "service-3",
    title: "Isolation thermique extérieure",
    description: "Réduisez vos factures d'énergie et améliorez votre confort thermique. Entreprise certifiée RGE : primes CEE possibles, et MaPrimeRénov' dans le cadre d'une rénovation d'ampleur.",
    photo: "isolation-exterieure",
    photoAlt: "Artisan qui pose des panneaux isolants sur le mur d'une maison",
    checklist: ["Zéro ponts thermiques", "Gain de confort", "Entreprise certifiée RGE"],
    benefits: [
      { icon: Coins, text: "Économies", color: "text-yellow-600" },
      { icon: ThermometerSun, text: "Confort", color: "text-red-500" },
      { icon: Globe, text: "Durable", color: "text-green-600" },
    ]
  },
  {
    id: 4,
    page: "/couverture-toiture",
    anchor: "service-4",
    title: "Couverture & toiture",
    description: "Réparation de fuites, remplacement de tuiles, démoussage et entretien de votre toiture pour la protéger durablement.",
    photo: "couverture-toiture",
    photoAlt: "Couvreur qui remplace des ardoises sur un toit",
    checklist: ["Réparation de fuites", "Remplacement de tuiles", "Démoussage & entretien"],
    benefits: [
      { icon: Hammer, text: "Réparation", color: "text-orange-600" },
      { icon: Wrench, text: "Entretien", color: "text-gray-600" },
      { icon: ShieldCheck, text: "Durable", color: "text-green-600" },
    ]
  }
];

const ServiceSection = ({ service, isReversed }) => (
  <div 
    id={service.anchor} 
    className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 lg:gap-12 mb-16 lg:mb-28 scroll-mt-28`}
  >
    <div className="w-full lg:w-1/2">
      <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
        <Photo name={service.photo} alt={service.photoAlt} sizes="(max-width: 1023px) 100vw, 600px" className="w-full h-full object-cover" />
      </div>
    </div>
    <div className="w-full lg:w-1/2 space-y-6">
      <h3 className="text-3xl font-bold text-gray-900">{service.title}</h3>
      <p className="text-gray-600 leading-relaxed">{service.description}</p>
      <ul className="space-y-2">
        {service.checklist.map((item, i) => (
          <li key={i} className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-[#4A7326]" />
            <span className="text-gray-700 font-medium">{item}</span>
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-3 gap-4">
        {service.benefits.map((b, i) => (
          <div key={i} className="bg-gray-50 p-4 rounded-xl text-center border border-gray-100">
            <b.icon className={`w-6 h-6 mx-auto mb-2 ${b.color}`} />
            <p className="text-xs font-bold text-gray-800">{b.text}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link
          to="/contact"
          className="inline-block bg-[#4A7326] hover:bg-[#3f621f] text-white px-6 py-3 rounded-md font-semibold transition"
        >
          Demander un devis gratuit
        </Link>
        <Link to={service.page} className="inline-block text-[#4A7326] font-bold hover:underline">
          {service.title} : tout savoir →
        </Link>
      </div>
    </div>
  </div>
);

export default function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    // Si on a un hash (ex: #service-1)
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      
      if (element) {
        // Timeout pour attendre que le rendu React et les images soient prêts
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [hash]);

  return (
    <section className="bg-white py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-gray-900">NOS SERVICES</h2>
          <div className="w-24 h-1.5 bg-[#4A7326] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="space-y-10">
          {servicesData.map((service, index) => (
            <ServiceSection 
              key={service.id} 
              service={service} 
              isReversed={index % 2 !== 0} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}