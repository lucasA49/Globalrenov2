const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
require('express-async-errors'); // erreurs des routes async → réponse 500 au lieu d'un crash
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const { uploadsDir } = require('./config/paths');
const { syncAdmin } = require('./lib/admin');
const db = require('./config/db'); // initialise la base (fichier local ou Turso)
const { syncArticles } = require('./lib/syncArticles');

// Valeurs d'exemple de .env.example, lisibles par tous : jamais acceptées comme clé.
const PUBLIC_SECRETS = [
  'change_this_secret_key_in_production_min_32_chars',
  'remplacer_par_une_cle_aleatoire_longue_min_32_chars',
];

// Si JWT_SECRET n'est pas défini, trop court ou public (variables d'environnement perdues lors d'un
// redéploiement Hostinger), on génère une clé aléatoire et on la garde en base :
// la connexion admin continue de marcher sans configuration.
async function ensureJwtSecret() {
  const secret = (process.env.JWT_SECRET || '').trim();
  if (secret.length >= 32 && !PUBLIC_SECRETS.includes(secret)) return;
  await db.run('CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)');
  let row = await db.get("SELECT value FROM settings WHERE key = 'jwt_secret'");
  if (!row) {
    const secret = require('crypto').randomBytes(48).toString('hex');
    await db.run("INSERT INTO settings (key, value) VALUES ('jwt_secret', ?)", secret);
    row = { value: secret };
    console.log('🔑 JWT_SECRET absent ou non sûr : clé générée et enregistrée en base');
  }
  process.env.JWT_SECRET = row.value;
}

const authRoutes = require('./routes/auth');
const articlesRoutes = require('./routes/articles');
const adminRoutes = require('./routes/admin');
const statsRoutes = require('./routes/stats');
const leadsRoutes = require('./routes/leads');
const { purgeOldLeads } = require('./lib/leads');
const { listArticles, findArticle } = require('./lib/articles');
const { renderArticle, renderList } = require('./lib/blogPages');

const app = express();
// Derrière le proxy Hostinger : vraie IP du visiteur pour le rate-limit
// (sinon tous les visiteurs partagent la même limite de 10 connexions/h).
app.set('trust proxy', 1);
const fs = require('fs');
const distPath = path.join(__dirname, '../dist');
const hasDist = fs.existsSync(path.join(distPath, 'index.html'));

// Le site (Hostinger) et l'API (Railway) sont sur des domaines différents :
// on autorise explicitement les origines du site, avec et sans www.
// CLIENT_URL peut contenir plusieurs URLs séparées par des virgules.
const allowedOrigins = [
  'https://globalreno-renovation.fr',
  'https://www.globalreno-renovation.fr',
  'http://localhost:5173',
  ...(process.env.CLIENT_URL || '').split(',').map((s) => s.trim().replace(/\/$/, '')),
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(uploadsDir, { maxAge: '30d' }));

const globalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, max: 10,
  message: { message: 'Trop de tentatives, réessayez dans 1h' },
});

app.use('/api/', globalLimiter);
app.use('/api/auth/login', authLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/articles', articlesRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/leads', leadsRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', db: process.env.TURSO_DATABASE_URL ? 'Turso' : 'SQLite', timestamp: new Date() }));

// Sitemap dynamique — pages statiques + tous les articles publiés
app.get('/sitemap.xml', async (_req, res) => {
  const db = require('./config/db');
  const SITE = process.env.SITE_URL || 'https://globalreno-renovation.fr';

  const staticPages = [
    { loc: `${SITE}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${SITE}/services`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${SITE}/agence-plabennec`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${SITE}/isolation-thermique-exterieure`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${SITE}/ravalement-facade`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${SITE}/couverture-toiture`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${SITE}/peinture-interieure-exterieure`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${SITE}/realisations`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${SITE}/contact`, priority: '0.7', changefreq: 'yearly' },
    { loc: `${SITE}/blog`, priority: '0.9', changefreq: 'daily' },
  ];

  const articles = await db.all('SELECT slug, updated_at FROM articles WHERE published = 1 ORDER BY updated_at DESC');

  const urlTags = [
    ...staticPages.map(({ loc, priority, changefreq }) => `
  <url>
    <loc>${loc}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`),
    ...articles.map(({ slug, updated_at }) => `
  <url>
    <loc>${SITE}/blog/${slug}</loc>
    <lastmod>${updated_at ? updated_at.slice(0, 10) : new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`),
  ].join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlTags}
</urlset>`;

  res.set('Content-Type', 'application/xml');
  res.send(xml);
});

// Servir le frontend React si dist/ est buildé (prod)
if (hasDist) {
  // Anciennes grandes photos PNG/JPG (encore connues de Google Images) → version légère
  app.get(/^\/(banniere-prestation|bannerserv|readesk|contact|facade|facadeserv|ite|iteserv|peinture-pro|peintureextint)\.png$|^\/(avantfacade)\.jpg$/, (req, res) => {
    res.redirect(301, `/img/${req.params[0] || req.params[1]}-1200.webp`);
  });

  // Fichiers /assets : leur nom change à chaque build, donc cache d'un an sans risque.
  // Un fichier absent répond 404 (et non la page d'accueil).
  app.use('/assets', express.static(path.join(distPath, 'assets'), { maxAge: '1y', immutable: true }), (_req, res) => res.sendStatus(404));
  app.use('/img', express.static(path.join(distPath, 'img'), { maxAge: '30d' }), (_req, res) => res.sendStatus(404));

  // extensions: /services sert services.html (page prérendue pour le GEO)
  app.use(express.static(distPath, { extensions: ['html'] }));
  // Blog : HTML complet pour Google et les IA, et vraie 404 si l'article n'existe pas.
  const spa = fs.readFileSync(path.join(distPath, 'spa.html'), 'utf8');
  app.get('/blog', async (req, res, next) => {
    if (req.query.category || req.query.page) return next();
    res.send(renderList(spa, await listArticles()));
  });
  app.get('/blog/:slug', async (req, res) => {
    const data = await findArticle(req.params.slug);
    if (!data) return res.status(404).send(spa);
    res.send(renderArticle(spa, data));
  });

  // Seuls le blog et l'admin passent par la coquille SPA : toute autre URL est
  // inconnue et renvoie un vrai code 404 (sinon Google y voit des « soft 404 »).
  app.get('*', (req, res) => {
    if (!/^\/(blog|admin)(\/|$)/.test(req.path)) res.status(404);
    res.sendFile(path.join(distPath, 'spa.html'));
  });
}

const PORT = process.env.PORT || 5001;
// Un souci sur les articles ne doit pas empêcher le site de démarrer.
const publishArticles = () => syncArticles().catch((err) => console.error('Articles non synchronisés :', err));
db.ready.then(syncAdmin).then(ensureJwtSecret).then(publishArticles).then(() => {
  purgeOldLeads().catch((err) => console.error('Anciennes demandes non supprimées :', err));
  app.listen(PORT, () => console.log(`🚀 Global Réno → http://localhost:${PORT}`));
});
