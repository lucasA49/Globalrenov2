import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { BUSINESS } from "../lib/business";

// En-tête des pages service et agence : sans image, donc affiché immédiatement.
export default function PageIntro({ crumb, h1, intro, telephone = BUSINESS.telephone, telephoneDisplay = BUSINESS.telephoneDisplay }) {
  return (
    <section className="bg-[#4F7A28] text-white pt-28 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <nav aria-label="Fil d'Ariane" className="text-sm">
          <Link to="/" className="underline hover:no-underline">Accueil</Link>
          <span aria-hidden="true" className="mx-2">›</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="mt-6 text-3xl md:text-5xl font-extrabold leading-tight">{h1}</h1>
        <p className="mt-6 text-lg leading-relaxed">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/contact" className="bg-white text-[#3d6020] px-6 py-3 rounded-md font-bold hover:bg-gray-100 transition">
            Demander un devis gratuit
          </Link>
          <a href={`tel:${telephone}`} className="inline-flex items-center gap-2 border border-white px-6 py-3 rounded-md font-bold hover:bg-white hover:text-[#3d6020] transition">
            <Phone className="w-4 h-4" /> {telephoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
