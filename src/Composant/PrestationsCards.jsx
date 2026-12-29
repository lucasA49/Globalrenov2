import { NavLink } from "react-router-dom";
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
              alt="Salon lumineux avec un mur peint en vert"
              className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Peinture intérieure & extérieure</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Rafraîchissez votre maison ou vos locaux professionnels : murs, volets, portails, façades.
              </p>
              <NavLink
                to="/peinture-interieure-exterieure"
                className="inline-block mt-6 text-[#1F7A5A] font-semibold hover:underline"
              >
                En savoir plus →
              </NavLink>
            </div>
          </div>

          {/* CARD 2 - RAVALEMENT */}
          <div className="group bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <Photo
              name="ravalement-facade"
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 300px"
              alt="Artisan qui applique un enduit sur une façade"
              className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Ravalement & enduit de façade</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Façade qui noircit, fissure ou s'abîme ? On diagnostique et on redonne vie à votre façade.
              </p>
              <NavLink
                to="/ravalement-facade"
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
              alt="Artisan qui pose des panneaux isolants sur un mur extérieur"
              className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Isolation thermique extérieure</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Votre maison perd sa chaleur ? Entreprise certifiée RGE : l'ITE réduit vos besoins de chauffage, avec des aides possibles selon votre projet.
              </p>
              <NavLink
                to="/isolation-thermique-exterieure"
                className="inline-block mt-6 text-[#1F7A5A] font-semibold hover:underline"
              >
                En savoir plus →
              </NavLink>
            </div>
          </div>

          {/* CARD 4 - TOITURE */}
          <div className="group bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <Photo
              name="couverture-toiture"
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 300px"
              alt="Couvreur qui remplace des ardoises sur un toit"
              className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="p-8">
              <h3 className="text-xl font-semibold text-gray-900">Couverture & toiture</h3>
              <p className="mt-4 text-gray-600 text-sm">
                Fuite, tuiles cassées, mousse sur le toit ? On répare et entretient votre toiture à Cholet et alentours.
              </p>
              <NavLink
                to="/couverture-toiture"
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