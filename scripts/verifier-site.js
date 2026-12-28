import process from 'node:process';

// Contrôle SEO et poids de toutes les pages du sitemap.
//   npm run verifier                          → site en ligne
//   npm run verifier -- http://localhost:5001 → site lancé en local
// Sort avec le code 1 s'il y a au moins une erreur.
const SITE = 'https://globalreno-renovation.fr';
const base = (process.argv[2] || SITE).replace(/\/$/, '');

const errors = [];
const warnings = [];
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m && decode(m[1] ?? m[2]);
};
const get = (path) => fetch(base + path, { redirect: 'manual', signal: AbortSignal.timeout(20000) });

const sitemap = await get('/sitemap.xml');
if (sitemap.status !== 200) throw new Error(`sitemap.xml répond ${sitemap.status}`);
const paths = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!paths.length) throw new Error('sitemap.xml ne contient aucune page');

const seen = { titre: new Map(), description: new Map() };
const links = new Map(); // ressource ou lien interne → première page qui l'utilise
const rows = [];

for (const path of paths) {
  const start = performance.now();
  const res = await get(path);
  const html = await res.text();
  const ms = Math.round(performance.now() - start);
  if (res.status !== 200) {
    errors.push(`${path} : répond ${res.status}`);
    continue;
  }

  const metas = html.match(/<meta\s[^>]*>/gi) || [];
  const meta = (key) => metas.filter((t) => attr(t, 'name') === key || attr(t, 'property') === key).map((t) => attr(t, 'content'));
  // Les <title> des icônes SVG ne comptent pas : on ne lit que le <head>.
  const head = html.split(/<\/head>/i)[0];
  const titles = [...head.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => decode(m[1].trim()));
  const descriptions = meta('description');
  const canonicals = (html.match(/<link\s[^>]*>/gi) || []).filter((t) => attr(t, 'rel') === 'canonical').map((t) => attr(t, 'href'));
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;

  if (titles.length !== 1) errors.push(`${path} : ${titles.length} titre(s) au lieu d'un`);
  if (descriptions.length !== 1) errors.push(`${path} : ${descriptions.length} description(s) au lieu d'une`);
  if (h1 !== 1) errors.push(`${path} : ${h1} h1 au lieu d'un`);
  if (canonicals.length !== 1 || canonicals[0] !== SITE + path) errors.push(`${path} : canonical ${canonicals.join(', ') || 'absent'}`);
  if (meta('robots').some((v) => /noindex/i.test(v))) errors.push(`${path} : noindex alors que la page est dans le sitemap`);
  if (titles[0]?.length > 65) warnings.push(`${path} : titre de ${titles[0].length} caractères`);
  if (descriptions[0]?.length > 165) warnings.push(`${path} : description de ${descriptions[0].length} caractères`);

  for (const [name, value] of [['titre', titles[0]], ['description', descriptions[0]]]) {
    if (!value) continue;
    if (seen[name].has(value)) errors.push(`${path} : même ${name} que ${seen[name].get(value)}`);
    else seen[name].set(value, path);
  }

  const schemas = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  if (!schemas.length) errors.push(`${path} : pas de données structurées`);
  for (const [, json] of schemas) {
    try { JSON.parse(json); } catch { errors.push(`${path} : données structurées illisibles`); }
  }

  const images = html.match(/<img\s[^>]*>/gi) || [];
  const noAlt = images.filter((t) => attr(t, 'alt') == null).length;
  if (noAlt) errors.push(`${path} : ${noAlt} image(s) sans alt`);

  const urls = [
    ...[...html.matchAll(/<(?:a|link)\s[^>]*>/gi)].map((m) => attr(m[0], 'href')),
    ...[...html.matchAll(/<(?:img|script)\s[^>]*>/gi)].map((m) => attr(m[0], 'src')),
  ];
  for (const url of urls) {
    if (!url || /^(#|data:|tel:|mailto:)/.test(url)) continue;
    const target = new URL(url, SITE + path);
    if (target.origin === SITE && !links.has(target.pathname)) links.set(target.pathname, path);
  }

  rows.push({ page: path, 'html (ko)': Math.round(html.length / 1024), 'réponse (ms)': ms });
}

for (const [target, from] of links) {
  const res = await get(target);
  const size = (await res.arrayBuffer()).byteLength;
  if (res.status >= 400) errors.push(`${from} : lien cassé vers ${target} (${res.status})`);
  else if (res.status >= 300) warnings.push(`${from} : ${target} est redirigé (${res.status})`);
  if (/\.(png|jpe?g|webp|avif)$/i.test(target) && size > 300 * 1024) warnings.push(`${from} : ${target} pèse ${Math.round(size / 1024)} ko`);
}

for (const path of ['/robots.txt', '/llms.txt']) {
  const { status } = await get(path);
  if (status !== 200) errors.push(`${path} répond ${status}`);
}
const missing = await get('/page-qui-n-existe-pas');
if (missing.status !== 404) errors.push(`Une page inconnue répond ${missing.status} au lieu de 404`);

console.table(rows);
console.log(`${paths.length} pages et ${links.size} liens ou fichiers contrôlés sur ${base}`);
for (const w of warnings) console.log(`À améliorer : ${w}`);
for (const e of errors) console.log(`ERREUR : ${e}`);
console.log(errors.length ? `${errors.length} erreur(s)` : 'Aucune erreur');
process.exitCode = errors.length ? 1 : 0;
