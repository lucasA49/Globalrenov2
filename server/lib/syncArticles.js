const { createHash } = require('crypto');
const db = require('../config/db');
const { generateId } = require('./helpers');
const contentArticles = require('../content/articles');

// Champs comparés pour savoir si un article a changé (dépôt) ou a été retouché (admin).
const COLUMNS = ['title', 'content', 'excerpt', 'meta_title', 'meta_description', 'image', 'image_alt', 'category', 'city_tags'];

const toRow = (a) => ({
  title: a.title,
  content: a.content.trim(),
  excerpt: a.excerpt,
  meta_title: a.metaTitle,
  meta_description: a.metaDescription,
  image: a.image,
  image_alt: a.imageAlt,
  category: a.category,
  city_tags: JSON.stringify(a.cityTags),
});

const fingerprint = (row) =>
  createHash('sha256').update(JSON.stringify(COLUMNS.map((c) => row[c]))).digest('hex');

// Copie les articles de server/content/articles.js dans la base :
// - jamais vu : publié
// - texte modifié dans le dépôt : mis à jour, sauf s'il a été retouché dans l'admin
// - supprimé dans l'admin : il ne revient pas
async function syncArticles(articles = contentArticles) {
  await db.run('CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)');

  for (const article of articles) {
    const key = `article:${article.slug}`;
    const row = toRow(article);
    const hash = fingerprint(row);
    const values = COLUMNS.map((c) => row[c]);
    const seen = await db.get('SELECT value FROM settings WHERE key = ?', key);
    const existing = await db.get('SELECT * FROM articles WHERE slug = ?', article.slug);

    if (!seen && !existing) {
      await db.run(
        `INSERT INTO articles (id, slug, published, created_at, updated_at, ${COLUMNS.join(', ')})
         VALUES (?, ?, 1, ?, ?, ${COLUMNS.map(() => '?').join(', ')})`,
        generateId(), article.slug, article.createdAt, article.createdAt, ...values
      );
      console.log('📝 Article publié :', article.slug);
    } else if (seen && existing && seen.value !== hash && fingerprint(existing) === seen.value) {
      await db.run(
        `UPDATE articles SET ${COLUMNS.map((c) => `${c} = ?`).join(', ')}, updated_at = datetime('now') WHERE id = ?`,
        ...values, existing.id
      );
      console.log('📝 Article mis à jour :', article.slug);
    } else {
      continue;
    }
    await db.run('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', key, hash);
  }
}

module.exports = { syncArticles };
