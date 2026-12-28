const express = require('express');
const db = require('../config/db');
const protect = require('../middleware/protect');
const { upload, processImage } = require('../middleware/upload');
const { readStats } = require('../lib/stats');
const { listLeads, setDone, deleteLead } = require('../lib/leads');
const { generateId, generateSlug, rowToArticle } = require('../lib/helpers');

const router = express.Router();
router.use(protect);

// GET /api/admin/stats?days=30 — visites, appels et devis
router.get('/stats', async (req, res) => {
  res.json(await readStats([7, 30, 90].includes(Number(req.query.days)) ? Number(req.query.days) : 30));
});

// Demandes reçues par le formulaire
router.get('/leads', async (_req, res) => {
  res.json(await listLeads());
});

router.put('/leads/:id', async (req, res) => {
  const { changes } = await setDone(req.params.id, req.body.done === true);
  res.sendStatus(changes ? 204 : 404);
});

router.delete('/leads/:id', async (req, res) => {
  const { changes } = await deleteLead(req.params.id);
  res.sendStatus(changes ? 204 : 404);
});

// GET /api/admin/articles — liste complète
router.get('/articles', async (_req, res) => {
  const rows = await db.all('SELECT * FROM articles ORDER BY created_at DESC');
  const articles = rows.map(rowToArticle);
  const published = articles.filter((a) => a.published).length;
  res.json({ articles, stats: { total: articles.length, published, drafts: articles.length - published } });
});

// GET /api/admin/articles/:id — article par ID
router.get('/articles/:id', async (req, res) => {
  const row = await db.get('SELECT * FROM articles WHERE id = ?', req.params.id);
  if (!row) return res.status(404).json({ message: 'Article introuvable' });
  res.json(rowToArticle(row));
});

// POST /api/admin/articles — créer
router.post('/articles', async (req, res) => {
  const { title, content, excerpt = '', metaTitle = '', metaDescription = '', keywords = [], image = '', imageAlt = '', category = 'renovation', cityTags = [], published = false, slug: customSlug } = req.body;

  if (!title || !content) return res.status(400).json({ message: 'Titre et contenu obligatoires' });

  const id = generateId();
  const slug = customSlug || await generateSlug(title);
  const finalMetaTitle = metaTitle || `${title} | Global Réno`;
  const finalMetaDescription = metaDescription || (excerpt ? excerpt.slice(0, 160) : '');
  const finalImageAlt = imageAlt || `${title} - Global Réno`;

  try {
    await db.run(`
      INSERT INTO articles (id, title, slug, content, excerpt, meta_title, meta_description, keywords, image, image_alt, category, city_tags, published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, id, title, slug, content, excerpt, finalMetaTitle, finalMetaDescription, JSON.stringify(keywords), image, finalImageAlt, category, JSON.stringify(cityTags), published ? 1 : 0);

    const row = await db.get('SELECT * FROM articles WHERE id = ?', id);
    res.status(201).json(rowToArticle(row));
  } catch (err) {
    if (err.message?.includes('UNIQUE')) return res.status(400).json({ message: 'Ce slug existe déjà' });
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/admin/articles/:id — modifier
router.put('/articles/:id', async (req, res) => {
  const existing = await db.get('SELECT * FROM articles WHERE id = ?', req.params.id);
  if (!existing) return res.status(404).json({ message: 'Article introuvable' });

  const { title, content, excerpt, metaTitle, metaDescription, keywords, image, imageAlt, category, cityTags, published, slug: customSlug } = req.body;

  const slug = customSlug || (title !== existing.title ? await generateSlug(title, req.params.id) : existing.slug);
  const finalMetaTitle = metaTitle || (title ? `${title} | Global Réno` : existing.meta_title);
  const finalMetaDescription = metaDescription ?? (excerpt ? excerpt.slice(0, 160) : existing.meta_description);

  try {
    await db.run(`
      UPDATE articles SET
        title = ?, slug = ?, content = ?, excerpt = ?,
        meta_title = ?, meta_description = ?, keywords = ?,
        image = ?, image_alt = ?, category = ?, city_tags = ?,
        published = ?, updated_at = datetime('now')
      WHERE id = ?
    `, 
      title ?? existing.title,
      slug,
      content ?? existing.content,
      excerpt ?? existing.excerpt,
      finalMetaTitle,
      finalMetaDescription,
      JSON.stringify(keywords ?? JSON.parse(existing.keywords)),
      image ?? existing.image,
      imageAlt ?? existing.image_alt,
      category ?? existing.category,
      JSON.stringify(cityTags ?? JSON.parse(existing.city_tags)),
      published !== undefined ? (published ? 1 : 0) : existing.published,
      req.params.id
    );

    const row = await db.get('SELECT * FROM articles WHERE id = ?', req.params.id);
    res.json(rowToArticle(row));
  } catch (err) {
    if (err.message?.includes('UNIQUE')) return res.status(400).json({ message: 'Ce slug existe déjà' });
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/admin/articles/:id — supprimer
router.delete('/articles/:id', async (req, res) => {
  const result = await db.run('DELETE FROM articles WHERE id = ?', req.params.id);
  if (result.changes === 0) return res.status(404).json({ message: 'Article introuvable' });
  res.json({ message: 'Article supprimé avec succès' });
});

// POST /api/admin/upload — upload image
router.post('/upload', upload.single('image'), processImage, (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Aucun fichier reçu' });
  const url = req.file.cloudinaryUrl
    || `${process.env.BACKEND_URL || process.env.API_URL || ''}/uploads/${req.file.filename}`;
  res.json({ url, filename: req.file.filename });
});

module.exports = router;
