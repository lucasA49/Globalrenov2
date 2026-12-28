// Mesure des visites, appels et demandes de devis : de simples compteurs
// envoyés à notre serveur (server/routes/stats.js). Ni cookie, ni identifiant,
// ni service extérieur : pas de bandeau de consentement à afficher.

const SOURCES = [
  ['ia', /chatgpt|openai|perplexity|claude\.ai|gemini\.google|copilot/],
  ['google', /(^|\.)google\.|googlequicksearchbox/],
  ['bing', /(^|\.)bing\./],
  ['facebook', /facebook|(^|\.)fb\./],
  ['instagram', /instagram/],
];

function readSource() {
  const utm = new URLSearchParams(window.location.search).get('utm_source');
  let host = '';
  try {
    host = new URL(document.referrer).hostname;
  } catch {
    // pas de site d'origine : adresse tapée, favori, application…
  }
  if (host === window.location.hostname) return 'interne';
  const origin = (utm || host).toLowerCase();
  if (!origin) return 'direct';
  return SOURCES.find(([, pattern]) => pattern.test(origin))?.[0] || 'autre';
}

let source = 'direct';

export function track(event) {
  const page = window.location.pathname;
  if (navigator.webdriver || page.startsWith('/admin')) return;
  const body = new Blob([JSON.stringify({ event, page, source })], { type: 'application/json' });
  navigator.sendBeacon?.('/api/stats', body);
}

export function startStats() {
  source = readSource();
  // Une visite = une arrivée depuis l'extérieur, pas un changement de page.
  const reloaded = performance.getEntriesByType('navigation')[0]?.type !== 'navigate';
  if (source !== 'interne' && !reloaded) track('visite');

  document.addEventListener('click', (e) => {
    const href = e.target.closest?.('a[href]')?.getAttribute('href') || '';
    if (href.startsWith('tel:')) track('appel');
    if (href.startsWith('mailto:')) track('email');
  }, { capture: true });
}

// Page vue juste avant celle-ci, gardée en mémoire seulement : le formulaire
// s'en sert pour présélectionner les travaux.
let previousPage = null;
export const getPreviousPage = () => previousPage;
export const setPreviousPage = (path) => { previousPage = path; };
