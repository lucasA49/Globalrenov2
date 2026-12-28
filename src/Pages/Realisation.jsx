import RealizationsSection from "../Composant/RealizationsSection";
import Header from "../Composant/Header";
import Footer from "../Composant/Footer";
import ImpactSection from "../Composant/ImpactSection";
import RealizationsBannerDesktop from "../Composant/RealizationsBannerDesktop";

const SITE = 'https://globalreno-renovation.fr';

export default function Realisation() {
  return (
    <>
      <title>Réalisations : façade, isolation et peinture | Global Réno</title>
      <meta name="description" content="Un avant / après en photos et les travaux de façade, d'isolation extérieure et de peinture proposés par Global Réno, près de Cholet et à Plabennec." />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={`${SITE}/realisations`} />

      <meta property="og:title" content="Réalisations Global Réno" />
      <meta property="og:description" content="Un avant / après en photos et nos travaux de façade, d'isolation et de peinture." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${SITE}/realisations`} />
      <meta property="og:image" content={`${SITE}/apresfacade.jpg`} />
      <meta property="og:site_name" content="Global Réno" />

      <Header />
      <main>
        <RealizationsBannerDesktop />
        <RealizationsSection />
        <ImpactSection />
      </main>
      <Footer />
    </>
  );
}
