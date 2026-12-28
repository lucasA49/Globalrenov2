import { Link, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { BUSINESS } from "../lib/business";

// Barre fixée en bas de l'écran sur mobile : appeler ou demander un devis
// reste possible à tout moment. Masquée sur /contact, où elle gênerait la saisie.
export default function MobileCallBar() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/contact")) return null;

  return (
    <aside aria-label="Contact rapide" className="mobile-call-bar md:hidden fixed bottom-0 inset-x-0 z-40 flex gap-3 p-3 bg-white border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <a
        href={`tel:${BUSINESS.telephone}`}
        className="flex-1 flex items-center justify-center gap-2 h-12 rounded-md border-2 border-[#4A7326] text-[#4A7326] font-bold"
      >
        <Phone className="w-4 h-4" aria-hidden="true" /> Appeler
      </a>
      <Link
        to="/contact"
        className="flex-1 flex items-center justify-center h-12 rounded-md bg-[#4A7326] text-white font-bold"
      >
        Devis gratuit
      </Link>
    </aside>
  );
}
