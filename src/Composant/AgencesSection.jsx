import { Link } from "react-router-dom";
import { Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS, GOOGLE_BUSINESS_URL, HOURS, PLABENNEC, mapsUrl } from "../lib/business";

const agences = [
  {
    title: "Agence de Cholet",
    subtitle: "À Mazières-en-Mauges, à côté de Cholet (Maine-et-Loire)",
    address: BUSINESS.address,
    telephone: BUSINESS.telephone,
    telephoneDisplay: BUSINESS.telephoneDisplay,
    map: GOOGLE_BUSINESS_URL || mapsUrl(BUSINESS.address),
    zone: "Cholet, toute Cholet Agglomération, les Mauges et Mortagne-sur-Sèvre.",
  },
  {
    title: "Agence de Plabennec",
    subtitle: "Au nord de Brest (Finistère)",
    address: PLABENNEC.address,
    telephone: PLABENNEC.telephone,
    telephoneDisplay: PLABENNEC.telephoneDisplay,
    map: PLABENNEC.googleBusinessUrl || mapsUrl(PLABENNEC.address),
    zone: "Plabennec, le Pays des Abers, Brest, Lesneven et Landerneau.",
    page: PLABENNEC.path,
  },
];

export default function AgencesSection() {
  return (
    <section id="agences" className="bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center">
          Nos deux agences
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {agences.map((a) => (
            <div key={a.title} className="bg-gray-50 rounded-2xl border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-gray-900">{a.title}</h3>
              <p className="mt-1 text-gray-600">{a.subtitle}</p>
              <address className="mt-5 not-italic space-y-3 text-gray-700">
                <a href={a.map} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:underline">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-[#4A7326]" />
                  {a.address.street}, {a.address.postalCode} {a.address.city}
                </a>
                <a href={`tel:${a.telephone}`} className="flex items-center gap-3 hover:underline">
                  <Phone className="w-5 h-5 shrink-0 text-[#4A7326]" />
                  {a.telephoneDisplay}
                </a>
              </address>
              <p className="mt-3 flex items-center gap-3 text-gray-700">
                <Clock className="w-5 h-5 shrink-0 text-[#4A7326]" />
                {HOURS.text}
              </p>
              <p className="mt-5 text-sm text-gray-600">{a.zone}</p>
              {a.page && (
                <Link to={a.page} className="mt-5 inline-block text-[#4A7326] font-bold hover:underline">
                  Découvrir l'agence de Plabennec →
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
