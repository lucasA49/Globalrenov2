import { NavLink } from "react-router-dom";
import { CloudRain } from "lucide-react";
import Photo from "./Photo";

export default function PrestationsCards() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* TITRE */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Nos prestations
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Des solutions de rénovation et d'isolation sur mesure pour votre maison, aussi pour les professionnels.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* CARD 1 - PEINTURE */}
          <div className="group bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <Photo
              name="peinture-pro"
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 300px"
              alt="Peinture professionnelle bâtiment"
              className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Peinture intérieure & extérieure</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Rafraîchissez votre maison ou vos locaux professionnels : murs, volets, portails, façades.
              </p>
              {/* LIEN VERS ID service-1 */}
              <NavLink
                to="/services#service-1"
                className="inline-block mt-6 text-[#1F7A5A] font-semibold hover:underline"
              >
                En savoir plus →
              </NavLink>
            </div>
          </div>

          {/* CARD 2 - RAVALEMENT */}
          <div className="group bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <Photo
              name="facade"
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 300px"
              alt="Ravalement de façade professionnel"
              className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Ravalement & enduit de façade</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Façade qui noircit, fissure ou s'abîme ? On diagnostique et on redonne vie à votre façade.
              </p>
              {/* LIEN VERS ID service-2 */}
              <NavLink
                to="/services#service-2"
                className="inline-block mt-6 text-[#1F7A5A] font-semibold hover:underline"
              >
                En savoir plus →
              </NavLink>
            </div>
          </div>

          {/* CARD 3 - ISOLATION */}
          <div className="group bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <Photo
              name="ite"
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 300px"
              alt="Isolation thermique extérieure"
              className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Isolation thermique extérieure</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Votre maison perd sa chaleur ? Entreprise certifiée RGE : l'ITE réduit vos factures de chauffage et ouvre droit à MaPrimeRénov' et aux primes CEE.
              </p>
              {/* LIEN VERS ID service-3 */}
              <NavLink
                to="/services#service-3"
                className="inline-block mt-6 text-[#1F7A5A] font-semibold hover:underline"
              >
                En savoir plus →
              </NavLink>
            </div>
          </div>

          {/* CARD 4 - TOITURE */}
          {/* TODO Lucas : envoie une photo de chantier toiture pour remplacer cette icône par une vraie image */}
          <div className="group bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <div className="h-56 w-full flex items-center justify-center bg-gradient-to-br from-[#4F7A28]/10 to-[#4F7A28]/20 group-hover:scale-105 transition duration-300">
              <CloudRain className="w-16 h-16 text-[#4F7A28]" strokeWidth={1.5} />
            </div>
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Couverture & toiture</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Fuite, tuiles cassées, mousse sur le toit ? On répare et entretient votre toiture à Cholet et alentours.
              </p>
              <NavLink
                to="/services#service-4"
                className="inline-block mt-6 text-[#1F7A5A] font-semibold hover:underline"
              >
                En savoir plus →
              </NavLink>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}