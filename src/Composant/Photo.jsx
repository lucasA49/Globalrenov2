const WIDTHS = [480, 800, 1200, 1920];

// Les navigateurs gardent /img 30 jours : augmenter ce numéro quand une image
// change en gardant son nom, pour que tout le monde voie la nouvelle.
const VERSION = 2;

// Photo de public/img, en plusieurs tailles : le navigateur télécharge
// seulement celle qui convient à l'écran. Ajouter une photo : npm run photo -- fichier.jpg
// `priority` : à réserver à la grande image visible dès l'ouverture de la page.
export default function Photo({ name, alt, sizes = "100vw", priority = false, className }) {
  return (
    <img
      src={`/img/${name}-1200.webp?v=${VERSION}`}
      srcSet={WIDTHS.map((w) => `/img/${name}-${w}.webp?v=${VERSION} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
