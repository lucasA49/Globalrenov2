import { Link } from "react-router-dom";
import Photo from "./Photo";

export default function RealizationsBannerDesktop() {
  return (
    <section className="relative w-full mt-20 min-h-[380px] lg:min-h-[520px] flex items-center overflow-hidden bg-gray-50">
      <Photo
        name="readesk"
        alt=""
        sizes="(max-width: 767px) 150vw, 100vw"
        priority
        className="absolute inset-0 w-full h-full object-cover object-right"
      />
      {/* Voile clair : garde le titre lisible par-dessus les photos */}
      <div className="absolute inset-0 bg-white/75 md:bg-transparent md:bg-gradient-to-r md:from-white md:via-white/85 md:via-35% md:to-transparent md:to-65%"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 space-y-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          NOS TYPES DE TRAVAUX
          <span className="block mt-3 w-24 h-1.5 bg-[#4A7326] rounded-full"></span>
        </h1>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="bg-[#4A7326] hover:bg-[#3f621f] text-white px-6 py-3 rounded-md font-semibold transition"
          >
            Demander un devis gratuit
          </Link>
          <a
            href="#avant-apres"
            className="bg-white border border-[#4A7326] text-[#4A7326] hover:bg-gray-50 px-6 py-3 rounded-md font-semibold transition"
          >
            Voir un avant / après
          </a>
        </div>
      </div>
    </section>
  );
}
