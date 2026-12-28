import { NavLink } from "react-router-dom";
import { GOOGLE_BUSINESS_URL, PLABENNEC } from "../lib/business";

export default function Footer() {
  return (
    <footer className="bg-[#4A7326] text-white">
      
      {/* PARTIE HAUTE */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* LOGO */}
        <div>
          <h3 className="text-2xl font-extrabold tracking-wide">
            GLOBAL <span className="text-white/90">RENO</span>
          </h3>
          <p className="mt-4 text-sm text-white/90 leading-relaxed">
Entreprise spécialisée en rénovation, toiture, peinture, ravalement de façade et isolation thermique par l’extérieur pour les professionnels et les particuliers.          </p>
        </div>

        {/* PRESTATIONS */}
        <div>
          <h4 className="font-semibold mb-4">Prestations</h4>
          <ul className="space-y-1 text-sm text-white/90">
            <li>
              <NavLink to="/peinture-interieure-exterieure" className="inline-block py-1 hover:underline">
                Peinture intérieure & extérieure
              </NavLink>
            </li>
            <li>
              <NavLink to="/ravalement-facade" className="inline-block py-1 hover:underline">
                Ravalement & enduit de façade
              </NavLink>
            </li>
            <li>
              <NavLink to="/isolation-thermique-exterieure" className="inline-block py-1 hover:underline">
                Isolation thermique extérieure
              </NavLink>
            </li>
            <li>
              <NavLink to="/couverture-toiture" className="inline-block py-1 hover:underline">
                Couverture & toiture
              </NavLink>
            </li>
          </ul>
        </div>

        {/* NAVIGATION */}
        <div>
          <h4 className="font-semibold mb-4">Navigation</h4>
          <ul className="space-y-1 text-sm text-white/90">
            <li>
              <NavLink to="/services" className="inline-block py-1 hover:underline">
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/realisations" className="inline-block py-1 hover:underline">
                Réalisations
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="inline-block py-1 hover:underline">
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" className="inline-block py-1 hover:underline">
                Blog
              </NavLink>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-1 text-sm text-white/90">
            <li>📍 Près de Cholet : 20 Rue du Champ Blanc, 49280 Mazières-en-Mauges</li>
            <li>
              📍{" "}
              <NavLink to={PLABENNEC.path} className="inline-block py-1 hover:underline">
                Agence de Plabennec
              </NavLink>{" "}
              : {PLABENNEC.address.street}, {PLABENNEC.address.postalCode} {PLABENNEC.address.city}
            </li>
            <li>
              📞{" "}
              <a href="tel:+33682312459" className="inline-block py-1 hover:underline">
                06 82 31 24 59
              </a>
            </li>
            <li>
              ✉️{" "}
              <a href="mailto:globalreno49@gmail.com" className="inline-block py-1 hover:underline">
                globalreno49@gmail.com
              </a>
            </li>
            {GOOGLE_BUSINESS_URL && (
              <li>
                ⭐{" "}
                <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:underline">
                  Notre fiche Google (avis & itinéraire)
                </a>
              </li>
            )}
            <li className="pt-3 text-xs">
              Intervention à Cholet, Mazières-en-Mauges, Le May-sur-Èvre, La Séguinière,
              Chemillé-en-Anjou, Beaupréau-en-Mauges, Mortagne-sur-Sèvre et dans toute
              Cholet Agglomération et le Maine-et-Loire, ainsi qu'à Plabennec, dans le Pays des Abers et
              autour de Brest, pour les particuliers et les professionnels.
            </li>
          </ul>
        </div>

      </div>

      {/* PARTIE BASSE */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-white/90">
          <p>© {new Date().getFullYear()} Global Reno – Tous droits réservés</p>

          <div className="flex gap-4 mt-3 md:mt-0">
            <NavLink to="/mentions-legales" className="inline-block py-1 hover:underline">
              Mentions légales
            </NavLink>
          </div>
        </div>
      </div>

    </footer>
  );
}
