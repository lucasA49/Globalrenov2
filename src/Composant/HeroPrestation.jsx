import { NavLink } from "react-router-dom";
import Photo from "./Photo";
import { versioned } from "../lib/image";

export default function HeroPrestation() {
  return (
    <section className="relative flex min-h-[max(70vh,500px)] mt-20 w-full">
      
      {/* IMAGE */}
      <picture>
        {/* Recadrage vertical sur la maison : plus net et plus léger sur téléphone */}
        <source media="(max-width: 767px)" srcSet={versioned("/img/maison-accueil-mobile-800.webp")} />
        <Photo
          name="maison-accueil"
          alt="Maison à la façade rénovée, avec volets et toit en ardoise"
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>

      {/* Voile sombre : garde le texte blanc lisible sur la photo */}
      <div className="absolute inset-0 bg-black/60 md:bg-transparent md:bg-gradient-to-r md:from-black/80 md:via-black/55 md:to-transparent"></div>

      {/* CONTENU */}
 <div className="relative z-10 w-full flex items-center py-12">
  <div className="w-full max-w-7xl mx-auto px-6 text-white">
    
    {/* Ajout de drop-shadow pour le contraste */}
    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-3xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
      <span className="block mb-3 text-sm md:text-base font-semibold uppercase tracking-wider text-white/90">
        Global Réno · Entreprise RGE de rénovation à Cholet
      </span>
      Votre maison perd sa chaleur ?
      <span className="block text-white">
       Façade qui noircit ?
      </span>
    </h1>

    <p className="mt-6 text-lg text-white font-medium max-w-2xl drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
    Global Réno accompagne les propriétaires et les professionnels à Cholet et dans tout le Maine-et-Loire pour leurs travaux de rénovation, ravalement de façade et isolation thermique par l'extérieur.
    </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <NavLink
              to="/contact"
              className="bg-[#D99018] text-gray-900 px-6 py-3 rounded-md font-bold hover:bg-[#e9a530] transition"
            >
              Devis gratuit et rapide
            </NavLink>

            <NavLink
              to="/realisations"
              className="border border-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-[#1F7A5A] transition"
            >
              Voir nos réalisations
            </NavLink>

            <a
              href="tel:+33682312459"
              className="hidden md:flex items-center gap-2 bg-white text-[#4A7326] hover:bg-gray-100 px-6 py-3 rounded-md font-semibold transition"
            >
              📞 06 82 31 24 59
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
