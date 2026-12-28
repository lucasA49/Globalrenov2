const fs = require('fs');
const path = require('path');
const db = require('../config/db');

// Compteurs par jour. Aucune donnée sur le visiteur n'est gardée (ni IP, ni navigateur).
const EVENTS = ['visite', 'appel', 'email', 'formulaire', 'devis', 'message', 'echec'];
const SOURCES = ['google', 'bing', 'ia', 'facebook', 'instagram', 'direct', 'interne', 'autre'];
const BOTS = /bot|crawl|spider|slurp|lighthouse|headless|preview/i;

const distPath = path.join(__dirname, '../../dist');
const sitePages = new Set(
  (fs.existsSync(distPath) ? fs.readdirSync(distPath) : [])
    .filter((f) => f.endsWith('.html') && f !== 'spa.html')
    .map((f) => (f === 'index.html' ? '/' : `/${f.slice(0, -5)}`))
);

// Seules les pages qui existent sont comptées sous leur nom : la table reste petite.
async function normalizePage(page) {
  const clean = page.replace(/\/+$/, '') || '/';
  if (sitePages.has(clean) || clean === '/blog') return clean;
  const slug = clean.match(/^\/blog\/([^/]+)$/)?.[1];
  if (slug && await db.get('SELECT 1 FROM articles WHERE slug = ? AND published = 1', slug)) return clean;
  return 'autre';
}

const dayInParis = (daysAgo = 0) => {
  const date = new Date(`${new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' })}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date.toISOString().slice(0, 10);
};

async function recordEvent({ event, page, source } = {}, userAgent = '') {
  if (!EVENTS.includes(event) || typeof page !== 'string' || !SOURCES.includes(source)) return false;
  if (!userAgent || BOTS.test(userAgent)) return true;
  await db.run(
    `INSERT INTO stats (day, event, page, source, count) VALUES (?, ?, ?, ?, 1)
     ON CONFLICT (day, event, page, source) DO UPDATE SET count = count + 1`,
    dayInParis(), event, await normalizePage(page), source
  );
  return true;
}

async function readStats(days) {
  const from = dayInParis(days - 1);
  const totals = (start, end) =>
    db.all('SELECT event, SUM(count) AS count FROM stats WHERE day >= ? AND day < ? GROUP BY event', start, end)
      .then((rows) => Object.fromEntries(rows.map((r) => [r.event, Number(r.count)])));
  const contactsBy = (column) => db.all(
    `SELECT ${column} AS name,
            SUM(CASE WHEN event = 'visite' THEN count ELSE 0 END) AS visites,
            SUM(CASE WHEN event = 'appel' THEN count ELSE 0 END) AS appels,
            SUM(CASE WHEN event = 'devis' THEN count ELSE 0 END) AS devis
     FROM stats WHERE day >= ? GROUP BY ${column}
     HAVING visites + appels + devis > 0
     ORDER BY appels + devis DESC, visites DESC LIMIT 10`, from);

  const [current, previous, sources, pages, first] = await Promise.all([
    totals(from, '9999'),
    totals(dayInParis(days * 2 - 1), from),
    contactsBy('source'),
    contactsBy('page'),
    db.get('SELECT MIN(day) AS day FROM stats'),
  ]);
  return { days, since: first?.day || null, current, previous, sources, pages };
}

module.exports = { recordEvent, readStats };
