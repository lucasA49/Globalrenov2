import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Header from "../Composant/Header";
import Footer from "../Composant/Footer";
import SeoHead from "../Composant/SeoHead";
import Photo from "../Composant/Photo";
import PageIntro from "../Composant/PageIntro";
import FaqSection from "../Composant/FaqSection";
import AgencesSection from "../Composant/AgencesSection";
import { SERVICE_PAGES } from "../lib/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../lib/business";

export default function ServiceDetail({ service }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service.path]);

  return (
    <>
      <SeoHead
        title={service.title}
        description={service.description}
        path={service.path}
        image={`/img/${service.photo}-1200.webp`}
        schemas={[serviceSchema(service), breadcrumbSchema([service]), faqSchema(service.faq)]}
      />
      <Header />
      <main>
        <PageIntro crumb={service.name} h1={service.h1} intro={service.intro} />

        <div className="max-w-4xl mx-auto px-6 py-12 md:py-16 space-y-14">
          <Photo
            name={service.photo}
            alt={service.photoAlt}
            sizes="(max-width: 895px) 100vw, 848px"
            className="w-full aspect-[4/3] md:aspect-[2/1] object-cover rounded-2xl shadow-lg"
          />

          {service.sections.map(({ h2, text, list, link }) => (
            <section key={h2}>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{h2}</h2>
              {text && <p className="mt-4 text-gray-700 leading-relaxed">{text}</p>}
              {list && (
                <ul className="mt-5 space-y-3">
                  {list.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700">
                      <Check className="w-5 h-5 shrink-0 mt-0.5 text-[#4A7326]" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {link && (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-[#4A7326] font-bold hover:underline">
                  {link.label} →
                </a>
              )}
            </section>
          ))}

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Nos autres travaux</h2>
            <ul className="mt-5 space-y-3">
              {SERVICE_PAGES.filter((s) => s.path !== service.path).map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="text-[#4A7326] font-bold hover:underline">{s.name} →</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <FaqSection items={service.faq} intro={`${service.name} : nos réponses.`} />
        <AgencesSection />
      </main>
      <Footer />
    </>
  );
}
