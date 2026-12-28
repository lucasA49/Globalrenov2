import Footer from "../Composant/Footer";
import Header from "../Composant/Header";
import HeroServices from "../Composant/HeroServices";
import ServicesPage from "../Composant/ServicesPage";

const SITE = 'https://globalreno-renovation.fr';

export default function Services() {
  return (
    <>
      <title>Toiture, Isolation RGE & Façade à Cholet — Global Réno</title>
      <meta name="description" content="Isolation extérieure par une entreprise RGE, ravalement de façade, toiture, peinture : les services de Global Réno à Cholet (49) et Plabennec (29). Devis gratuit." />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={`${SITE}/services`} />

      <meta property="og:title" content="Services de Rénovation — Global Réno Cholet" />
      <meta property="og:description" content="Toiture, isolation RGE, façade, peinture. Devis gratuit à Cholet et alentours." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${SITE}/services`} />
      <meta property="og:image" content={`${SITE}/globalreno.png`} />
      <meta property="og:site_name" content="Global Réno" />

      <Header />
      <main>
        <HeroServices />
        <ServicesPage />
      </main>
      <Footer />
    </>
  );
}
