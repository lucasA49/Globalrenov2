const db = require('../config/db');
const { rowToArticle } = require('./helpers');

// Articles publiés, avec pagination et filtre catégorie
async function listArticles({ page = 1, limit = 9, category } = {}) {
  const where = category ? 'WHERE published = 1 AND category = ?' : 'WHERE published = 1';
  const params = category ? [category] : [];
  const { count: total } = await db.get(`SELECT COUNT(*) as count FROM articles ${where}`, ...params);
  const rows = await db.all(
    `SELECT * FROM articles ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    ...params, Number(limit), (Number(page) - 1) * Number(limit)
  );
  return { articles: rows.map(rowToArticle), total, pages: Math.ceil(total / Number(limit)), currentPage: Number(page) };
}

// Article publié + 3 articles liés, ou null
async function findArticle(slug) {
  const row = await db.get('SELECT * FROM articles WHERE slug = ? AND published = 1', slug);
  if (!row) return null;
  const related = await db.all('SELECT * FROM articles WHERE published = 1 AND id != ? AND category = ? ORDER BY created_at DESC LIMIT 3', row.id, row.category);
  return { article: rowToArticle(row), related: related.map(rowToArticle) };
}

module.exports = { listArticles, findArticle };
