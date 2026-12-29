// Les navigateurs gardent /img 30 jours : augmenter ce numéro quand une image
// change en gardant son nom, pour que tout le monde voie la nouvelle.
// À changer aussi dans server/lib/blogPages.js.
export const IMG_VERSION = 2;

// Ajoute la version aux images de /img ; les autres adresses restent telles quelles.
export const versioned = (url) => (url?.startsWith('/img/') ? `${url}?v=${IMG_VERSION}` : url);
