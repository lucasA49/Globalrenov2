// Données du blog déjà présentes dans la page (server/lib/blogPages.js).
// Utilisables une seule fois : la navigation suivante passe par l'API.
const el = document.getElementById('blog-data');
let data = el ? JSON.parse(el.textContent) : null;

export const peekBlogData = () => data;
export const clearBlogData = () => {
  data = null;
};
