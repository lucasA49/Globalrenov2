import Header from "../Composant/Header";
import HeroPrestation from "../Composant/HeroPrestation";
import PrestationsCards from "../Composant/PrestationsCards";
import ValeursIcons from "../Composant/ValeursIcons";
import Footer from "../Composant/Footer";
import ContactSection from "../Composant/ContactSection";
import TrustAndProcessSection from "../Composant/TrustAndProcessSection";
import FaqSection from "../Composant/FaqSection";
import AgencesSection from "../Composant/AgencesSection";
import { SITE, faqSchema } from "../lib/business";

// La fiche entreprise (LocalBusiness) est injectée sur toutes les pages
// au build par scripts/prerender.js ; ici on ajoute seulement la FAQ.

export default function Home() {
  return (
    <>
      <title>Global Réno | Toiture, Façade & Isolation RGE à Cholet</title>
      <meta name="description" content="Global Réno, entreprise certifiée RGE près de Cholet (49) : isolation extérieure, ravalement de façade, toiture, peinture. Agence à Plabennec (29). Devis gratuit." />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={`${SITE}/`} />

      <meta property="og:title" content="Global Réno — Rénovation à Cholet" />
      <meta property="og:description" content="Entreprise certifiée RGE. Toiture, isolation, façade, peinture. Agences près de Cholet (49) et à Plabennec (29). Devis gratuit." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${SITE}/`} />
      <meta property="og:image" content={`${SITE}/globalreno.png`} />
      <meta property="og:site_name" content="Global Réno" />

      <script type="application/ld+json">{JSON.stringify(faqSchema())}</script>

      <Header />
      <main>
      <HeroPrestation />
      <PrestationsCards />
      <ValeursIcons />
      <TrustAndProcessSection/>
      <AgencesSection />
      <FaqSection />
      <ContactSection />
      </main>
      <Footer />
    </>
  );
}
